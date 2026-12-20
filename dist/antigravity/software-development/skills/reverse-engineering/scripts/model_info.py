#!/usr/bin/env python3
"""Read the header of an AI model file without loading it: safetensors, GGUF, or pickle (.pkl, .pt/.bin zip).

Read-only, standard library only. A pickle is never unpickled: its opcodes are listed with `pickletools.genops`
and only the modules and names it would import are reported, because loading a pickle can run code.
Usage:
  python -I model_info.py <file>            # kind, tensors, metadata or pickle imports
  python -I model_info.py <file> --limit 0  # show everything
  python -I model_info.py <file> --json
  python -I model_info.py --self-test

Format sources (opened 2026-12-16):
  safetensors: https://github.com/huggingface/safetensors (README, "Format"): 8-byte little-endian uint64 N, then N bytes of
    JSON that starts with "{"; entries {"dtype","shape","data_offsets"}; optional "__metadata__" of string values;
    the library caps the header at 100MB.
  GGUF: https://github.com/ggml-org/ggml/blob/master/docs/gguf.md : magic "GGUF", uint32 version (3 in that spec),
    uint64 tensor_count, uint64 metadata_kv_count, then key/value pairs, then tensor infos, all little-endian here;
    strings are uint64 length + bytes; ggml_type codes are copied from that page (it says ggml.h is authoritative).
  pickle: https://docs.python.org/3/library/pickletools.html (genops). PyTorch .pt/.bin zips hold data.pkl:
    seen on a real file (see the skill notes), not taken from a spec (ยังไม่ได้ตรวจ against PyTorch's own docs).
"""
import argparse
import io
import json
import pickletools
import struct
import sys
import tempfile
import zipfile
from pathlib import Path

MAX_SAFETENSORS_HEADER = 100 * 1024 * 1024   # same cap as the safetensors library
MAX_PICKLE = 256 * 1024 * 1024               # model pickles hold structure, not weights; bigger is suspicious
MAX_COUNT = 10_000_000                       # sanity limit for tensor and key counts read from a header
MAX_ARRAY_DEPTH = 8

GGML_TYPES = {0: "F32", 1: "F16", 2: "Q4_0", 3: "Q4_1", 6: "Q5_0", 7: "Q5_1", 8: "Q8_0", 9: "Q8_1", 10: "Q2_K",
              11: "Q3_K", 12: "Q4_K", 13: "Q5_K", 14: "Q6_K", 15: "Q8_K", 16: "IQ2_XXS", 17: "IQ2_XS", 18: "IQ3_XXS",
              19: "IQ1_S", 20: "IQ4_NL", 21: "IQ3_S", 22: "IQ2_S", 23: "IQ4_XS", 24: "I8", 25: "I16", 26: "I32",
              27: "I64", 28: "F64", 29: "IQ1_M", 30: "BF16", 34: "TQ1_0", 35: "TQ2_0", 39: "MXFP4", 40: "NVFP4",
              41: "Q1_0", 42: "Q2_0", 43: "F8_E4M3"}
# gguf_metadata_value_type -> struct format of a scalar
GGUF_SCALARS = {0: "<B", 1: "<b", 2: "<H", 3: "<h", 4: "<I", 5: "<i", 6: "<f", 7: "<?", 10: "<Q", 11: "<q", 12: "<d"}
GGUF_STRING, GGUF_ARRAY = 8, 9
STRING_OPS = {"SHORT_BINUNICODE", "BINUNICODE", "BINUNICODE8", "UNICODE", "SHORT_BINSTRING", "BINSTRING", "STRING"}


