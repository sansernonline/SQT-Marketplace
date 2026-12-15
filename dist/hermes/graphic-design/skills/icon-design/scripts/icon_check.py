"""Check a whole set of SVG icons, then build a page that compares them at real size and blurred.

  python icon_check.py <files.svg ...> [--out <folder>] [--brand "#4338CA"] [--grid 24]
  python icon_check.py --self-test

Checks (no network):
  - viewBox is square · no <text> <image> <foreignObject> or fonts (icons must be pure shapes)
  - stroke-width is the same across the set · every file uses the same viewBox size
  - a <title> element exists (warning only)
  - coordinates sit on the grid: on a 24 grid, values should land on .0 or .5 (not enforced, but warns if more than 20% miss)
Comparison page (needs Python Playwright · if missing it is skipped and says so):
  - every icon at 16 · 24 · 32 · 48 · 128 px on white, dark and the brand color
  - blur row: an icon that becomes a denser dark blob than the others has too much detail (Lucide blur test)
"""
import argparse
import re
import sys
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

SIZES = (16, 24, 32, 48, 128)
FORBIDDEN = {"text", "image", "foreignObject", "font", "font-face"}
NUM = re.compile(r"-?\d*\.?\d+(?:e-?\d+)?")


def local(tag):
    return tag.rsplit("}", 1)[-1]


def lint(path):
    """Return (problems, summary info) for one file"""
    problems, info = [], {"viewbox": None, "strokes": set(), "coords": []}
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError as e:
        return [f"cannot read SVG: {e}"], info
    vb = (root.get("viewBox") or "").split()
    if len(vb) == 4 and float(vb[2]) == float(vb[3]):
        info["viewbox"] = float(vb[2])
    else:
        problems.append(f"viewBox must be square (got {root.get('viewBox')!r})")
    if not any(local(e.tag) == "title" for e in root.iter()):
        problems.append("no <title> element, screen readers will skip it (warning)")
    for el in root.iter():
        name = local(el.tag)
        if name in FORBIDDEN:
            problems.append(f"has <{name}> · icons must be pure shapes, convert text to paths first")
        style = el.get("style", "")
        sw = el.get("stroke-width") or (re.search(r"stroke-width:\s*([\d.]+)", style) or [None, None])[1]
        if sw and NUM.search(sw):
            info["strokes"].add(float(NUM.search(sw)[0]))  # accept "2px" too
        for attr in ("d", "x", "y", "cx", "cy", "x1", "y1", "x2", "y2", "points", "width", "height", "r"):
            if el.get(attr):
                info["coords"] += [float(n) for n in NUM.findall(el.get(attr))]
    return problems, info


def check_set(paths, grid=24):
    """Check the whole set, return the problems as a list of messages"""
    out, viewboxes, strokes = [], set(), set()
    for p in paths:
        problems, info = lint(p)
        out += [f"{p.name}: {m}" for m in problems]
        if info["viewbox"]:
            viewboxes.add(info["viewbox"])
        strokes |= info["strokes"]
        if info["viewbox"] == grid and info["coords"]:
            off = [c for c in info["coords"] if abs(c * 2 - round(c * 2)) > 0.01]
            if len(off) / len(info["coords"]) > 0.2:
                out.append(f"{p.name}: {len(off)}/{len(info['coords'])} coordinates are not on .0 or .5 of the {grid} grid, lines will blur at real size (warning)")
    if len(viewboxes) > 1:
        out.append(f"the set uses different viewBox values: {sorted(viewboxes)}")
    if len(strokes) > 1:
        out.append(f"the set uses different stroke-width values: {sorted(strokes)} · one set should use one value")
    return out


