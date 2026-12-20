#!/usr/bin/env python3
"""Find and list the JavaScript embedded in Node SEA, Deno compile and Bun compile executables.
Never runs the target. Pure stdlib. The file is memory-mapped, never loaded whole.

Layouts come from the runtimes' own source, read 2026-12-21 (main branches, so an older or newer
runtime may differ: when the pieces are found but do not fit, the answer is "found, layout unknown"):
  Node SEA   https://nodejs.org/api/single-executable-applications.html (injection: resource, section or
             note named NODE_SEA_BLOB, fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2:1)
             https://github.com/nodejs/node/blob/main/src/node_sea.h        (kMagic, SeaFlags, header)
             https://github.com/nodejs/node/blob/main/src/node_sea.cc       (SeaDeserializer::Read)
             https://github.com/nodejs/node/blob/main/src/blob_serializer_deserializer-inl.h (string = size_t length + bytes)
             https://github.com/nodejs/node/blob/v22.23.2/src/node_sea.h    (older header: no main-format byte)
  Deno       https://github.com/denoland/deno/blob/main/cli/standalone/binary.rs         (serialize_binary_data_section)
             https://github.com/denoland/deno/blob/main/cli/rt/binary.rs                 (deserialize_binary_data_section)
             https://github.com/denoland/deno/blob/main/cli/lib/standalone/binary.rs     (MAGIC_BYTES, Metadata, RemoteModuleEntry)
             https://github.com/denoland/deno/blob/main/cli/lib/standalone/virtual_fs.rs (VfsEntry JSON keys)
  Bun        https://github.com/oven-sh/bun/blob/main/src/standalone_graph/StandaloneModuleGraph.rs
             (TRAILER, Offsets, CompiledModuleGraphFile, Encoding)

Usage:
  python -I js_runtime_bundle.py <exe> [--json] [--extract <dir>]
Exit 0 = something found · 1 = nothing found · 2 = bad input.
"""

import argparse
import json
import mmap
import struct
import sys
from pathlib import Path
from typing import Callable, NamedTuple
from urllib.parse import urlsplit

SCRIPT_EXTS = (".js", ".mjs", ".cjs", ".ts", ".mts", ".cts", ".jsx", ".tsx")
LAYOUT_UNKNOWN = "found, layout unknown"

SEA_MAGIC = struct.pack("<I", 0x143DA20)
SEA_FUSE = b"NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2:"
SEA_SNAPSHOT, SEA_CODE_CACHE, SEA_ASSETS, SEA_EXEC_ARGV = 1 << 1, 1 << 2, 1 << 3, 1 << 4
SEA_KNOWN_FLAGS = (1 << 7) - 1          # bits 0-6 in node_sea.h

DENO_MAGIC = b"d3n0l4nd"

BUN_TRAILER = b"\n---- Bun! ----\n"
BUN_OFFSETS = struct.Struct("<Q6I")         # byte_count · modules_ptr(off,len) · entry id · argv ptr(off,len) · flags
BUN_FILE = struct.Struct("<12I4B")          # 6 StringPointers · encoding · loader · module_format · side
BUN_ENC_UTF16 = 2


class Module(NamedTuple):
    path: str
    size: int
    read: Callable[[], bytes]


class Reader:
    def __init__(self, buf, pos):
        self.buf, self.pos = buf, pos

    def skip(self, n):
        if n < 0 or self.pos + n > len(self.buf):
            raise ValueError("data ends early")
        self.pos += n
        return self.pos - n

    def take(self, n):
        start = self.skip(n)
        return self.buf[start:start + n]

    def uint(self, size):
        return int.from_bytes(self.take(size), "little")


def find_all(mm, needle):
    i = mm.find(needle)
    while i >= 0:
        yield i
        i = mm.find(needle, i + 1)


def reader_for(mm, start, size):
    return lambda: mm[start:start + size]


def is_script(path):
    return path.lower().endswith(SCRIPT_EXTS)


def sea_string(r):
    """node's WriteStringView: 8-byte length then bytes. Returns (offset, length)."""
    n = r.uint(8)
    return r.skip(n), n


def parse_sea(mm, pos, has_format):
    """has_format: Node 24+ headers carry a main-format byte after the exec-argv byte, Node 22 does not."""
    r = Reader(mm, pos + len(SEA_MAGIC))
    flags, ext = r.uint(4), r.uint(1)
    fmt = r.uint(1) if has_format else None
    if flags & ~SEA_KNOWN_FLAGS or ext > 2 or (fmt or 0) > 1:
        raise ValueError("not a SEA header")
    path_off, path_len = sea_string(r)
    code_off, code_len = sea_string(r)
    if flags & SEA_CODE_CACHE:
        sea_string(r)
    assets = []
    if flags & SEA_ASSETS:
        for _ in range(r.uint(8)):
            k_off, k_len = sea_string(r)
            v_off, v_len = sea_string(r)
            assets.append((mm[k_off:k_off + k_len].decode("utf-8", "replace"), v_off, v_len))
    if flags & SEA_EXEC_ARGV:
        for _ in range(r.uint(8)):
            sea_string(r)
    path = mm[path_off:path_off + path_len].decode("utf-8", "replace")
    return flags, fmt, path, (code_off, code_len), assets


