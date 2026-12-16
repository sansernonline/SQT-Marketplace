#!/usr/bin/env python3
"""Compare two `pe_elf_info.py --json` outputs (old build, new build): sections, imports, exports.

Prints what was added, removed and changed. Read-only, standard library only. It is a first look
before a code-level diff in Ghidra: it shows where the two builds differ, not why.
Usage:
  python -I pe_elf_info.py old.exe --json > old.json
  python -I pe_elf_info.py new.exe --json > new.json
  python -I diff_info.py old.json new.json
  python -I diff_info.py old.json new.json --json     # same result as JSON
  python -I diff_info.py --self-test
"""
import argparse
import json
import sys
import tempfile
from pathlib import Path


def load(path):
    info = json.loads(Path(path).read_text(encoding="utf-8"))
    if not isinstance(info, dict) or "format" not in info:
        raise ValueError(f"{path}: not pe_elf_info.py --json output (no 'format' key)")
    return info


def diff_sections(old, new):
    """Match sections by name; a changed section lists each field as [old, new]."""
    a = {s["name"]: s for s in old.get("sections", [])}
    b = {s["name"]: s for s in new.get("sections", [])}
    changed = {}
    for name in a.keys() & b.keys():
        fields = {k: [a[name].get(k), b[name].get(k)] for k in a[name].keys() | b[name].keys()
                  if a[name].get(k) != b[name].get(k)}
        if fields:
            changed[name] = fields
    return {"added": sorted(b.keys() - a.keys()), "removed": sorted(a.keys() - b.keys()), "changed": changed}


def import_names(info):
    """PE imports are {library: [names]}; ELF imports are a plain list. Both become 'lib!name' or 'name' strings."""
    imports = info.get("imports") or {}
    if isinstance(imports, dict):
        return {f"{lib}!{n}" for lib, names in imports.items() for n in names}
    return set(imports)


def diff_sets(old, new):
    return {"added": sorted(new - old), "removed": sorted(old - new)}


def compare(old, new):
    return {
        "format": [old["format"], new["format"]] if old["format"] != new["format"] else None,
        "sections": diff_sections(old, new),
        "imports": diff_sets(import_names(old), import_names(new)),
        "exports": diff_sets(set(old.get("exports") or []), set(new.get("exports") or [])),
    }


def show(result):
    if result["format"]:
        print(f"format differs: {result['format'][0]} -> {result['format'][1]}  (compare like with like)")
    sec = result["sections"]
    print(f"sections: +{len(sec['added'])} -{len(sec['removed'])} ~{len(sec['changed'])}")
    for n in sec["added"]:
        print(f"  + {n}")
    for n in sec["removed"]:
        print(f"  - {n}")
    for n, fields in sorted(sec["changed"].items()):
        print(f"  ~ {n}: " + ", ".join(f"{k} {a} -> {b}" for k, (a, b) in sorted(fields.items())))
    for kind in ("imports", "exports"):
        d = result[kind]
        print(f"{kind}: +{len(d['added'])} -{len(d['removed'])}")
        for n in d["added"]:
            print(f"  + {n}")
        for n in d["removed"]:
            print(f"  - {n}")
    if not (sec["added"] or sec["removed"] or sec["changed"] or result["imports"]["added"] or result["imports"]["removed"]
            or result["exports"]["added"] or result["exports"]["removed"]):
        print("no difference in sections, imports or exports (code can still differ: use Ghidra or a byte diff)")


def self_test():
    old = {"format": "PE32+", "sections": [{"name": ".text", "vsize": "0x100"}, {"name": ".old", "vsize": "0x10"}],
           "imports": {"KERNEL32.dll": ["CreateFileW", "ExitProcess"]}, "exports": ["A (ordinal 1)"]}
    new = {"format": "PE32+", "sections": [{"name": ".text", "vsize": "0x180"}, {"name": ".new", "vsize": "0x10"}],
           "imports": {"KERNEL32.dll": ["CreateFileW"], "WS2_32.dll": ["connect"]}, "exports": ["A (ordinal 1)", "B (ordinal 2)"]}
    r = compare(old, new)
    assert r["sections"] == {"added": [".new"], "removed": [".old"], "changed": {".text": {"vsize": ["0x100", "0x180"]}}}, r
    assert r["imports"] == {"added": ["WS2_32.dll!connect"], "removed": ["KERNEL32.dll!ExitProcess"]}, r
    assert r["exports"] == {"added": ["B (ordinal 2)"], "removed": []}, r
    elf = {"format": "ELF64", "sections": [], "imports": ["puts"], "exports": []}
    assert compare(elf, elf)["imports"] == {"added": [], "removed": []}
    assert compare(old, elf)["format"] == ["PE32+", "ELF64"]
    with tempfile.TemporaryDirectory() as tmp:
        bad = Path(tmp, "bad.json")
        bad.write_text("[1]", encoding="utf-8")
        try:
            load(bad)
            raise AssertionError("wrong JSON accepted")
        except ValueError:
            pass
    show(r)
    print("self-test OK")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("old", nargs="?")
    ap.add_argument("new", nargs="?")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not (a.old and a.new):
        ap.error("give two JSON files (old, new), or --self-test")
    try:
        result = compare(load(a.old), load(a.new))
    except (OSError, ValueError) as e:
        sys.exit(f"error: {e}")
    print(json.dumps(result, indent=1)) if a.json else show(result)


if __name__ == "__main__":
    main()