# ---------- safetensors ----------
def safetensors_info(data):
    if len(data) < 9:
        raise ValueError("file shorter than the 8-byte safetensors length field")
    (n,) = struct.unpack_from("<Q", data, 0)
    if n > MAX_SAFETENSORS_HEADER or 8 + n > len(data):
        raise ValueError(f"header length {n} is over the cap or past the end of the file")
    header = json.loads(bytes(data[8:8 + n]).decode("utf-8"))
    if not isinstance(header, dict):
        raise ValueError("safetensors header is not a JSON object")
    meta = header.pop("__metadata__", {})
    tensors, dtypes, params = [], {}, 0
    for name, t in header.items():
        shape = t.get("shape", [])
        count = 1
        for d in shape:
            count *= d
        params += count
        dtypes[t.get("dtype")] = dtypes.get(t.get("dtype"), 0) + 1
        tensors.append({"name": name, "dtype": t.get("dtype"), "shape": shape, "data_offsets": t.get("data_offsets")})
    return {"kind": "safetensors", "header_bytes": n, "metadata": meta, "tensor_count": len(tensors),
            "parameters": params, "dtypes": dtypes, "tensors": tensors}


# ---------- GGUF ----------
class Cursor:
    """Sequential reader over a bytes-like object; a short read is an error, never a silent truncation."""
    def __init__(self, data):
        self.d, self.at = data, 0

    def take(self, n):
        if n < 0 or self.at + n > len(self.d):
            raise ValueError(f"GGUF file ends inside a field at byte {self.at}")
        out = self.d[self.at:self.at + n]
        self.at += n
        return out

    def unpack(self, fmt):
        return struct.unpack(fmt, self.take(struct.calcsize(fmt)))[0]

    def string(self):
        return bytes(self.take(self.unpack("<Q"))).decode("utf-8", "replace")


def gguf_value(c, vtype, depth=0):
    if vtype in GGUF_SCALARS:
        return c.unpack(GGUF_SCALARS[vtype])
    if vtype == GGUF_STRING:
        return c.string()
    if vtype == GGUF_ARRAY:
        if depth >= MAX_ARRAY_DEPTH:
            raise ValueError("GGUF arrays nested too deep")
        etype, n = c.unpack("<I"), c.unpack("<Q")
        if n > len(c.d):
            raise ValueError(f"array of {n} elements cannot fit in the file")
        items = [gguf_value(c, etype, depth + 1) for _ in range(n)]
        return {"array_of": etype, "length": n, "first": items[:3]}
    raise ValueError(f"unknown GGUF value type {vtype}")


def gguf_info(data):
    c = Cursor(data)
    if bytes(c.take(4)) != b"GGUF":
        raise ValueError("no GGUF magic")
    version, tensor_count, kv_count = c.unpack("<I"), c.unpack("<Q"), c.unpack("<Q")
    if version > 0xFFFF:
        raise ValueError("big-endian GGUF is not read by this script")
    if version != 3:
        raise ValueError(f"GGUF version {version}: the spec read for this script describes version 3 only")
    if tensor_count > MAX_COUNT or kv_count > MAX_COUNT:
        raise ValueError("tensor or key count is implausibly large")
    meta = {}
    for _ in range(kv_count):
        key = c.string()
        meta[key] = gguf_value(c, c.unpack("<I"))
    tensors, types = [], {}
    for _ in range(tensor_count):
        name = c.string()
        dims = [c.unpack("<Q") for _ in range(c.unpack("<I"))]
        ttype, offset = c.unpack("<I"), c.unpack("<Q")
        tname = GGML_TYPES.get(ttype, f"type#{ttype}")
        types[tname] = types.get(tname, 0) + 1
        tensors.append({"name": name, "dims": dims, "type": tname, "offset": offset})
    align = meta.get("general.alignment", 32)
    data_start = c.at + (-c.at % align) if isinstance(align, int) and align > 0 else None
    return {"kind": "gguf", "version": version, "metadata_count": kv_count, "metadata": meta,
            "tensor_count": tensor_count, "types": types, "tensors": tensors, "tensor_data_starts_at": data_start}