def sheet_html(paths, brand):
    rows = []
    for p in paths:
        svg = p.read_text(encoding="utf-8")
        cells = []
        for bg, fg in (("#ffffff", "#1b1a22"), ("#16161a", "#f2f0ea"), (brand, "#ffffff")):
            icons = "".join(f'<span style="width:{s}px;height:{s}px">{svg}</span>' for s in SIZES)
            blur = f'<span class="blur" style="width:48px;height:48px">{svg}</span>'
            cells.append(f'<td style="background:{bg};color:{fg}">{icons}{blur}</td>')
        rows.append(f"<tr><th>{p.stem}</th>{''.join(cells)}</tr>")
    return f"""<!doctype html><meta charset="utf-8"><style>
body{{margin:16px;font:14px system-ui,sans-serif}}table{{border-collapse:collapse}}
th{{text-align:left;padding:8px 12px;white-space:nowrap}}td{{padding:12px}}
span{{display:inline-block;margin-right:14px;vertical-align:bottom}}span svg{{width:100%;height:100%}}
.blur{{filter:blur(3px);margin-left:18px}}</style>
<p>ขนาด {' · '.join(map(str, SIZES))} px แล้วตามด้วยภาพเบลอ · พื้นขาว · มืด · สีแบรนด์</p>
<table>{''.join(rows)}</table>"""


def render(paths, out, brand):
    page = out / "icon-sheet.html"
    page.write_text(sheet_html(paths, brand), encoding="utf-8")
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        return f"wrote {page} · Python Playwright is missing so no image was made, open the HTML page yourself"
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        tab = browser.new_page(viewport={"width": 1500, "height": 400})
        tab.goto(page.resolve().as_uri())
        tab.screenshot(path=str(out / "icon-sheet.png"), full_page=True)
        browser.close()
    return f"wrote {page} and {out / 'icon-sheet.png'} · always open the image yourself, passing the numbers does not mean it looks good"


def self_test():
    ok = []
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        good = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><title>plus</title><path d="M4 12h16M12 4v16"/></svg>'
        (d / "a.svg").write_text(good, encoding="utf-8")
        (d / "b.svg").write_text(good.replace('stroke-width="2"', 'stroke-width="1.5"'), encoding="utf-8")
        (d / "c.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 20"><text x="1" y="12">A</text></svg>', encoding="utf-8")
        (d / "d.svg").write_text(good.replace("M4 12h16M12 4v16", "M4.3 12.2h15.7M12.1 4.3v15.6"), encoding="utf-8")
        ok.append(("good set has no problems", check_set([d / "a.svg"]) == []))
        ok.append(("uneven stroke-width is caught", any("different stroke-width" in m for m in check_set([d / "a.svg", d / "b.svg"]))))
        ok.append(("missing <title> is warned", any("no <title>" in m for m in check_set([d / "c.svg"]))))
        msgs = check_set([d / "c.svg"])
        ok.append(("non-square viewBox and <text> are caught", any("must be square" in m for m in msgs) and any("<text>" in m for m in msgs)))
        ok.append(("off-grid coordinates are warned", any("not on .0 or .5" in m for m in check_set([d / "d.svg"]))))
        ok.append(("comparison page has every size and the blur row", all(f"{s}px" in sheet_html([d / "a.svg"], "#4338CA") for s in SIZES) and 'class="blur"' in sheet_html([d / "a.svg"], "#4338CA")))
    for name, passed in ok:
        print(f"  {'ผ่าน' if passed else 'fail'} {name}")
    n = sum(p for _, p in ok)
    print(f"\nself-test {n}/{len(ok)} ผ่าน")
    return n == len(ok)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("files", nargs="*", type=Path)
    ap.add_argument("--out", type=Path, default=Path("."))
    ap.add_argument("--brand", default="#4338CA")
    ap.add_argument("--grid", type=float, default=24)
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(0 if self_test() else 1)
    if not a.files:
        ap.error("give at least 1 SVG file")
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", a.brand):
        ap.error("--brand must be a hex color such as #4338CA")
    problems = check_set(a.files, a.grid)
    print("\n".join(problems) if problems else f"checked {len(a.files)} files, no problems found")
    a.out.mkdir(parents=True, exist_ok=True)
    print(render(a.files, a.out, a.brand))
    sys.exit(1 if any("(warning)" not in m for m in problems) else 0)


if __name__ == "__main__":
    main()
