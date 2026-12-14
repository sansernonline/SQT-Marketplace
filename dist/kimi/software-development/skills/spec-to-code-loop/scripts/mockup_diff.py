"""Capture a mockup screen and the real app screen at the same size and diff them pixel by pixel.

Usage (one screen per call):
  python mockup_diff.py --mockup mockup/App-mockup.html#screen=home --mockup-selector .frame \
      --app http://localhost:3000/#view=home --width 1360 --height 826 \
      --mask ".clock,video,iframe" --out _to_delete/check/home.png [--limit 12.5]

--mockup / --app   a URL, or a path to an .html file (opened as file://)
--*-selector       crop to this element (the mockup's device frame); the app is shot as the whole viewport when omitted
--app-init         JS run before the app loads, e.g. to store a login or consent so the real screen shows
--mask             CSS selectors of live areas (clock, video, ads) painted grey in both shots before comparing;
                   separated by ";" so a selector may hold commas, e.g. ".clock;video;:is(.ad,.promo)"
--tolerance        0-255 per colour channel that still counts as the same (default 40: ignores anti-aliasing, not real changes)
--limit            fail (exit 1) when the differing share is above this percentage; store one limit per screen

Prints one line:  <out> differs <pct>% [limit <n>%] OK|WORSE
Exit code: 0 within the limit (or no limit) · 1 WORSE than --limit · 2 could not run (missing package, selector not found)
The image is three panels: mockup | app | app dimmed with every differing pixel in red.
Needs: pip install playwright pillow  (and `playwright install chromium`, or Chrome via --channel chrome).
"""
import argparse
import io
import pathlib
import sys

try:
    from PIL import Image, ImageChops, ImageDraw
    from playwright.sync_api import sync_playwright
except ImportError as err:
    print(f"missing {err.name}: run  pip install playwright pillow  then  playwright install chromium", file=sys.stderr)
    sys.exit(2)

RECTS = ("(sels) => sels.flatMap(s => [...document.querySelectorAll(s)]).map(e => e.getBoundingClientRect())"
         ".filter(r => r.width && r.height).map(r => [r.x, r.y, r.right, r.bottom])")


def to_url(target):
    if "://" in target:
        return target
    path, _, frag = target.partition("#")
    return pathlib.Path(path).resolve().as_uri() + ("#" + frag if frag else "")


def shoot(browser, url, selector, w, h, masks, wait, init=""):
    # a frame selector usually sits inside a larger page (device bezel, margins), so give it 200px of room on each axis
    pg = browser.new_page(viewport={"width": w + 200, "height": h + 200} if selector else {"width": w, "height": h})
    if init:
        pg.add_init_script(init)
    pg.goto(to_url(url))
    pg.wait_for_timeout(wait)
    clip = {"x": 0, "y": 0, "width": w, "height": h}
    if selector:
        box = pg.locator(selector).first.bounding_box() if pg.locator(selector).count() else None
        if not box:
            print(f"selector not found or hidden: {selector} on {url} - check --mockup-selector/--app-selector", file=sys.stderr)
            sys.exit(2)
        # skip a 1px frame border when the element is 2px larger than the target size
        inset = 1 if round(box["width"]) == w + 2 else 0
        clip = {"x": box["x"] + inset, "y": box["y"] + inset, "width": w, "height": h}
    rects = [[x - clip["x"], y - clip["y"], r - clip["x"], b - clip["y"]] for x, y, r, b in pg.evaluate(RECTS, masks)]
    img = Image.open(io.BytesIO(pg.screenshot(clip=clip))).convert("RGB").crop((0, 0, w, h))
    pg.close()
    return img, rects


def diff(mock, app, rects, tolerance):
    for img in (mock, app):
        draw = ImageDraw.Draw(img)
        for x, y, r, b in rects:
            draw.rectangle([x, y, r, b], fill=(128, 128, 128))
    bands = [b.point(lambda v: 255 if v > tolerance else 0) for b in ImageChops.difference(mock, app).split()]
    hit = ImageChops.lighter(ImageChops.lighter(bands[0], bands[1]), bands[2])
    pct = 100 * hit.histogram()[255] / (hit.width * hit.height)
    over = Image.blend(app, Image.new("RGB", app.size, (0, 0, 0)), 0.6)  # dim the app 60% so the red stands out
    over.paste(Image.new("RGB", app.size, (255, 40, 40)), mask=hit)
    sheet = Image.new("RGB", (app.width * 3 + 32, app.height), (255, 255, 255))
    for i, im in enumerate((mock, app, over)):
        sheet.paste(im, (i * (app.width + 16), 0))
    return pct, sheet


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--mockup", required=True)
    ap.add_argument("--mockup-selector", default="")
    ap.add_argument("--app", required=True)
    ap.add_argument("--app-selector", default="")
    ap.add_argument("--width", type=int, required=True)
    ap.add_argument("--height", type=int, required=True)
    ap.add_argument("--app-init", default="")
    ap.add_argument("--mask", default="")
    ap.add_argument("--tolerance", type=int, default=40)
    ap.add_argument("--limit", type=float)
    ap.add_argument("--wait", type=int, default=1000, help="ms to wait after load for fonts and images (raise for slow pages)")
    ap.add_argument("--channel", default="", help="browser channel, e.g. chrome")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    masks = [s.strip() for s in a.mask.split(";") if s.strip()]
    with sync_playwright() as p:
        browser = p.chromium.launch(**({"channel": a.channel} if a.channel else {}))
        mock, m_rects = shoot(browser, a.mockup, a.mockup_selector, a.width, a.height, masks, a.wait)
        app, a_rects = shoot(browser, a.app, a.app_selector, a.width, a.height, masks, a.wait, a.app_init)
        browser.close()
    pct, sheet = diff(mock, app, m_rects + a_rects, a.tolerance)
    out = pathlib.Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out)
    worse = a.limit is not None and pct > a.limit
    limit = f" limit {a.limit:.2f}%" if a.limit is not None else ""
    print(f"{out} differs {pct:.2f}%{limit} {'WORSE' if worse else 'OK'}")
    sys.exit(1 if worse else 0)


if __name__ == "__main__":
    main()