# ---------- pickle ----------
def pickle_imports(data):
    """Modules and names a pickle would import, found by listing opcodes. Nothing is executed.
    STACK_GLOBAL takes its module and name from the two strings pushed before it (heuristic, อนุมาน)."""
    imports, recent, memo, last_string = [], [], {}, None
    other = {"REDUCE": 0, "OBJ": 0, "INST": 0, "NEWOBJ": 0, "NEWOBJ_EX": 0, "BUILD": 0}
    memo_next = 0
    for op, arg, _ in pickletools.genops(data):
        name = op.name
        if name in STRING_OPS:
            last_string = arg if isinstance(arg, str) else arg.decode("latin-1")
            recent = (recent + [last_string])[-2:]
        elif name in ("GLOBAL", "INST"):
            imports.append(arg.replace(" ", ".", 1))
        elif name == "STACK_GLOBAL":
            if len(recent) == 2:
                imports.append(".".join(recent))
            else:
                imports.append("(unresolved)")
        elif name == "MEMOIZE":
            memo[memo_next], memo_next = last_string, memo_next + 1
        elif name in ("PUT", "BINPUT", "LONG_BINPUT"):
            memo[arg] = last_string
        elif name in ("GET", "BINGET", "LONG_BINGET") and memo.get(arg) is not None:
            last_string = memo[arg]
            recent = (recent + [last_string])[-2:]
        if name in other:
            other[name] += 1
    counts = {}
    for i in imports:
        counts[i] = counts.get(i, 0) + 1
    return {"imports": counts, "opcodes": {k: v for k, v in other.items() if v}}


def pickle_info(data):
    return {"kind": "pickle", "bytes": len(data), "protocol": data[1] if data[:1] == b"\x80" and len(data) > 1 else None,
            **pickle_imports(data)}


def zip_info(data):
    z = zipfile.ZipFile(io.BytesIO(data))
    pkls = [i for i in z.infolist() if i.filename.endswith("data.pkl")]
    if not pkls:
        raise ValueError("zip without a data.pkl entry: not a PyTorch checkpoint")
    out = []
    for i in pkls:
        if i.file_size > MAX_PICKLE:
            raise ValueError(f"{i.filename} is {i.file_size} bytes, over the {MAX_PICKLE} byte cap")
        entry = pickle_info(z.read(i))
        entry["entry"] = i.filename
        out.append(entry)
    return {"kind": "pytorch zip", "entries": len(z.namelist()), "pickles": out}


# ---------- dispatch ----------
def inspect(path):
    with open(path, "rb") as f:
        head = f.read(16)
        f.seek(0)
        if head[:4] == b"GGUF":
            return gguf_info(f.read())
        if head[:4] == b"PK\x03\x04":
            return zip_info(f.read())
        if head[:1] == b"\x80" and 2 <= head[1] <= 5:
            data = f.read(MAX_PICKLE + 1)
            if len(data) > MAX_PICKLE:
                raise ValueError("pickle over the size cap")
            return pickle_info(data)
        if len(head) >= 9 and head[8:9] == b"{":
            return safetensors_info(f.read())
    raise ValueError("not safetensors, GGUF, pickle or a PyTorch zip — run triage.py first")


def show(info, limit):
    cut = (lambda xs: list(xs)[:limit] if limit else list(xs))
    print(f"kind: {info['kind']}")
    if info["kind"] == "safetensors":
        print(f"tensors: {info['tensor_count']} · parameters: {info['parameters']} · dtypes: {info['dtypes']}")
        print(f"metadata: {info['metadata']}")
        for t in cut(info["tensors"]):
            print(f"  {t['name']} {t['dtype']} {t['shape']}")
    elif info["kind"] == "gguf":
        print(f"version: {info['version']} · tensors: {info['tensor_count']} · types: {info['types']}"
              f" · tensor data starts at byte {info['tensor_data_starts_at']}")
        print(f"metadata ({info['metadata_count']}):")
        for k, v in cut(info["metadata"].items()):
            print(f"  {k} = {str(v)[:160]}")
        for t in cut(info["tensors"]):
            print(f"  tensor {t['name']} {t['type']} {t['dims']}")
    else:
        for p in (info["pickles"] if info["kind"] == "pytorch zip" else [info]):
            print(f"pickle {p.get('entry', '')} protocol={p['protocol']} bytes={p['bytes']} opcodes={p['opcodes']}")
            for name, n in cut(sorted(p["imports"].items())):
                print(f"  imports {name} x{n}")
        print("imports come from opcode listing only (stack-global names are inferred); nothing was loaded")


# ---------- self-test ----------
def gguf_string(s):
    return struct.pack("<Q", len(s.encode())) + s.encode()


