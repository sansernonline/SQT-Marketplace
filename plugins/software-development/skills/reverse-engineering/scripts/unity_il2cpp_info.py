#!/usr/bin/env python3
"""Inspect a Unity IL2CPP global-metadata.dat file: magic, version, header table
offsets/sizes, and printable assembly/image hints. Pure stdlib; read-only.

Usage:
  python -I unity_il2cpp_info.py <global-metadata.dat>
  python -I unity_il2cpp_info.py <global-metadata.dat> --json
  python -I unity_il2cpp_info.py <global-metadata.dat> --force   # unknown version: magic/version/dll hints only
  python -I unity_il2cpp_info.py --self-test
"""

import argparse
import json
import re
import struct
import sys
import tempfile
from pathlib import Path

MAGIC = 0xFAB11BAF
# Versions whose header starts with (offset, size) pairs for string literal, literal data, string.
# Both sources agree on 23-31 only: Il2CppDumper supports 16-31 (Metadata.cs), Cpp2IL supports 23-112
# and adds a Count field to every section from v38 (Il2CppGlobalMetadataSectionHeader.cs).
# Read 2026-12-21: https://github.com/Perfare/Il2CppDumper/blob/master/Il2CppDumper/Il2Cpp/Metadata.cs
#                  https://github.com/SamboyCoding/Cpp2IL/blob/development/LibCpp2IL/Metadata/Il2CppGlobalMetadataSectionHeader.cs
SUPPORTED_VERSIONS = range(23, 32)
EXIT_UNSUPPORTED_VERSION = 3
DLL_RE = re.compile(rb"[A-Za-z0-9_.-]{3,64}\.dll")


class UnsupportedVersion(ValueError):
    pass


def inspect_metadata(data, force=False):
    if len(data) < 256:
        raise ValueError("file too short for Unity global-metadata.dat (< 256 bytes)")
    magic, version = struct.unpack_from("<II", data, 0)
    if magic != MAGIC:
        raise ValueError(f"not a plain Unity global-metadata.dat (magic 0x{magic:08X}, expected 0x{MAGIC:08X}; may be encrypted/obfuscated)")
    is_known = version in SUPPORTED_VERSIONS
    if not is_known and not force:
        supported = f"{SUPPORTED_VERSIONS.start}-{SUPPORTED_VERSIONS.stop - 1}"
        raise UnsupportedVersion(f"unknown metadata version {version}; header layout known only for {supported}. Use --force to print magic/version/dll hints only.")
    assemblies = sorted({m.group(0).decode("ascii", "replace") for m in DLL_RE.finditer(data)})[:80]
    info = {
        "magic": f"0x{magic:08X}",
        "il2cpp_version": version,
        "bytes": len(data),
    }
    if is_known:
        string_lit_off, string_lit_size = struct.unpack_from("<II", data, 8)
        string_lit_data_off, string_lit_data_size = struct.unpack_from("<II", data, 16)
        string_off, string_size = struct.unpack_from("<II", data, 24)
        info["string_literal_table"] = {"offset": string_lit_off, "size": string_lit_size}
        info["string_literal_data"] = {"offset": string_lit_data_off, "size": string_lit_data_size}
        info["string_table"] = {"offset": string_off, "size": string_size}
    info["dll_hints_count"] = len(assemblies)
    info["dll_hints_sample"] = assemblies[:25]
    return info


def self_test():
    buf = bytearray(300)
    struct.pack_into("<II", buf, 0, MAGIC, 29)
    struct.pack_into("<II", buf, 8, 256, 16)
    buf[260:279] = b"Assembly-CSharp.dll"
    with tempfile.NamedTemporaryFile(delete=False) as tf:
        tf.write(buf)
        p = Path(tf.name)
    try:
        info = inspect_metadata(p.read_bytes())
        assert info["il2cpp_version"] == 29
        assert "Assembly-CSharp.dll" in info["dll_hints_sample"]
        print("unity_il2cpp_info self-test passed")
    finally:
        p.unlink(missing_ok=True)


def main():
    ap = argparse.ArgumentParser(description="Inspect Unity IL2CPP global-metadata.dat.")
    ap.add_argument("file", nargs="?")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--force", action="store_true", help="accept an unknown version; skip header tables")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        self_test()
        return
    if not args.file:
        ap.error("provide global-metadata.dat path or --self-test")
    p = Path(args.file)
    try:
        info = inspect_metadata(p.read_bytes(), force=args.force)
    except UnsupportedVersion as e:
        print(f"error: {e}", file=sys.stderr)
        sys.exit(EXIT_UNSUPPORTED_VERSION)
    except (ValueError, OSError) as e:
        print(f"error: {e}", file=sys.stderr)
        sys.exit(2)
    if args.json:
        print(json.dumps(info, indent=2))
    else:
        print(f"Unity IL2CPP global-metadata.dat · version {info['il2cpp_version']} · {info['bytes']} bytes")
        if "string_table" in info:
            print(f"  string table: offset {info['string_table']['offset']} size {info['string_table']['size']}")
        print(f"  assemblies ({info['dll_hints_count']}): {', '.join(info['dll_hints_sample'][:12])}")


if __name__ == "__main__":
    main()
