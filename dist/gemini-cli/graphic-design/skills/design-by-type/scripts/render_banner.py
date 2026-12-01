"""Render an HTML banner to a real-size PNG, and place it next to a reference image for comparison

python render_banner.py banner.html --size 1240x652 --out banner.png
python render_banner.py banner.html --size 1240x652 --out banner.png --compare ref.png   # gives banner-compare.png: reference on top, our work below
python render_banner.py --self-test

- captures only the `.stage` element (not the whole page) at 2x resolution, then checks the size of the image
- `<span class="ic" style="--i:url(icons/x.svg)">` is replaced with inline SVG, because Chromium does not load CSS masks from file://
- reports the fonts that actually loaded · if Thai fonts did not load = do not ship
"""
import argparse
import re
import sys
import tempfile
from pathlib import Path

ICON = re.compile(r'<span class="ic" style="--i:url\(([^)]+\.svg)\)"></span>')


def inline_icons(src, base):
    def svg(m):
        body = (base / m[1]).read_text(encoding="utf-8")
        return body.replace("<svg ", '<svg class="ic" ', 1)
    src = ICON.sub(svg, src)
    return src.replace("</style>", "svg.ic{background:none;-webkit-mask:none;mask:none}</style>", 1)


def render(html, size, out, scale=2):
    from playwright.sync_api import sync_playwright
    w, h = size
    built = html.with_name(html.stem + ".built.html")
    built.write_text(inline_icons(html.read_text(encoding="utf-8"), html.parent), encoding="utf-8")
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        page = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=scale)
        page.goto(built.resolve().as_uri())
        page.evaluate("document.fonts.ready")
        fonts = page.evaluate("[...document.fonts].filter(f => f.status == 'loaded').map(f => f.family + ' ' + f.weight)")
        box = page.locator(".stage").bounding_box()
        page.locator(".stage").screenshot(path=str(out))
        b.close()
    from PIL import Image
    got = Image.open(out).size
    ok = (round(box["width"]), round(box["height"])) == (w, h) and got == (w * scale, h * scale)
    return fonts, got, ok


def compare(ref, out):
    from PIL import Image
    a = Image.open(ref).convert("RGB")
    b = Image.open(out).convert("RGB").resize(a.size)
    s = Image.new("RGB", (a.width, a.height * 2 + 16), "#888")
    s.paste(a, (0, 0))
    s.paste(b, (0, a.height + 16))
    path = out.with_name(out.stem + "-compare.png")
    s.save(path)
    return path


def self_test():
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        (d / "icons").mkdir()
        (d / "icons" / "dot.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>')
        html = d / "b.html"
        html.write_text('<!doctype html><meta charset="utf-8"><style>body{margin:0}.stage{width:300px;height:100px;background:#123}</style>'
                        '<div class="stage"><span class="ic" style="--i:url(icons/dot.svg)"></span></div>', encoding="utf-8")
        built = inline_icons(html.read_text(), d)
        checks = [("icon replaced with inline SVG", '<svg class="ic"' in built and "--i:url" not in built)]
        _, got, ok = render(html, (300, 100), d / "b.png")
        checks.append(("2x image size matches", ok and got == (600, 200)))
        _, _, bad = render(html, (320, 100), d / "c.png")
        checks.append(("size mismatch is caught", not bad))
    for name, ok in checks:
        print(("ผ่าน     " if ok else "ไม่ผ่าน  ") + name)
    print(f"self-test {sum(ok for _, ok in checks)}/{len(checks)}")
    return all(ok for _, ok in checks)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("html", nargs="?")
    ap.add_argument("--size", help="widthxheight such as 1200x628")
    ap.add_argument("--out")
    ap.add_argument("--compare", help="reference image, placed on top; our work goes below")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(0 if self_test() else 1)
    if not (a.html and a.size and a.out):
        ap.error("need html --size --out")
    size = tuple(int(x) for x in a.size.lower().split("x"))
    fonts, got, ok = render(Path(a.html), size, Path(a.out))
    print("fonts loaded:", ", ".join(fonts) or "(none · fonts did not load, do not ship)")
    print(f"image {got[0]}x{got[1]} · " + ("size matches" if ok else f"size does not match {a.size} · check .stage"))
    if a.compare:
        print("compare:", compare(Path(a.compare), Path(a.out)))
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
