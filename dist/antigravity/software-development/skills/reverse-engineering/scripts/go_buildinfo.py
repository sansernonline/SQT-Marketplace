#!/usr/bin/env python3
"""Read the Go build info (Go version, main module, dependencies, build settings) from a Go binary.

Read-only, standard library only. Works on ELF, PE and Mach-O because it finds the marker in the file
bytes, not through the container format. Only the inline layout (Go 1.18 and newer) is read.
Usage:
  python -I go_buildinfo.py <file>
  python -I go_buildinfo.py <file> --json
  python -I go_buildinfo.py --self-test

Format source: https://github.com/golang/go/blob/master/src/debug/buildinfo/buildinfo.go (opened 2026-12-16):
  - marker "\\xff Go buildinf:" (14 bytes), on a 16-byte boundary, header 32 bytes
  - byte 14 = pointer size, byte 15 = flags; flags bit 0x2 set = inline strings follow the header (Go 1.18+)
  - inline: a varint length plus bytes for the version string, then the same for the module info string
  - the module info is framed by 16 bytes at each end, which are dropped (length >= 33 and byte [-17] is "\\n")
Module info lines: https://github.com/golang/go/blob/master/src/runtime/debug/mod.go (ParseBuildInfo, opened 2026-12-16):
  path<TAB>..., mod<TAB>path<TAB>version<TAB>sum, dep<TAB>..., =><TAB>path<TAB>version<TAB>sum, build<TAB>key=value
Simplification: the Go reader searches the section that holds the blob by virtual address; this script searches the
file by file offset. It matches on the real binaries tried (see the self-test notes in the skill), not on every layout.
"""
import argparse
import json
import mmap
import sys
import tempfile
from pathlib import Path

MAGIC = b"\xff Go buildinf:"
ALIGN = 16
HEADER_SIZE = 32
FLAGS_OFFSET = 15
FLAG_INLINE = 0x2
MODINFO_FRAME = 16


def read_uvarint(data, at):
    """Go's binary.Uvarint: 7 bits per byte, low bits first, high bit means more. Returns (value, next offset)."""
    value = shift = 0
    for i in range(10):
        if at + i >= len(data):
            raise ValueError("build info string runs past end of file")
        b = data[at + i]
        value |= (b & 0x7F) << shift
        if b < 0x80:
            return value, at + i + 1
        shift += 7
    raise ValueError("bad length prefix in build info")


def read_string(data, at):
    length, at = read_uvarint(data, at)
    if length > len(data) - at:
        raise ValueError("build info string runs past end of file")
    return bytes(data[at:at + length]).decode("utf-8", "replace"), at + length


def find_header(data):
    at = data.find(MAGIC)
    while at >= 0:
        if at % ALIGN == 0:
            if at + HEADER_SIZE > len(data):
                raise ValueError("marker found but file ends inside the header")
            return at
        at = data.find(MAGIC, at + 1)
    raise ValueError("no Go build info marker: not a Go binary, or stripped of it")


def parse_modinfo(text):
    """Same line kinds as runtime/debug.ParseBuildInfo; build values are kept as written (not unquoted)."""
    info = {"path": "", "main": None, "deps": [], "settings": {}}
    last = None
    for line in text.split("\n"):
        kind, _, rest = line.partition("\t")
        cols = rest.split("\t")
        if kind in ("mod", "dep"):
            last = {"path": cols[0], "version": cols[1] if len(cols) > 1 else "", "sum": cols[2] if len(cols) > 2 else "",
                    "replace": None}
            if kind == "mod":
                info["main"] = last
            else:
                info["deps"].append(last)
        elif kind == "=>" and last is not None and len(cols) == 3:
            last["replace"] = {"path": cols[0], "version": cols[1], "sum": cols[2]}
            last = None
        elif kind == "path":
            info["path"] = rest
        elif kind == "build" and "=" in rest:
            key, _, value = rest.partition("=")
            info["settings"][key] = value
    return info