def tiny_gguf():
    body = gguf_string("general.architecture") + struct.pack("<I", 8) + gguf_string("llama")
    body += gguf_string("tok.tokens") + struct.pack("<IIQ", 9, 8, 2) + gguf_string("a") + gguf_string("b")
    body += gguf_string("general.alignment") + struct.pack("<II", 4, 32)
    body += gguf_string("w") + struct.pack("<I", 2) + struct.pack("<QQ", 4, 3) + struct.pack("<IQ", 12, 0)
    return b"GGUF" + struct.pack("<IQQ", 3, 1, 3) + body


def self_test():
    import pickle
    st_header = json.dumps({"__metadata__": {"format": "pt"}, "w": {"dtype": "F16", "shape": [2, 3], "data_offsets": [0, 12]}}).encode()
    st = struct.pack("<Q", len(st_header)) + st_header + bytes(12)
    s = safetensors_info(st)
    assert s["tensor_count"] == 1 and s["parameters"] == 6 and s["metadata"] == {"format": "pt"} and s["dtypes"] == {"F16": 1}, s
    for bad in (b"\x01" * 4, struct.pack("<Q", 10**9) + b"{", struct.pack("<Q", 2) + b"[]"):
        try:
            safetensors_info(bad)
            raise AssertionError("bad safetensors accepted")
        except ValueError:
            pass
    g = gguf_info(tiny_gguf())
    assert g["metadata"]["general.architecture"] == "llama" and g["metadata"]["tok.tokens"]["length"] == 2, g
    assert g["tensors"] == [{"name": "w", "dims": [4, 3], "type": "Q4_K", "offset": 0}] and g["types"] == {"Q4_K": 1}, g
    assert g["tensor_data_starts_at"] % 32 == 0, g
    for bad in (tiny_gguf()[:-5], b"GGUF" + struct.pack("<IQQ", 2, 0, 0), b"GGUF" + struct.pack("<IQQ", 3, 0, 10**9),
                b"GGUF" + struct.pack(">I", 3) + bytes(16)):
        try:
            gguf_info(bad)
            raise AssertionError("bad GGUF accepted")
        except ValueError:
            pass
    from collections import OrderedDict
    for proto in (2, 4):                                  # GLOBAL form and STACK_GLOBAL form (a repeat use is a memo fetch, not a new import)
        p = pickle_info(pickle.dumps({"a": OrderedDict(), "b": OrderedDict()}, protocol=proto))
        assert p["imports"] == {"collections.OrderedDict": 1}, (proto, p)
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        z.writestr("arch/data.pkl", pickle.dumps(OrderedDict(), protocol=2))
        z.writestr("arch/data/0", bytes(8))
    zi = zip_info(buf.getvalue())
    assert zi["entries"] == 2 and zi["pickles"][0]["imports"] == {"collections.OrderedDict": 1}, zi
    with tempfile.TemporaryDirectory() as tmp:
        for name, blob, kind in (("m.safetensors", st, "safetensors"), ("m.gguf", tiny_gguf(), "gguf"),
                                 ("m.pkl", pickle.dumps([1], protocol=4), "pickle"), ("m.pt", buf.getvalue(), "pytorch zip")):
            Path(tmp, name).write_bytes(blob)
            assert inspect(Path(tmp, name))["kind"] == kind, name
        Path(tmp, "junk").write_bytes(b"hello world, not a model")
        try:
            inspect(Path(tmp, "junk"))
            raise AssertionError("junk accepted")
        except ValueError:
            pass
        show(inspect(Path(tmp, "m.gguf")), 5)
        show(inspect(Path(tmp, "m.pt")), 5)
    print("self-test OK")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("file", nargs="?")
    ap.add_argument("--limit", type=int, default=30, help="items per list, 0 = all")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.file or not Path(a.file).is_file():
        ap.error("give an existing file, or --self-test")
    try:
        info = inspect(a.file)
    except (OSError, ValueError, struct.error, zipfile.BadZipFile) as e:
        sys.exit(f"error: {e}")
    print(json.dumps(info, indent=1, default=str)) if a.json else show(info, a.limit)


if __name__ == "__main__":
    main()