def detect_node_sea(mm):
    fuse = mm.find(SEA_FUSE)
    fuse_on = fuse >= 0 and mm[fuse + len(SEA_FUSE):fuse + len(SEA_FUSE) + 1] == b"1"
    for pos in find_all(mm, SEA_MAGIC):
        parsed = None
        for has_format in (True, False):
            try:
                parsed = parse_sea(mm, pos, has_format)
                break
            except ValueError:
                pass
        if not parsed:
            continue
        flags, fmt, path, code, assets = parsed
        scripts = [Module(k, n, reader_for(mm, o, n)) for k, o, n in assets if is_script(k)]
        mods = scripts if flags & SEA_SNAPSHOT else [Module(path, code[1], reader_for(mm, *code))] + scripts
        notes = [f"fuse NODE_SEA_FUSE_...: {'1 (injected)' if fuse_on else 'not 1'}"]
        if flags & SEA_SNAPSHOT:
            notes.append("main is a V8 startup snapshot, not JavaScript")
        if len(assets) > len(scripts):
            notes.append(f"{len(assets) - len(scripts)} non-script assets not listed")
        return {"runtime": "Node SEA", "version": None, "entry": path,
                "format": None if fmt is None else "ES module" if fmt else "CommonJS", "modules": mods, "notes": notes}
    if fuse_on:
        return unknown("Node SEA", "fuse is 1 but no blob header matched")
    return None


def unknown(runtime, why):
    return {"runtime": runtime, "version": None, "entry": None, "modules": [], "notes": [LAYOUT_UNKNOWN, why]}


def vfs_files(entries, prefix=""):
    """Yield (path, file dict) from the JSON entries: [{"Dir": {n, e}} | {"File": {...}} | {"Symlink": {...}}]."""
    for entry in entries:
        if "Dir" in entry:
            yield from vfs_files(entry["Dir"]["e"], f"{prefix}{entry['Dir']['n']}/")
        elif "File" in entry:
            yield prefix + entry["File"]["n"], entry["File"]


def deno_vfs_modules(mm, vfs, data_start, data_len):
    mods = []
    for path, f in vfs_files(vfs):
        parts = [("", f["o"])] + ([(".transpiled.js", f["m"])] if "m" in f else [])
        for suffix, (off, n) in parts:
            if off + n > data_len:
                raise ValueError("vfs file points outside the data")
            if suffix or is_script(path):
                mods.append(Module(path + suffix, n, reader_for(mm, data_start + off, n)))
    return mods


def deno_remote_module(mm, r, specs):
    """One remote module record. Returns the Modules it holds (source, plus the transpiled JS if any)."""
    spec_id = r.uint(4)
    r.skip(1)                                           # media type
    n = r.uint(4)
    src = r.skip(n)
    has = r.uint(1)
    out = [Module(deno_url_path(specs.get(spec_id, f"id-{spec_id}")), n, reader_for(mm, src, n))]
    for flag, suffix in ((1, ".transpiled.js"), (2, ".map"), (4, ".cjs-exports")):
        if has & flag:
            n = r.uint(4)
            off = r.skip(n)
            if flag == 1:
                out.append(Module(out[0].path + suffix, n, reader_for(mm, off, n)))
    return out


def deno_url_path(spec):
    u = urlsplit(spec)
    return f"{u.netloc}{u.path}" if u.scheme in ("http", "https") else spec


def parse_deno(mm, pos):
    r = Reader(mm, pos + len(DENO_MAGIC))
    meta = json.loads(r.take(r.uint(8)))
    if "entrypoint_key" not in meta:
        raise ValueError("not Deno metadata")
    try:
        r.skip(r.uint(8))                                # npm snapshot
        specs = {}
        for _ in range(r.uint(4)):
            s = r.take(r.uint(4)).decode("utf-8", "replace")
            specs[r.uint(4)] = s
        r.skip(8 * r.uint(4))                            # redirects: id + id
        remote = []
        for _ in range(r.uint(4)):
            remote += deno_remote_module(mm, r, specs)
        vfs = json.loads(r.take(r.uint(8)))
        data_len = r.uint(8)
        data_start = r.skip(data_len)
        if r.take(len(DENO_MAGIC)) != DENO_MAGIC:
            raise ValueError("end magic missing")
        return meta, remote + deno_vfs_modules(mm, vfs, data_start, data_len)
    except (ValueError, KeyError, TypeError) as e:
        return meta, e


