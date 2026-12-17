#!/usr/bin/env python3
"""List the files inside a .NET single-file app (an apphost with a bundle appended), or extract one. Never runs the target.

Usage:
  dotnet_bundle.py FILE                          list entries (max 200 rows)
  dotnet_bundle.py FILE --extract NAME --out DIR write one entry under DIR (raw-deflate inflated if compressed)

Exit 0 = ok, 2 = bad input or bad arguments.
"""
import mmap
import os
import struct
import sys
import zlib

# Format source (all viewed 2026-12-17):
#  https://github.com/dotnet/runtime/blob/main/src/installer/managed/Microsoft.NET.HostModel/Bundle/Bundler.cs
#    BundleHeaderPlaceholder: 8 bytes header offset (int64, 0 in a plain apphost) + 32-byte signature (SHA-256 of ".net core bundle").
#    Compressed entries are written with DeflateStream (raw deflate, no zlib header).
#  https://github.com/dotnet/runtime/blob/main/src/installer/managed/Microsoft.NET.HostModel/Bundle/Manifest.cs
#    Header: uint32 major, uint32 minor, int32 file count, string bundle id; major >= 2 adds deps.json offset+size,
#    runtimeconfig.json offset+size (4 x int64) and uint64 flags (1 = netcoreapp3 compat mode).
#  https://github.com/dotnet/runtime/blob/main/src/installer/managed/Microsoft.NET.HostModel/Bundle/FileEntry.cs
#    Entry: int64 offset, int64 size, int64 compressed size (major >= 6 only), byte type, string relative path.
#  https://github.com/dotnet/runtime/blob/main/src/installer/managed/Microsoft.NET.HostModel/Bundle/FileType.cs
#    Type codes 0..5.
#  https://github.com/dotnet/runtime/blob/main/src/native/corehost/bundle/header.cpp
#    The host accepts only version 2.0 and 6.0; it also needs a file count above 0.
#  https://github.com/dotnet/runtime/blob/main/src/native/corehost/bundle/file_entry.cpp
#    An entry is valid when offset > 0, size >= 0, compressed size >= 0 and type < 6.
# A "string" is a .NET BinaryWriter string: 7-bit-encoded byte length, then UTF-8 bytes.
SIGNATURE = bytes.fromhex("8b1202b96a612038727b930214d7a03213f5b9e6efae3318ee3b2dce24b36aae")
SUPPORTED_MAJOR = (2, 6)
TYPES = ("unknown", "assembly", "native", "deps.json", "runtimeconfig.json", "symbols")
MAX_ROWS = 200
CHUNK = 1 << 20
# Largest entry we inflate or copy, whatever size the file claims: a crafted header can declare any size.
# Raise it with --max-mib for a real large entry.
max_entry_bytes = 256 << 20


def check_entry_size(stated):
    if stated > max_entry_bytes:
        raise BadInput("entry says it is %d bytes, above the %d MiB ceiling; rerun with --max-mib N if it is real"
                       % (stated, max_entry_bytes >> 20))


class BadInput(Exception):
    pass


class Manifest:
    def __init__(self, f, size):
        self.f, self.size = f, size

    def take(self, n):
        data = self.f.read(n)
        if len(data) != n:
            raise BadInput("bundle manifest is cut short")
        return data

    def string(self):
        length, shift = 0, 0
        while True:
            byte = self.take(1)[0]
            length |= (byte & 0x7F) << shift
            shift += 7
            if not byte & 0x80:
                break
            if shift > 28:
                raise BadInput("bundle manifest has a bad string length")
        return self.take(length).decode("utf-8", "replace")


def read_bundle(f, size):
    """Return (header dict, entries) where entry = (path, type, offset, size, compressed size)."""
    if size == 0:
        raise BadInput("file is empty")
    with mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) as mm:
        at = mm.find(SIGNATURE)
        if at < 8:
            raise BadInput("no bundle signature found: not a .NET single-file app")
        header_at = struct.unpack("<q", mm[at - 8:at])[0]
    if header_at == 0:
        raise BadInput("bundle signature found but the header offset is 0: a plain apphost, nothing is bundled")
    if not 0 < header_at < size:
        raise BadInput("bundle header offset %d points outside the file" % header_at)
    f.seek(header_at)
    m = Manifest(f, size)
    major, minor, count = struct.unpack("<IIi", m.take(12))
    if major not in SUPPORTED_MAJOR or minor != 0 or count <= 0:
        raise BadInput("unsupported bundle header: version %d.%d, %d files (host accepts 2.0 and 6.0)" % (major, minor, count))
    header = {"version": "%d.%d" % (major, minor), "count": count, "id": m.string()}
    deps_off, deps_size, rc_off, rc_size, flags = struct.unpack("<qqqqQ", m.take(40))
    header["compat3"] = bool(flags & 1)
    entries = []
    for _ in range(count):
        offset, esize = struct.unpack("<qq", m.take(16))
        csize = struct.unpack("<q", m.take(8))[0] if major >= 6 else 0
        etype = m.take(1)[0]
        if offset <= 0 or esize < 0 or csize < 0 or etype >= len(TYPES):
            raise BadInput("invalid bundle entry (possible file corruption)")
        entries.append((m.string(), etype, offset, esize, csize))
    return header, entries


