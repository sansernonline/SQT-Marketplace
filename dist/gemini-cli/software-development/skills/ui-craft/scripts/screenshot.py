"""
screenshot.py — renders a mockup and captures it, to "see it for real" before sending it to anyone
Do not skip this step: a broken layout can never be seen by reading the code.

    pip install playwright && playwright install chromium

    python screenshot.py mockup/<Project>-mockup.html _to_delete/screenshots/
    python screenshot.py mockup/<Project>-mockup.html _to_delete/screenshots/ --width 900     # test a narrow window
    python screenshot.py mockup/<Project>-mockup.html _to_delete/screenshots/ --full          # capture the whole scrollable page
    python screenshot.py mockup/<Project>-mockup.html _to_delete/screenshots/ --hide ".mock-strip,.state-switch"   # hide the mockup's control bar

You get <name>-dark.png and <name>-light.png — open both
"""

import argparse
import os
import sys
from pathlib import Path


def shoot(html_path, out_dir, width=1440, height=900, full=False, scale=1, hide="", click=""):
    from playwright.sync_api import sync_playwright

    html = Path(html_path).resolve()
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    stem = html.stem
    made = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        for theme in ("dark", "light"):
            page = browser.new_page(
                viewport={"width": width, "height": height},
                device_scale_factor=scale,
            )
            page.goto(html.as_uri())
            page.evaluate("t => document.documentElement.dataset.theme = t", theme)
            if click:                           # open another screen or state first
                page.click(click, timeout=5000)
            if hide:                            # the mockup's controls are not part of the design, so keep them out of the image
                page.add_style_tag(content=hide + "{display:none !important}")
            page.wait_for_timeout(300)          # let the transition finish first
            target = out / f"{stem}-{theme}.png"
            page.screenshot(path=str(target), full_page=full)
            made.append(target)
            page.close()
        browser.close()
    return made


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html", help="mockup file")
    ap.add_argument("outdir", nargs="?", default="out", help="output folder")
    ap.add_argument("--width", type=int, default=1440,
                    help="window width (1440=Large, 900=Medium, 600=Small)")
    ap.add_argument("--height", type=int, default=900)
    ap.add_argument("--full", action="store_true", help="capture the whole page including the part that needs scrolling")
    ap.add_argument("--scale", type=int, default=1, help="device scale factor (2 = HiDPI screen)")
    ap.add_argument("--hide", default="", help="CSS selector to hide before capturing, e.g. the FR bar or the state switch")
    ap.add_argument("--click", default="", help="CSS selector to click before capturing, e.g. the button that opens another state")
    a = ap.parse_args()

    if not os.path.exists(a.html):
        sys.exit("file not found: " + a.html)
    for f in shoot(a.html, a.outdir, a.width, a.height, a.full, a.scale, a.hide, a.click):
        print(f)


if __name__ == "__main__":
    main()
