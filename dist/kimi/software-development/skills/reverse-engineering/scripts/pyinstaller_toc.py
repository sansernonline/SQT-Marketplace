#!/usr/bin/env python3
"""List the table of contents (TOC) of a PyInstaller executable, or read a .pyc header. Never runs the target.

Usage:
  pyinstaller_toc.py FILE                          list entries (max 200 rows)
  pyinstaller_toc.py FILE --extract NAME --out DIR write one entry under DIR (zlib-inflate if compressed)
  pyinstaller_toc.py FILE.pyc                      print magic number -> Python version, and flags

Never calls marshal.loads or exec on target data: a .pyc is only read as bytes.
Exit 0 = ok, 2 = bad input or bad arguments.
"""
import os
import struct
import sys
import zlib

# Format source: https://github.com/pyinstaller/pyinstaller/blob/develop/PyInstaller/archive/readers.py
# and https://github.com/pyinstaller/pyinstaller/blob/develop/bootloader/src/pyi_archive.h
# (viewed 2026-12-17). Cookie '!8sIIII64s' = magic, pkg_length, toc_offset, toc_length, python_version,
# python_libname. The archive starts at (cookie end - pkg_length); toc_offset and entry offsets are relative
# to that start. TOC entry '!IIIIBc' = entry_length (whole entry, name included), offset, length (stored),
# uncompressed_length, compression_flag (1 = zlib), typecode, then the name padded with NULs.
MAGIC = b"MEI\x0c\x0b\x0a\x0b\x0e"
COOKIE = struct.Struct("!8sIIII64s")
ENTRY = struct.Struct("!IIIIBc")
TAIL = 64 * 1024  # the cookie is at the end; an appended signature can push it back a little
MAX_ROWS = 200
# Largest entry we inflate or copy, whatever size the file claims: a crafted header can declare any size.
# Raise it with --max-mib for a real large entry.
max_entry_bytes = 256 << 20


def check_entry_size(stated):
    if stated > max_entry_bytes:
        raise BadInput("entry says it is %d bytes, above the %d MiB ceiling; rerun with --max-mib N if it is real"
                       % (stated, max_entry_bytes >> 20))

# Type codes from readers.py (PKG_ITEM_*)
TYPES = {"b": "binary", "d": "dependency", "z": "pyz", "Z": "zip", "M": "package", "m": "module",
         "s": "script", "x": "data", "o": "option", "l": "splash"}

# First magic number of each CPython release (importlib/_bootstrap_external.py); a number belongs to the
# newest release whose first number is not above it.
PYC_FIRST = ((3390, "3.7"), (3400, "3.8"), (3420, "3.9"), (3430, "3.10"), (3450, "3.11"), (3500, "3.12"),
             (3570, "3.13"), (3600, "3.14"))


class BadInput(Exception):
    pass


def pyc_info(head):
    """Describe the first 16 bytes of a .pyc without parsing the code object."""
    if len(head) < 16 or head[2:4] != b"\r\n":
        return "no .pyc header (magic bytes 2-3 are not CR LF)"
    num = struct.unpack("<H", head[:2])[0]
    ver = next((v for first, v in reversed(PYC_FIRST) if num >= first), "older than 3.7")
    flags = struct.unpack("<I", head[4:8])[0]
    if flags & 1:
        kind = "hash-based, check_source=%d, hash=%s" % ((flags >> 1) & 1, head[8:16].hex())
    else:
        kind = "timestamp-based, mtime=%d, source_size=%d" % struct.unpack("<II", head[8:16])
    return "pyc magic %d -> Python %s, flags=0x%x (%s)" % (num, ver, flags, kind)


def py_version(v):
    return "%d.%d" % ((v // 100, v % 100) if v >= 100 else (v // 10, v % 10))


def read_toc(f, size):
    tail_start = max(0, size - TAIL)
    f.seek(tail_start)
    tail = f.read()
    pos = tail.rfind(MAGIC)
    if pos < 0 or pos + COOKIE.size > len(tail):
        raise BadInput("no PyInstaller cookie found in the last 64 KB")
    cookie_at = tail_start + pos
    _, pkg_len, toc_off, toc_len, pyver, _lib = COOKIE.unpack_from(tail, pos)
    start = cookie_at + COOKIE.size - pkg_len
    if start < 0 or start + toc_off + toc_len > size:
        raise BadInput("cookie fields point outside the file")
    f.seek(start + toc_off)
    data = f.read(toc_len)
    entries, cur = [], 0
    while cur < len(data):
        if cur + ENTRY.size > len(data):
            raise BadInput("TOC is cut short")
        elen, off, dlen, ulen, comp, code = ENTRY.unpack_from(data, cur)
        if elen < ENTRY.size or cur + elen > len(data):
            raise BadInput("TOC entry has a bad length")
        name = data[cur + ENTRY.size:cur + elen].rstrip(b"\0").decode("utf-8", "replace")
        entries.append((name, code.decode("latin-1"), comp, off, dlen, ulen))
        cur += elen
    return pyver, start, entries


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


def run(path, extract=None, out=None):
    size = os.path.getsize(path)
    with open(path, "rb") as f:
        head = f.read(16)
        if head[2:4] == b"\r\n" and not head.startswith(b"MZ") and path.lower().endswith(".pyc"):
            print(pyc_info(head))
            return
        pyver, start, entries = read_toc(f, size)
        if extract is None:
            print("python %s · %d entries" % (py_version(pyver), len(entries)))
            for name, code, comp, _off, dlen, ulen in entries[:MAX_ROWS]:
                print("%s · %s(%s) · %s · %d · %d" % (name, code, TYPES.get(code, "?"), "zlib" if comp else "raw", dlen, ulen))
            if len(entries) > MAX_ROWS:
                print("... %d more entries hidden (cap %d rows)" % (len(entries) - MAX_ROWS, MAX_ROWS))
            return
        match = [e for e in entries if e[0] == extract]
        if not match:
            raise BadInput("no entry named %r" % extract)
        name, code, comp, off, dlen, ulen = match[0]
        target = safe_target(out, name)
        check_entry_size(ulen)
        if start + off + dlen > size:
            raise BadInput("entry data points outside the file")
        f.seek(start + off)
        blob = f.read(dlen)
    if comp:
        try:
            inflater = zlib.decompressobj()
            blob = inflater.decompress(blob, ulen + 1)  # cap at the stated size: a crafted entry cannot inflate without limit
        except zlib.error as e:
            raise BadInput("entry is not valid zlib data: %s" % e)
        if len(blob) > ulen or inflater.unconsumed_tail:
            raise BadInput("entry inflates past its stated size %d bytes; refusing" % ulen)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    with open(target, "wb") as o:
        o.write(blob)
    print("wrote %s (%d bytes)" % (target, len(blob)))
    if name.endswith(".pyc") or code in "sm":
        print(pyc_info(blob[:16]))


def main(argv):
    args = argv[1:]
    extract = out = None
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
                extract = args[i + 1]
            else:
                out = args[i + 1]
            i += 2
        else:
            pos.append(args[i])
            i += 1
    if len(pos) != 1 or (extract is None) != (out is None):
        print("usage: pyinstaller_toc.py FILE [--extract NAME --out DIR [--max-mib N]]", file=sys.stderr)
        return 2
    try:
        run(pos[0], extract, out)
    except (BadInput, OSError) as e:
        print("error: %s" % e, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
