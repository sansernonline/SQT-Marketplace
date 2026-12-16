#!/usr/bin/env python3
"""Profile a file whose format is unknown: first bytes, entropy per block, strings with offsets.

Read-only and standard library only. It never runs or decodes the target.
Usage:
  python -I blob_profile.py <file>                    # header, entropy map, first strings
  python -I blob_profile.py <file> --block 4096 --strings 50 --min-len 6
  python -I blob_profile.py <file> --json             # same data as JSON, for comparing samples
  python -I blob_profile.py --self-test
"""
import argparse
import itertools
import json
import math
import re
import sys

# entropy bands, in bits per byte; labels are hints for the reader, not proof of the content
LOW, HIGH = 3.5, 7.2


def entropy(chunk):
    if not chunk:
        return 0.0
    counts = [0] * 256
    for b in chunk:
        counts[b] += 1
    n = len(chunk)
    return -sum(c / n * math.log2(c / n) for c in counts if c)


def band(bits):
    if bits >= HIGH:
        return "high (compressed or encrypted?)"
    if bits <= LOW:
        return "low (text, padding or tables?)"
    return "mid (code or structured data?)"


def entropy_runs(data, block):
    """Merge neighbouring blocks of the same band into runs: [start, end, band, mean bits]."""
    runs = []
    for start in range(0, len(data), block):
        bits = entropy(data[start:start + block])
        label = band(bits)
        if runs and runs[-1]["band"] == label:
            run = runs[-1]
            run["end"] = min(start + block, len(data))
            run["blocks"] += 1
            run["sum"] += bits
        else:
            runs.append({"start": start, "end": min(start + block, len(data)), "band": label, "blocks": 1, "sum": bits})
    return [{"start": r["start"], "end": r["end"], "band": r["band"], "bits": round(r["sum"] / r["blocks"], 2)} for r in runs]


def strings_with_offsets(data, min_len, limit):
    """ASCII and UTF-16LE strings, each with its file offset, in file order."""
    # keep at most `limit` of each kind: the first `limit` by offset overall are always among them
    found = []
    for m in itertools.islice(re.finditer(rb"[\x20-\x7e]{%d,}" % min_len, data), limit):
        found.append((m.start(), "ascii", m.group().decode("ascii")))
    for m in itertools.islice(re.finditer(rb"(?:[\x20-\x7e]\x00){%d,}" % min_len, data), limit):
        found.append((m.start(), "utf16le", m.group().decode("utf-16le")))
    found.sort()
    return [{"offset": o, "enc": e, "text": t[:120]} for o, e, t in found[:limit]]


def profile(data, block, min_len, limit):
    return {
        "size": len(data),
        "head_hex": data[:32].hex(" "),
        "entropy": entropy_runs(data, block),
        "strings": strings_with_offsets(data, min_len, limit),
    }


def print_report(p):
    print(f"size read: {p['size']} bytes" + (f" (file is larger; only the first {p['read_only_first_mb']} MiB read, use --max-mb)" if p.get("read_only_first_mb") else ""))
    print(f"first 32 bytes: {p['head_hex']}")
    print("entropy runs (offset range · band · mean bits per byte):")
    for r in p["entropy"]:
        print(f"  0x{r['start']:08x}-0x{r['end']:08x}  {r['band']}  {r['bits']}")
    print(f"strings (first {len(p['strings'])}):")
    for s in p["strings"]:
        print(f"  0x{s['offset']:08x} {s['enc']:7} {s['text']}")
    print("next: look the first bytes up in the published spec of each candidate format; compare 2-3 samples before naming any field")


def self_test():
    text = b"HEADER v1\x00" + b"\x00" * 600  # header then padding: a low-entropy run
    noise = bytes((i * 167 + 13) % 256 for i in range(4096))
    data = text + noise + "UTF16 label".encode("utf-16le")
    p = profile(data, 512, 6, 50)
    assert p["size"] == len(data)
    assert p["head_hex"].startswith("48 45 41 44")
    assert p["entropy"][0]["band"].startswith("low"), p["entropy"][0]
    assert any(r["band"].startswith("high") for r in p["entropy"]), p["entropy"]
    texts = {(s["enc"], s["text"]) for s in p["strings"]}
    assert ("ascii", "HEADER v1") in texts
    assert ("utf16le", "UTF16 label") in texts
    assert p["strings"][0]["offset"] == 0
    assert entropy(b"") == 0.0 and entropy(b"\x00" * 10) == 0.0
    print("self-test OK")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("file", nargs="?")
    ap.add_argument("--block", type=int, default=4096, help="bytes per entropy block")
    ap.add_argument("--strings", type=int, default=40, help="how many strings to show (0 = none)")
    ap.add_argument("--min-len", type=int, default=6)
    ap.add_argument("--max-mb", type=int, default=64, help="read at most this many MiB (memory stays bounded)")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.file:
        ap.error("give a file, or --self-test")
    if a.block < 16:
        ap.error("--block must be at least 16 bytes")
    with open(a.file, "rb") as f:
        data = f.read(a.max_mb * 1024 * 1024)
        is_cut = bool(f.read(1))
    p = profile(data, a.block, a.min_len, a.strings)
    p["read_only_first_mb"] = a.max_mb if is_cut else None
    if a.json:
        json.dump(p, sys.stdout, ensure_ascii=False, indent=1)
        print()
    else:
        print_report(p)


if __name__ == "__main__":
    main()
