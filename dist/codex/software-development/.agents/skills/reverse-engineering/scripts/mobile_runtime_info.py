#!/usr/bin/env python3
"""Inspect Flutter Dart AOT snapshots (libapp.so) and React Native Hermes bytecode
(.hbc / index.android.bundle). Pure stdlib; read-only.

Usage:
  python -I mobile_runtime_info.py <libapp.so|index.android.bundle>
  python -I mobile_runtime_info.py <file> --json
  python -I mobile_runtime_info.py --self-test
"""

import argparse
import json
import re
import struct
import tempfile
from pathlib import Path

HERMES_MAGIC = 0x1F1903C103BC1FC6
DART_VER_RE = re.compile(rb"([23]\.\d+\.\d+(?:-[A-Za-z0-9.]+)?)\s*\((?:stable|beta|dev)\)")
PKG_RE = re.compile(rb"package:[a-zA-Z0-9_]+/[a-zA-Z0-9_./-]{1,80}\.dart")


def inspect_file(data):
    if len(data) >= 32:
        magic = struct.unpack_from("<Q", data, 0)[0]
        if magic == HERMES_MAGIC:
            version = struct.unpack_from("<I", data, 8)[0]
            file_len = struct.unpack_from("<I", data, 32)[0] if len(data) >= 36 else 0
            func_count = struct.unpack_from("<I", data, 36)[0] if len(data) >= 40 else 0
            str_count = struct.unpack_from("<I", data, 40)[0] if len(data) >= 44 else 0
            return {
                "runtime": "react-native-hermes",
                "hermes_bytecode_version": version,
                "declared_length": file_len,
                "function_count": func_count,
                "string_count": str_count,
                "next_tool": "hermes-dec (https://github.com/P1sec/hermes-dec)",
            }
    has_flutter = b"_kDartVmSnapshotInstructions" in data or b"_kDartIsolateSnapshotInstructions" in data
    if has_flutter:
        vers = sorted({m.group(1).decode("ascii", "replace") for m in DART_VER_RE.finditer(data)})
        pkgs = sorted({m.group(0).decode("ascii", "replace") for m in PKG_RE.finditer(data)})[:40]
        return {
            "runtime": "flutter-dart-aot",
            "dart_version_hints": vers,
            "package_hints_count": len(pkgs),
            "package_hints_sample": pkgs[:20],
            "next_tool": "Blutter (https://github.com/worawit/blutter) or reFlutter",
        }
    return {"runtime": "unknown", "bytes": len(data)}


def self_test():
    hbc = bytearray(48)
    struct.pack_into("<QI", hbc, 0, HERMES_MAGIC, 96)
    struct.pack_into("<III", hbc, 32, 48, 12, 34)
    res_h = inspect_file(bytes(hbc))
    assert res_h["runtime"] == "react-native-hermes" and res_h["hermes_bytecode_version"] == 96

    dart = b"ELF..._kDartVmSnapshotInstructions...3.5.4 (stable)...package:myshop/main.dart..."
    with tempfile.NamedTemporaryFile(delete=False) as tf:
        tf.write(dart)
        p = Path(tf.name)
    try:
        res_d = inspect_file(p.read_bytes())
        assert res_d["runtime"] == "flutter-dart-aot"
        assert "3.5.4" in res_d["dart_version_hints"]
        assert "package:myshop/main.dart" in res_d["package_hints_sample"]
        print("mobile_runtime_info self-test passed")
    finally:
        p.unlink(missing_ok=True)


def main():
    ap = argparse.ArgumentParser(description="Inspect Flutter Dart AOT or React Native Hermes bytecode.")
    ap.add_argument("file", nargs="?")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        self_test()
        return
    if not args.file:
        ap.error("provide file path or --self-test")
    info = inspect_file(Path(args.file).read_bytes())
    if args.json:
        print(json.dumps(info, indent=2))
    else:
        print(json.dumps(info, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