def go_buildinfo(data):
    at = find_header(data)
    if not data[at + FLAGS_OFFSET] & FLAG_INLINE:
        raise ValueError("pointer-style build info (Go before 1.18) is not read by this script")
    version, at = read_string(data, at + HEADER_SIZE)
    if not version:
        raise ValueError("empty Go version in build info")
    mod, _ = read_string(data, at)
    mod = mod[MODINFO_FRAME:-MODINFO_FRAME] if len(mod) >= 33 and mod[-17] == "\n" else ""
    result = {"go_version": version}
    result.update(parse_modinfo(mod) if mod else {"path": "", "main": None, "deps": [], "settings": {}})
    return result


def show(r):
    print(f"go version: {r['go_version']}")
    print(f"path: {r['path']}")
    m = r["main"]
    print(f"main module: {m['path']} {m['version']}" if m else "main module: (none)")
    print(f"dependencies: {len(r['deps'])}")
    for d in r["deps"]:
        rep = f"  => {d['replace']['path']} {d['replace']['version']}" if d["replace"] else ""
        print(f"  {d['path']} {d['version']} {d['sum']}{rep}")
    print(f"build settings: {len(r['settings'])}")
    for k, v in r["settings"].items():
        print(f"  {k}={v}")


def build_blob(version, mod, pad=5):
    """A tiny file holding an inline build info blob after some padding (for the self-test)."""
    def enc(s):
        raw, n, out = s.encode(), len(s.encode()), b""
        while n >= 0x80:
            out, n = out + bytes([n & 0x7F | 0x80]), n >> 7
        return out + bytes([n]) + raw
    framed = ("0" * 15 + "\n" + mod + "\n" + "\n" + "1" * 15) if mod else ""  # 16-byte frames around text ending in a newline
    header = MAGIC + bytes([8, FLAG_INLINE]) + bytes(16)
    return b"\x00" * pad + b"\x01" * (-pad % ALIGN or ALIGN) + header + enc(version) + enc(framed)


def self_test():
    mod = ("path\texample.com/hello\nmod\texample.com/hello\t(devel)\t\n"
           "dep\tgolang.org/x/text\tv0.14.0\th1:abc=\ndep\texample.com/local\tv1.0.0\t\n=>\t../local\t(devel)\t\n"
           "build\t-compiler=gc\nbuild\tGOOS=linux")
    r = go_buildinfo(build_blob("go1.26.8", mod))
    assert r["go_version"] == "go1.26.8" and r["path"] == "example.com/hello", r
    assert r["main"]["path"] == "example.com/hello" and r["main"]["version"] == "(devel)", r
    assert [d["path"] for d in r["deps"]] == ["golang.org/x/text", "example.com/local"], r
    assert r["deps"][0]["sum"] == "h1:abc=" and r["deps"][1]["replace"]["path"] == "../local", r
    assert r["settings"] == {"-compiler": "gc", "GOOS": "linux"}, r
    assert go_buildinfo(build_blob("go1.22.0", ""))["main"] is None
    long_text = "x" * 200                                    # 2-byte varint length
    assert go_buildinfo(build_blob(long_text, ""))["go_version"] == long_text
    for bad, why in ((b"plain data" * 20, "no marker"),
                     (build_blob("go1", "")[:36], "cut inside header"),
                     (build_blob("go1.26.8", "x")[:-4], "string past end"),
                     (build_blob("go1.26.8", "").replace(bytes([8, FLAG_INLINE]), bytes([8, 0]), 1), "old layout")):
        try:
            go_buildinfo(bad)
            raise AssertionError(f"accepted: {why}")
        except ValueError:
            pass
    misaligned = b"\x00" + MAGIC + bytes(40)                # marker at offset 1: must be skipped
    try:
        go_buildinfo(misaligned)
        raise AssertionError("misaligned marker accepted")
    except ValueError:
        pass
    show(r)
    print("self-test OK")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("file", nargs="?")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.file or not Path(a.file).is_file():
        ap.error("give an existing file, or --self-test")
    try:
        with open(a.file, "rb") as f, mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) as data:
            r = go_buildinfo(data)
    except (OSError, ValueError) as e:
        sys.exit(f"error: {e}")
    print(json.dumps(r, indent=1)) if a.json else show(r)


if __name__ == "__main__":
    main()