def detect_deno(mm):
    for pos in find_all(mm, DENO_MAGIC):
        try:
            meta, mods = parse_deno(mm, pos)
        except ValueError:
            continue
        if isinstance(mods, Exception):
            return unknown("Deno compile", f"metadata read, rest did not fit ({mods})")
        return {"runtime": "Deno compile", "version": meta.get("app_version"),
                "entry": meta["entrypoint_key"], "modules": mods,
                "notes": ["version is app_version from deno.json/package.json; the Deno version is not stored"]}
    return None


def bun_module(mm, base, raw):
    f = BUN_FILE.unpack(raw)
    name = mm[base + f[0]:base + f[0] + f[1]].decode("utf-8", "replace")
    off, n, encoding = base + f[2], f[3], f[12]
    if encoding == BUN_ENC_UTF16:
        return Module(name, n, lambda: mm[off:off + n].decode("utf-16-le").encode("utf-8"))
    return Module(name, n, reader_for(mm, off, n))


def parse_bun(mm, trailer_pos):
    at = trailer_pos - BUN_OFFSETS.size
    if at < 0:
        return None
    count, mod_off, mod_len, entry_id, *_ = BUN_OFFSETS.unpack(mm[at:at + BUN_OFFSETS.size])
    base = at - count
    if base < 0 or mod_off + mod_len > count:
        return None                                     # the runtime's own constant, not a payload
    if mod_len % BUN_FILE.size:
        return unknown("Bun compile", "module table size does not fit 52-byte records")
    mods = [bun_module(mm, base, mm[base + mod_off + i:base + mod_off + i + BUN_FILE.size])
            for i in range(0, mod_len, BUN_FILE.size)]
    if entry_id >= len(mods) and mods:
        return unknown("Bun compile", "entry point id is outside the module table")
    return {"runtime": "Bun compile", "version": None, "entry": mods[entry_id].path if mods else None,
            "modules": mods, "notes": ["the Bun version is not stored in the payload"]}


def detect_bun(mm):
    for pos in find_all(mm, BUN_TRAILER):
        found = parse_bun(mm, pos)
        if found:
            return found
    return None


def safe_rel(path):
    parts = []
    for p in path.replace("\\", "/").split("/"):
        if p in ("", "."):
            continue
        if p == ".." or "\0" in p:
            raise ValueError(f"unsafe path in the executable: {path!r}")
        parts.append(p.replace(":", "_"))                # drive letters, alternate streams
    if not parts:
        raise ValueError(f"empty path in the executable: {path!r}")
    return Path(*parts)


def extract(found, outdir):
    out = Path(outdir).resolve()
    out.mkdir(parents=True, exist_ok=True)
    for m in found["modules"]:
        target = (out / safe_rel(m.path)).resolve()
        if out not in target.parents:
            raise ValueError(f"{m.path}: would land outside {out}")
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(m.read())
    return len(found["modules"])


def describe(d):
    return {**d, "modules": [{"path": m.path, "size": m.size} for m in d["modules"]]}


def print_text(d):
    print(f"runtime: {d['runtime']}")
    print(f"version: {d['version'] or 'not stored'}")
    print(f"entry:   {d['entry'] or 'unknown'}" + (f" ({d['format']})" if d.get("format") else ""))
    for m in d["modules"]:
        print(f"{m.size:>10}  {m.path}")
    print(f"{len(d['modules'])} embedded files · {sum(m.size for m in d['modules']):,} bytes")
    for n in d["notes"]:
        print(f"note: {n}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("exe")
    ap.add_argument("--json", action="store_true", help="print JSON instead of text")
    ap.add_argument("--extract", metavar="DIR", help="write the embedded JavaScript under DIR (rerun overwrites)")
    a = ap.parse_args()
    if not Path(a.exe).is_file():
        ap.error(f"not a file: {a.exe}")
    with open(a.exe, "rb") as f:
        if f.seek(0, 2) == 0:
            ap.error(f"empty file: {a.exe}")
    with open(a.exe, "rb") as f, mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) as mm:
        found = [d for d in (detect_node_sea(mm), detect_deno(mm), detect_bun(mm)) if d]
        try:
            if a.extract:
                for d in found:
                    print(f"extracted {extract(d, a.extract)} files to {Path(a.extract).resolve()}", file=sys.stderr)
        except (ValueError, OSError) as e:
            sys.exit(f"error: {e}")
        if a.json:
            print(json.dumps([describe(d) for d in found], indent=2))
        else:
            for d in found:
                print_text(d)
    if not found:
        print("no embedded JavaScript runtime payload found", file=sys.stderr)
    return 0 if found else 1


if __name__ == "__main__":
    sys.exit(main())
