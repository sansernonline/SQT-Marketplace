"""Shrink design PNGs or SVGs to the sizes people really see them at, and lay them out on one sheet for a critic

python small_size_sheet.py --type logo  a.png b.svg --out _to_delete/2026-12-05-logos/small.png
python small_size_sheet.py --type poster poster.png --out small.png
python small_size_sheet.py --sizes 24,48 --bg "#ffffff,#0e1b33" a.png --out small.png
python small_size_sheet.py --self-test

- one row per input file, one cell per size x background, every cell at real pixels (no upscaling)
- `--type` picks the sizes; `--sizes` overrides them. Logo and icon sizes are the longest side; other types are width
- SVG needs Playwright (`pip install playwright && playwright install chromium`); PNG needs only Pillow
- prints 1 line per file and the sheet path; exit 1 when a file cannot be read
"""
import argparse
import io
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

# Sizes in px. Sources: 16/32 = browser favicon and tab sizes; 168 = YouTube thumbnail check in references/thumbnail.md.
# The rest are chosen defaults (2026-12-05, not from a source): a phone feed is about 360 px wide, a file list or
# slide sorter shows about 160-240 px. Override with --sizes when the medium says otherwise.
PRESETS = {
    "logo": [16, 32, 64],
    "icon": [16, 32, 64],
    "thumbnail": [168, 320],
    "banner": [360],
    "poster": [160, 360],
    "cover": [120, 240],
    "slides": [240],
}
SQUARE = {"logo", "icon"}
BACKGROUNDS = ["#ffffff", "#f2f2f2", "#111418"]
GAP = 12


def load(path):
    path = Path(path)
    if path.suffix.lower() != ".svg":
        return Image.open(path).convert("RGBA")
    from playwright.sync_api import sync_playwright
    with tempfile.TemporaryDirectory() as d, sync_playwright() as p:
        html = Path(d) / "svg.html"
        html.write_text(f'<body style="margin:0;background:transparent">'
                        f'<img src="{path.resolve().as_uri()}" style="width:1024px;display:block"></body>', encoding="utf-8")
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1024, "height": 1024})
        page.goto(html.as_uri())
        png = page.screenshot(omit_background=True, full_page=True)
        browser.close()
    img = Image.open(io.BytesIO(png)).convert("RGBA")
    box = img.getbbox()
    return img.crop(box) if box else img


def shrink(img, size, square):
    w, h = img.size
    scale = size / max(w, h) if square else size / w
    scale = min(scale, 1.0)
    return img.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)


def build(files, sizes, square, backgrounds):
    rows = []
    for f in files:
        img = load(f)
        cells = []
        for bg in backgrounds:
            for s in sizes:
                small = shrink(img, s, square)
                pad = 8
                cell = Image.new("RGBA", (small.width + pad * 2, small.height + pad * 2), bg)
                cell.alpha_composite(small, (pad, pad))
                cells.append(cell)
        rows.append(cells)
    width = max(sum(c.width for c in r) + GAP * (len(r) + 1) for r in rows)
    height = sum(max(c.height for c in r) for r in rows) + GAP * (len(rows) + 1)
    sheet = Image.new("RGBA", (width, height), "#d9d9d9")
    y = GAP
    for r in rows:
        x = GAP
        for c in r:
            sheet.alpha_composite(c, (x, y))
            x += c.width + GAP
        y += max(c.height for c in r) + GAP
    return sheet


def self_test():
    with tempfile.TemporaryDirectory() as d:
        mark = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
        ImageDraw.Draw(mark).ellipse((40, 40, 472, 472), fill="#1f6feb")
        src = Path(d) / "mark.png"
        mark.save(src)
        sheet = build([src], PRESETS["logo"], True, BACKGROUNDS)
        cells = len(PRESETS["logo"]) * len(BACKGROUNDS)
        expect_w = sum(s + 16 for s in PRESETS["logo"]) * len(BACKGROUNDS) + GAP * (cells + 1)
        assert sheet.width == expect_w, (sheet.width, expect_w)
        assert sheet.height == 64 + 16 + GAP * 2, sheet.height
    print("self-test OK")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("files", nargs="*")
    ap.add_argument("--type", choices=sorted(PRESETS), default="logo")
    ap.add_argument("--sizes", help="comma list of px, overrides --type")
    ap.add_argument("--bg", help="comma list of background colours, default white, light grey, near-black")
    ap.add_argument("--out", default="small-size-sheet.png")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.files:
        sys.exit("no input files: pass PNG or SVG paths, e.g. small_size_sheet.py --type logo mark.svg")
    sizes = [int(s) for s in a.sizes.split(",")] if a.sizes else PRESETS[a.type]
    backgrounds = a.bg.split(",") if a.bg else BACKGROUNDS
    bad = [f for f in a.files if not Path(f).is_file()]
    if bad:
        print("cannot read: " + ", ".join(bad) + " (check the path)")
        sys.exit(1)
    sheet = build(a.files, sizes, a.type in SQUARE, backgrounds)
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    sheet.convert("RGB").save(a.out)
    for f in a.files:
        print(f"{f}: {len(sizes)} sizes x {len(backgrounds)} backgrounds")
    print(f"sheet: {a.out} ({sheet.width}x{sheet.height}) - open it at 100 % and ask the guess-the-job question per row")


if __name__ == "__main__":
    main()
