#!/usr/bin/env python3
"""Decode raw Protocol Buffers (Protobuf) wire-format bytes without a .proto schema.
Pure stdlib; read-only, bounds-checked, masks secret-like values.

Usage:
  python -I protobuf_wire.py <payload.bin>
  python -I protobuf_wire.py <payload.bin> --json
  python -I protobuf_wire.py --self-test
"""

import argparse
import json
import re
import struct
import sys
import tempfile
from pathlib import Path

MAX_BYTES = 16 * 1024 * 1024
MAX_DEPTH = 6
MAX_FIELDS = 500
SECRET_RE = re.compile(r"(bearer\s+\S+|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}|sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,})", re.I)


def read_varint(buf, pos, end):
    val = shift = 0
    while pos < end:
        b = buf[pos]
        pos += 1
        val |= (b & 0x7F) << shift
        if not (b & 0x80):
            return val, pos
        shift += 7
        if shift > 63:
            raise ValueError("varint overflow")
    raise ValueError("truncated varint")


def looks_printable(b):
    if not b:
        return True
    try:
        s = b.decode("utf-8")
    except UnicodeDecodeError:
        return False
    printable = sum(1 for ch in s if ch.isprintable() or ch in "\t\r\n")
    return printable / len(s) >= 0.9


def mask_secret(s):
    return SECRET_RE.sub("[MASKED]", s)


def decode_message(buf, start=0, end=None, depth=0):
    if end is None:
        end = len(buf)
    pos = start
    fields = []
    while pos < end and len(fields) < MAX_FIELDS:
        tag, pos = read_varint(buf, pos, end)
        field_num = tag >> 3
        wire_type = tag & 0x07
        if field_num == 0:
            raise ValueError("invalid field number 0")
        if wire_type == 0:
            val, pos = read_varint(buf, pos, end)
            fields.append({"field": field_num, "wire": "varint", "value": val})
        elif wire_type == 1:
            if pos + 8 > end:
                raise ValueError("truncated fixed64")
            raw = buf[pos:pos + 8]
            pos += 8
            fields.append({"field": field_num, "wire": "fixed64", "uint64": struct.unpack("<Q", raw)[0], "double": struct.unpack("<d", raw)[0]})
        elif wire_type == 2:
            length, pos = read_varint(buf, pos, end)
            if pos + length > end:
                raise ValueError("truncated length-delimited field")
            chunk = buf[pos:pos + length]
            pos += length
            entry = {"field": field_num, "wire": "bytes", "length": length}
            if depth < MAX_DEPTH and length >= 2:
                try:
                    nested = decode_message(chunk, 0, len(chunk), depth + 1)
                    if nested:
                        entry["nested"] = nested
                        fields.append(entry)
                        continue
                except ValueError:
                    pass
            if looks_printable(chunk):
                entry["utf8"] = mask_secret(chunk.decode("utf-8", "replace")[:200])
            else:
                entry["hex"] = chunk[:32].hex() + ("..." if length > 32 else "")
            fields.append(entry)
        elif wire_type == 5:
            if pos + 4 > end:
                raise ValueError("truncated fixed32")
            raw = buf[pos:pos + 4]
            pos += 4
            fields.append({"field": field_num, "wire": "fixed32", "uint32": struct.unpack("<I", raw)[0], "float": round(struct.unpack("<f", raw)[0], 6)})
        else:
            raise ValueError(f"unsupported wire type {wire_type}")
    return fields


def self_test():
    # field 1 = varint 150 (08 96 01), field 2 = string "testing" (12 07 "testing")
    sample = bytes([0x08, 0x96, 0x01, 0x12, 0x07]) + b"testing"
    with tempfile.NamedTemporaryFile(delete=False) as tf:
        tf.write(sample)
        p = Path(tf.name)
    try:
        res = decode_message(p.read_bytes())
        assert len(res) == 2
        assert res[0] == {"field": 1, "wire": "varint", "value": 150}
        assert res[1]["field"] == 2 and res[1]["utf8"] == "testing"
        print("protobuf_wire self-test passed")
    finally:
        p.unlink(missing_ok=True)


def main():
    ap = argparse.ArgumentParser(description="Decode raw Protobuf wire format without a .proto file.")
    ap.add_argument("file", nargs="?")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        self_test()
        return
    if not args.file:
        ap.error("provide a file path or --self-test")
    p = Path(args.file)
    data = p.read_bytes()
    if len(data) > MAX_BYTES:
        sys.exit(f"file exceeds {MAX_BYTES} byte limit")
    fields = decode_message(data)
    if args.json:
        print(json.dumps({"file": str(p), "bytes": len(data), "fields": fields}, indent=2, ensure_ascii=False))
    else:
        print(f"File: {p.name} ({len(data)} bytes) · {len(fields)} top-level fields")
        for f in fields:
            val = f.get("value", f.get("utf8", f.get("hex", f.get("uint64", f.get("uint32", f"<nested:{len(f.get('nested', []))}>")))))
            print(f"  #{f['field']} ({f['wire']}): {val}")


if __name__ == "__main__":
    main()