def safe_target(out, name):
    """Return a path under out for name, or raise BadInput if name could leave out."""
    parts = name.replace("\\", "/").split("/")
    if not name or name.startswith("/") or ":" in parts[0] or ".." in parts or "\0" in name:
        raise BadInput("refusing entry name that could escape the output folder: %r" % name)
    root = os.path.realpath(out)
    target = os.path.realpath(os.path.join(root, *[p for p in parts if p]))
    try:
        outside = os.path.commonpath([root, target]) != root
    except ValueError:  # different drives on Windows
        outside = True
    if outside or target == root:
        raise BadInput("refusing entry name that could escape the output folder: %r" % name)
    return target


def extract(f, size, entry, out):
    name, _etype, offset, esize, csize = entry
    target = safe_target(out, name)
    check_entry_size(esize)
    stored = csize or esize  # compressed size 0 = stored as is
    if offset + stored > size:
        raise BadInput("entry data points outside the file")
    f.seek(offset)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    if csize:
        # simple: the compressed blob is held in memory (under 75% of the entry size by Bundler.cs); stream it if bundles grow huge
        try:
            inflater = zlib.decompressobj(-15)  # raw deflate
            blob = inflater.decompress(f.read(csize), esize + 1)  # cap at the stated size: a crafted entry cannot inflate without limit
        except zlib.error as e:
            raise BadInput("entry is not valid deflate data: %s" % e)
        if len(blob) > esize or inflater.unconsumed_tail:
            raise BadInput("entry inflates past its stated size %d bytes; refusing" % esize)
        with open(target, "wb") as o:
            o.write(blob)
        return target, len(blob)
    with open(target, "wb") as o:
        left = esize
        while left:
            o.write(f.read(min(CHUNK, left)))
            left -= min(CHUNK, left)
    return target, esize


def run(path, name=None, out=None):
    size = os.path.getsize(path)
    with open(path, "rb") as f:
        header, entries = read_bundle(f, size)
        if name is None:
            print("bundle %s · %d entries · id %s%s" % (header["version"], header["count"], header["id"],
                                                         " · netcoreapp3 compat" if header["compat3"] else ""))
            for ename, etype, _off, esize, csize in entries[:MAX_ROWS]:
                print("%s · %s · %d · %s" % (ename, TYPES[etype], esize, "deflate %d" % csize if csize else "raw"))
            if len(entries) > MAX_ROWS:
                print("... %d more entries hidden (cap %d rows)" % (len(entries) - MAX_ROWS, MAX_ROWS))
            return
        match = [e for e in entries if e[0] == name]
        if not match:
            raise BadInput("no entry named %r" % name)
        target, written = extract(f, size, match[0], out)
        print("wrote %s (%d bytes)" % (target, written))


def main(argv):
    args = argv[1:]
    name = out = None
    pos = []
    i = 0
    while i < len(args):
        if args[i] in ("--extract", "--out", "--max-mib") and i + 1 < len(args):
            if args[i] == "--max-mib":
                global max_entry_bytes
                mib = args[i + 1]
                if not mib.isdigit() or not 0 < int(mib) <= 1 << 20:
                    print("--max-mib takes a whole number of MiB from 1 to 1048576, got %r" % mib, file=sys.stderr)
                    return 2
                max_entry_bytes = int(mib) << 20
            elif args[i] == "--extract":
                name = args[i + 1]
            else:
                out = args[i + 1]
            i += 2
        else:
            pos.append(args[i])
            i += 1
    if len(pos) != 1 or (name is None) != (out is None):
        print("usage: dotnet_bundle.py FILE [--extract NAME --out DIR [--max-mib N]]", file=sys.stderr)
        return 2
    try:
        run(pos[0], name, out)
    except (BadInput, OSError) as e:
        print("error: %s" % e, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
