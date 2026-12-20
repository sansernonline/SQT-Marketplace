"""check_deck.py — opens a deck in a real browser, captures every slide, and finds content that overflows its frame

    python check_deck.py docs/Project_Presentation-v1.0.html --out _to_delete/deck-check

You get: 1 image per slide (p01.png …) · sheet-1.png … (thumbnails, 9 slides per sheet, to view at once) · the list of issues on stdout
Issues it finds: the whole slide taller than 1080 (scrollHeight) · things overflowing the 1920×1080 edge · overlap with the foot bar at the bottom · text in card/detail/list overflowing its box · text smaller than 16px · images that do not load
Needs playwright (pip install playwright && playwright install chromium) and Pillow
exit 1 when an issue is found

    python check_deck.py --self-test       # the sample deck must pass · adding 12px text must be caught (no playwright → skipped and says so)
"""
from __future__ import annotations

import argparse
import re
import shutil
from pathlib import Path

import sys

try:
    from PIL import Image
    from playwright.sync_api import sync_playwright
except ImportError:                                           # --self-test must say plainly that it skipped, not fail
    if "--self-test" in sys.argv:
        print("SKIP self-test: playwright or Pillow is missing (pip install playwright pillow && playwright install chromium)")
        raise SystemExit(0)
    raise SystemExit("playwright and Pillow are required: pip install playwright pillow && playwright install chromium")

PROBE = """(s) => {
  const out = [], box = s.getBoundingClientRect(), k = box.width / 1920;
  const foot = 1080 - 120;                              // area of .foot and .pg
  const name = el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '')
    + ' "' + (el.textContent || '').trim().slice(0, 40) + '"';
  if (s.scrollHeight > s.clientHeight + 2) out.push('content overflows the slide: height ' + s.scrollHeight + ' px of 1080 (cut off when presenting)');
  for (const el of s.querySelectorAll('*')) {
    if (el.closest('aside,template,.chatlog') || !el.offsetParent) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const x = (r.left - box.left) / k, y = (r.top - box.top) / k, w = r.width / k, h = r.height / k;
    if (x < -1 || y < -1 || x + w > 1921 || y + h > 1081) out.push('overflows the slide edge: ' + name(el));
    else if (!el.matches('.foot,.pg') && !el.closest('.foot,.pg') && y + h > foot && getComputedStyle(el).position !== 'absolute' && !el.closest('[style*="absolute"]'))
      out.push('overlaps the bottom bar: ' + name(el));
    const cs = getComputedStyle(el);
    if (el.matches('.card,.detail,.list>div,.layer,.box,.toc a,pre') && cs.overflowY !== 'auto' && el.scrollHeight > el.clientHeight + 2)
      out.push('text overflows the box: ' + name(el));
    if (el.children.length === 0 && el.textContent.trim() && parseFloat(cs.fontSize) < 16 && !el.closest('svg'))
      out.push('smaller than 16px: ' + name(el));
    if (el.tagName === 'IMG' && !(el.complete && el.naturalWidth)) out.push('image does not load: ' + (el.getAttribute('src') || '').slice(0, 60));
  }
  return [...new Set(out)];
}"""


def self_test() -> int:
    import subprocess
    import tempfile
    here = Path(__file__).resolve()
    example = here.parent.parent / "assets" / "slides-example.html"
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        good, bad = t / "good.html", t / "bad.html"
        shutil.copy(example.parent / "example-logo.png", t)       # bad-src.html cites this image by a path beside the file
        text = example.read_text(encoding="utf-8")
        (t / "bad-src.html").write_text(text.replace("</section>", '<p style="font-size:12px">tiny</p></section>', 1), encoding="utf-8")
        for out, src in ((good, example), (bad, t / "bad-src.html")):   # 12px on the first slide = must be caught
            subprocess.run([sys.executable, "-B", str(here.with_name("build_deck.py")), str(src), "-o", str(out)],
                           check=True, capture_output=True)

        def run(deck):
            return subprocess.run([sys.executable, "-B", str(here), str(deck), "--out", str(t / deck.stem), "--wait", "300"],
                                  capture_output=True, text=True, encoding="utf-8")
        ok, no = run(good), run(bad)
    if "BrowserType.launch" in ok.stderr:
        print("SKIP self-test: chromium is missing (playwright install chromium)")
        return 0
    checks = {
        "sample deck exit 0 and 0 issues": ok.returncode == 0 and "issues 0" in ok.stdout,
        "every slide captured": re.search(r"(\d+) slides", ok.stdout) is not None and int(re.search(r"(\d+) slides", ok.stdout)[1]) > 1,
        "12px text is caught (exit 1)": no.returncode == 1 and "smaller than 16px" in no.stdout,
    }
    for name, good_ in checks.items():
        print("ok  " if good_ else "FAIL", name)
    print(f"self-test {sum(checks.values())}/{len(checks)}")
    return 0 if all(checks.values()) else 1


def main() -> None:
    if "--self-test" in sys.argv:
        raise SystemExit(self_test())
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("deck", type=Path)
    ap.add_argument("--out", type=Path, default=Path("_to_delete/deck-check"))
    ap.add_argument("--wait", type=int, default=2600, help="milliseconds to wait for the animation to finish before capturing")
    a = ap.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    problems = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto(a.deck.resolve().as_uri())
        page.wait_for_timeout(1500)                         # wait for fonts
        names = page.evaluate("[...document.querySelectorAll('.slide')].map(s=>s.dataset.menu||s.id||'')")
        for n, name in enumerate(names):
            page.evaluate(f"show({n})")
            page.wait_for_timeout(a.wait)
            page.screenshot(path=str(a.out / f"p{n + 1:02d}.png"))
            for issue in page.evaluate(PROBE, page.query_selector_all(".slide")[n]):
                print(f"slide {n + 1:02d} {name}: {issue}")
                problems += 1
        browser.close()
    shots = sorted(a.out.glob("p*.png"))
    for s in range(0, len(shots), 9):
        sheet = Image.new("RGB", (480 * 3 + 20, 270 * 3 + 20), "white")
        for j, f in enumerate(shots[s:s + 9]):
            sheet.paste(Image.open(f).resize((480, 270)), ((j % 3) * 490, (j // 3) * 280))
        sheet.save(a.out / f"sheet-{s // 9 + 1}.png")
    print(f"{len(shots)} slides · issues {problems} · images at {a.out}")
    raise SystemExit(1 if problems else 0)


if __name__ == "__main__":
    main()
