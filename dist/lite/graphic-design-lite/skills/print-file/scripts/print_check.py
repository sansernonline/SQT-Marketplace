"""print_check.py — check print-shop files by numbers (bleed · embedded fonts · image resolution · total ink) instead of by eye

    python print_check.py pdf work.pdf                  # needs poppler (pdfinfo · pdffonts) in PATH
    python print_check.py pdf work.pdf --bleed-mm 5     # the shop asks for 5 mm bleed
    python print_check.py ppi --px 1200 --mm 100        # image 1200 px wide placed 100 mm wide → ppi
    python print_check.py ppi --px 3000 --mm 2000 --kind vinyl --min-ppi 150
    python print_check.py ink 80 70 60 90               # C M Y K as percentages → total ink
    python print_check.py --self-test

Thresholds come from references/print-specs.json (has a checked date) · if the shop gives other values, pass the shop's values through flags
Passing here does not mean the print shop accepts it · still ask the shop and get a proof · standard Python only + poppler
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import date
from pathlib import Path

SPECS = Path(__file__).resolve().parent.parent / "references" / "print-specs.json"
MM_PER_INCH = 25.4
PT_PER_INCH = 72


def mm_to_pt(mm: float) -> float:
    return mm * PT_PER_INCH / MM_PER_INCH


def ppi(px: float, mm: float) -> float:
    return px / (mm / MM_PER_INCH)


def total_ink(c: float, m: float, y: float, k: float) -> float:
    return c + m + y + k


def input_errors(px: float | None = None, mm: float | None = None, cmyk: list[float] | None = None) -> list[str]:
    """User-supplied values must make sense before calculating (guards against divide by zero and negative numbers)"""
    bad = []
    if mm is not None and mm <= 0:
        bad.append(f"--mm must be greater than 0 (got {mm:g}) · give the real print size in millimeters")
    if px is not None and px <= 0:
        bad.append(f"--px must be greater than 0 (got {px:g}) · give the pixel count of the side measured")
    if cmyk is not None and any(not 0 <= v <= 100 for v in cmyk):
        bad.append(f"ink values must be between 0–100 (got {' '.join(f'{v:g}' for v in cmyk)}) · give C M Y K as percentages")
    return bad


def parse_boxes(text: str) -> dict[str, list[tuple[float, float, float, float]]]:
    """Read the output of `pdfinfo -box -f 1 -l N` → {box name: [box of each page]}"""
    boxes: dict[str, list] = {}
    for m in re.finditer(r"^(?:Page\s+\d+\s+)?(MediaBox|BleedBox|TrimBox):\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)",
                         text, re.M):
        boxes.setdefault(m[1], []).append(tuple(float(m[i]) for i in range(2, 6)))
    return boxes


def check_bleed(boxes: dict, bleed_mm: float, tol_pt: float) -> list[str]:
    bad = []
    need = mm_to_pt(bleed_mm)
    trims, bleeds = boxes.get("TrimBox", []), boxes.get("BleedBox", [])
    if not trims or len(trims) != len(bleeds):
        return ["cannot read TrimBox/BleedBox · export again with crop marks and bleed ticked"]
    for n, (t, b) in enumerate(zip(trims, bleeds), 1):
        sides = {"left": t[0] - b[0], "bottom": t[1] - b[1], "right": b[2] - t[2], "top": b[3] - t[3]}
        short = {k: v for k, v in sides.items() if v < need - tol_pt}
        if short:
            got = ", ".join(f"{k} {v / PT_PER_INCH * MM_PER_INCH:.1f} mm" for k, v in short.items())
            bad.append(f"page {n} bleed is under {bleed_mm:g} mm: {got} · extend the background image past the trim line and export again")
    return bad


def parse_fonts(text: str) -> list[tuple[str, bool]]:
    """Read the output of `pdffonts` → [(font name, embedded or not)] · the end of each row is emb sub uni objectID(2 numbers)"""
    rows = []
    for line in text.splitlines()[2:]:
        parts = line.split()
        if len(parts) >= 7 and parts[-5] in ("yes", "no"):
            rows.append((parts[0], parts[-5] == "yes"))
    return rows


def check_fonts(rows: list[tuple[str, bool]]) -> list[str]:
    return [f"font {name} is not embedded in the PDF · embed the font or convert it to outlines (check the license first)" for name, emb in rows if not emb]


def run(cmd: list[str]) -> str:
    if not shutil.which(cmd[0]):
        sys.exit(f"{cmd[0]} not found in PATH · install poppler (Windows: winget install oschwartz10612.Poppler)")
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        sys.exit(f"{cmd[0]} failed: {r.stderr.strip()[:300]}")
    return r.stdout


def check_pdf(path: Path, bleed_mm: float, tol_pt: float) -> list[str]:
    boxes = parse_boxes(run(["pdfinfo", "-box", "-f", "1", "-l", "9999", str(path)]))
    return check_bleed(boxes, bleed_mm, tol_pt) + check_fonts(parse_fonts(run(["pdffonts", str(path)])))


def self_test() -> int:
    specs = json.loads(SPECS.read_text(encoding="utf-8"))
    ok = True

    def expect(name, got, want, tol=0.01):
        nonlocal ok
        hit = abs(got - want) <= tol
        ok &= hit
        print(f"{name}: {got:.2f} (expected {want})", "ผ่าน" if hit else "ไม่ผ่าน")

    expect("3 mm in pt", mm_to_pt(3), 8.50)
    expect("1200 px at 100 mm", ppi(1200, 100), 304.8)
    expect("total ink 80+70+60+90", total_ink(80, 70, 60, 90), 300)
    b = mm_to_pt(3)
    good = parse_boxes(f"MediaBox: 0.00 0.00 100.00 100.00\nBleedBox: 0.00 0.00 100.00 100.00\nTrimBox: {b:.2f} {b:.2f} {100 - b:.2f} {100 - b:.2f}\n")
    bare = parse_boxes("MediaBox: 0 0 100 100\nBleedBox: 0 0 100 100\nTrimBox: 0 0 100 100\n")
    tol = specs["bleed_tolerance_pt"]
    cases = [("3 mm bleed present", check_bleed(good, 3, tol), 0), ("no bleed", check_bleed(bare, 3, tol), 1),
             ("3 mm bleed but the shop asks for 5", check_bleed(good, 5, tol), 1)]
    fonts = ("name type encoding emb sub uni object ID\n" + "-" * 40 + "\n"
             "ABCDEF+Sarabun-Regular CID TrueType Identity-H yes yes yes 10 0\n"
             "Tahoma TrueType WinAnsi no no no 11 0\n")
    cases.append(("1 of 2 fonts not embedded", check_fonts(parse_fonts(fonts)), 1))
    cases += [("--mm 0", input_errors(px=100, mm=0), 1), ("--px negative", input_errors(px=-5, mm=50), 1),
              ("ink 120 and -5", input_errors(cmyk=[120, 0, 0, -5]), 1), ("normal values", input_errors(1200, 100, [80, 70, 60, 90]), 0)]
    for name, bad, want in cases:
        ok &= len(bad) == want
        print(f"{name}: caught {len(bad)} findings (expected {want})", "ผ่าน" if len(bad) == want else "ไม่ผ่าน")
    if shutil.which("pdfinfo") and shutil.which("pdffonts"):  # poppler present → try a real PDF written here
        with tempfile.TemporaryDirectory() as d:
            pdf = Path(d) / "t.pdf"
            pdf.write_text(f"%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n"
                           f"3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 100 100]/BleedBox[0 0 100 100]"
                           f"/TrimBox[{b:.3f} {b:.3f} {100 - b:.3f} {100 - b:.3f}]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n", encoding="latin-1")
            got = check_pdf(pdf, 3, tol)
            ok &= not got
            print("real PDF (poppler) 3 mm bleed:", "ผ่าน" if not got else f"ไม่ผ่าน {got}")
    else:
        print("skipping the real PDF check: poppler not found in PATH")
    if date.today() > date.fromisoformat(specs["recheck_by"]):
        print(f"warning: thresholds last checked {specs['checked']}, past the due date {specs['recheck_by']} · check with the shop and the sources in SKILL.md before trusting them")
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    if "--self-test" in sys.argv[1:]:
        sys.exit(self_test())
    specs = json.loads(SPECS.read_text(encoding="utf-8"))
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("pdf")
    p.add_argument("file", type=Path)
    p.add_argument("--bleed-mm", type=float, default=specs["bleed_mm"], help="bleed required, in mm (default from print-specs.json)")
    q = sub.add_parser("ppi")
    q.add_argument("--px", type=float, required=True, help="pixel count of the side measured")
    q.add_argument("--mm", type=float, required=True, help="real print size of the same side, in mm")
    q.add_argument("--kind", choices=list(specs["min_ppi"]), default="flyer")
    q.add_argument("--min-ppi", type=float, help="the shop gives another value (default from print-specs.json)")
    r = sub.add_parser("ink")
    r.add_argument("cmyk", type=float, nargs=4, metavar=("C", "M", "Y", "K"))
    a = ap.parse_args()

    problems = input_errors(getattr(a, "px", None), getattr(a, "mm", None), getattr(a, "cmyk", None))
    if problems:
        sys.exit(chr(10).join(problems))
    if a.cmd == "pdf":
        bad = check_pdf(a.file, a.bleed_mm, specs["bleed_tolerance_pt"])
    elif a.cmd == "ppi":
        value, need = ppi(a.px, a.mm), a.min_ppi or specs["min_ppi"][a.kind]
        print(f"{value:.1f} ppi at real size (threshold {need:g})")
        bad = [] if value >= need else [f"below {need:g} ppi · use a larger image or reduce the print size (never enlarge a small image)"]
    else:
        total = total_ink(*a.cmyk)
        print(f"total ink {total:g}% (limit {specs['max_total_ink_percent']}%)")
        bad = [] if total <= specs["max_total_ink_percent"] else ["total ink is over the limit · lower the color values or use 100K black for small text"]
    for line in bad:
        print("ไม่ผ่าน:", line)
    print("ผ่านทุกข้อ · still ask the shop and get a proof" if not bad else f"ไม่ผ่าน {len(bad)} findings")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
