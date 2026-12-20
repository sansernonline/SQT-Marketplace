"""apply_renames.py — safely carry out the plan in rename-log.csv: check first · by default touches no files · makes copies, never moves the originals

    python apply_renames.py rename-log.csv                 # check the plan only (dry-run), print what would be done
    python apply_renames.py rename-log.csv --apply         # after all checks pass, copy to the new names · originals stay intact
    python apply_renames.py rename-log.csv --undo          # delete the copies that --apply made (only those still byte-identical to the original)
    python apply_renames.py --self-test

rename-log.csv: header row `old,new` (other columns such as note are kept untouched) · paths are relative to --root (default = the csv file's folder)
Checks: source missing · new names duplicate each other · new name collides with an existing file · new name equals old name · any error → nothing is done, not even one file
Warnings (do not stop the work): uppercase, spaces, Thai characters, forbidden words (final new latest edit copy) per the rules in SKILL.md
--apply writes <csv>.applied.csv for --undo to read · standard Python only
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import re
import shutil
import sys
import tempfile
from pathlib import Path

BANNED = re.compile(r"(?:^|[-_.])(final|new|latest|edit|copy)(?:[-_.]|$)", re.I)


def read_plan(csv_path: Path) -> list[tuple[str, str]]:
    with csv_path.open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    if not rows or not {"old", "new"} <= set(rows[0]):
        sys.exit(f"{csv_path} must have a header row old,new · fix the column headers and rerun")
    return [(r["old"].strip(), r["new"].strip()) for r in rows if r["old"].strip() or r["new"].strip()]


def validate(plan: list[tuple[str, str]], root: Path) -> tuple[list[str], list[str]]:
    """Return (errors, warnings)"""
    errors, warns = [], []
    seen: dict[str, str] = {}
    for old, new in plan:
        if not old or not new:
            errors.append(f"half-empty row: old={old!r} new={new!r}")
            continue
        if not (root / old).is_file():
            errors.append(f"source missing: {old}")
        if old == new:
            errors.append(f"new name equals old name: {old}")
        if not (root / new).resolve().is_relative_to(root.resolve()):
            errors.append(f"new name is outside the root folder: {new} · use only paths under root")
            continue
        key = Path(new).as_posix().lower()  # Windows/Mac cannot tell case apart, so count it as a collision
        if key in seen:
            errors.append(f"new names duplicate: {new} (from {seen[key]} and {old})")
        seen[key] = old
        if (root / new).exists() and old != new:
            errors.append(f"new name collides with an existing file: {new}")
        name = Path(new).name
        if name != name.lower() or " " in name or re.search(r"[฀-๿]", name) or BANNED.search(name):
            warns.append(f"name breaks the rules (lowercase · no spaces or Thai · no final/new/latest/edit/copy): {new}")
    return errors, warns


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def apply(plan: list[tuple[str, str]], root: Path, log: Path) -> int:
    done = []
    for old, new in plan:
        dst = root / new
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(root / old, dst)
        if sha(root / old) != sha(dst):
            sys.exit(f"copy {old} → {new} does not match the original · stopped, check the disk · remove copies already made with --undo")
        done.append((old, new))
        with log.open("w", encoding="utf-8", newline="") as f:  # write every file; if it fails midway, undo still works · csv.writer quotes names that contain commas
            w = csv.writer(f)
            w.writerow(["old", "new"])
            w.writerows(done)
    return len(done)


def undo(root: Path, log: Path) -> int:
    if not log.exists():
        sys.exit(f"{log} not found · --apply was never run or the log was deleted")
    removed = 0
    for old, new in read_plan(log):
        src, dst = root / old, root / new
        if dst.is_file() and src.is_file() and sha(src) == sha(dst):
            dst.unlink()
            removed += 1
        else:
            print(f"skip {new}: no copy, or the original is missing or has changed · not deleting, to avoid losing data")
    return removed


def self_test() -> int:
    ok = True
    with tempfile.TemporaryDirectory() as d:
        root = Path(d)
        for n in ("a.png", "b.png", "c.png", "d.png", "e.png", "Final Copy.png"):
            (root / n).write_bytes(n.encode())
        before = sorted(p.name for p in root.iterdir())
        bad_plan = [("a.png", "x-a.png"), ("b.png", "x-b.png"), ("c.png", "x-b.png"),  # duplicate new name
                    ("gone.png", "x-gone.png"),                                      # source missing
                    ("d.png", "e.png"),                                              # collides with an existing file
                    ("Final Copy.png", "Final New.png")]                             # breaks the rules but is not an error → warning
        errors, warns = validate(bad_plan, root)
        hit = len(errors) == 3 and len(warns) == 1
        out_err, _ = validate([("a.png", "../out.png")], root)
        hit &= len(out_err) == 1 and "outside" in out_err[0]
        ok &= hit
        print(f"bad plan: {len(errors)} errors (expected 3: duplicate name · source missing · collides with existing file) {len(warns)} warnings (expected 1) · ../out.png rejected:", "ผ่าน" if hit else "ไม่ผ่าน")
        csv_path = root / "rename-log.csv"
        csv_path.write_text("old,new\n" + "".join(f"{o},{n}\n" for o, n in bad_plan), encoding="utf-8")
        sys.argv = ["x", str(csv_path)]  # dry-run through the real main must fail and touch no files
        try:
            main()
            code = 0
        except SystemExit as e:
            code = e.code
        untouched = sorted(p.name for p in root.iterdir() if p.name != "rename-log.csv") == before
        ok &= bool(code) and untouched
        print("dry-run on bad plan: exits with an error and touches no files:", "ผ่าน" if code and untouched else "ไม่ผ่าน")
        good = [("a.png", "02-exports/camp-hero-ig-v01.png"), ("b.png", "02-exports/camp-menu-ig-v01.png")]
        errors, _ = validate(good, root)
        log = root / "applied.csv"
        n = apply(good, root, log) if not errors else 0
        copied = all((root / new).is_file() and (root / old).is_file() for old, new in good)
        ok &= n == 2 and copied
        print(f"--apply on good plan: copied {n}/2 originals intact:", "ผ่าน" if n == 2 and copied else "ไม่ผ่าน")
        (root / good[0][1]).write_bytes(b"edited")  # a copy that was edited: undo must not delete it
        removed = undo(root, log)
        kept = (root / good[0][1]).is_file() and not (root / good[1][1]).exists()
        ok &= removed == 1 and kept
        print(f"--undo: removed {removed} (expected 1) did not remove the edited copy:", "ผ่าน" if removed == 1 and kept else "ไม่ผ่าน")
        (root / "c,d.png").write_bytes(b"comma")  # name with a comma: undo must handle it
        comma = [("c,d.png", "02-exports/camp,x-ig-v01.png")]
        log2 = root / "applied2.csv"
        apply(comma, root, log2)
        r2 = undo(root, log2)
        ok &= r2 == 1 and not (root / comma[0][1]).exists()
        print(f"--undo with comma in name: removed {r2} (expected 1):", "ผ่าน" if r2 == 1 else "ไม่ผ่าน")
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    if "--self-test" in sys.argv[1:]:
        sys.exit(self_test())
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("csv", type=Path)
    ap.add_argument("--root", type=Path, help="folder that the paths in the csv refer to (default = the csv's folder)")
    ap.add_argument("--apply", action="store_true", help="really copy (without it = check only)")
    ap.add_argument("--undo", action="store_true", help="delete the copies that --apply made")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    root = a.root or a.csv.resolve().parent
    log = a.csv.with_suffix(".applied.csv")
    if a.undo:
        print(f"removed {undo(root, log)} file copies · originals not touched")
        return
    plan = read_plan(a.csv)
    errors, warns = validate(plan, root)
    for w in warns:
        print("warning:", w)
    if errors:
        sys.exit("\n".join(f"error: {e}" for e in errors) + f"\ndid nothing · fix {a.csv.name} and rerun")
    print(f"plan of {len(plan)} files ผ่านทุกข้อ")
    if not a.apply:
        for old, new in plan:
            print(f"  would copy {old} → {new}")
        print("no file touched yet · add --apply to do it for real")
        return
    n = apply(plan, root, log)
    print(f"copied {n}/{len(plan)} files · originals intact · undo log {log.name}")


if __name__ == "__main__":
    main()
