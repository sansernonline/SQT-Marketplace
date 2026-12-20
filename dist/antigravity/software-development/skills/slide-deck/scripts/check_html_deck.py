"""check_html_deck.py — opens a deck converted from .pptx in a real browser, captures every slide, then finds where the conversion is off

    python check_html_deck.py deck.html --out _to_delete/deck-check [--pptx deck.pptx]

You get: p01.png … · sheet-1.png … (9 slides per sheet) · the list of issues on stdout · exit 1 when an issue is found
Issues it finds: text overflowing its original PowerPoint box by more than 16px (fonts differ from the machine that made the .pptx) · text overflowing the slide edge · images that do not load
· pieces that could not be converted · JavaScript errors · pressing → from the first slide does not reach the last slide through every step
--pptx with the source file = compare the slide count and the number of On Click steps
Needs playwright (pip install playwright && playwright install chromium) and Pillow

    python check_html_deck.py --self-test   # build a sample deck, it must pass · add an unsupported ("แปลงไม่ได้") box, it must be caught
No playwright / Pillow / chromium → the self-test is skipped and says so
"""
from __future__ import annotations

import argparse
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
  const out = [], box = s.getBoundingClientRect(), k = box.width / s.offsetWidth;
  const W = s.offsetWidth, H = s.offsetHeight;
  const name = el => (el.textContent || el.getAttribute('src') || '').trim().slice(0, 40);
  for (const el of s.querySelectorAll('.s')) {
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue;
    const x = (r.left - box.left) / k, y = (r.top - box.top) / k;
    const tx = el.querySelector(':scope > .tx');
    // decorative images may overflow the edge (intended bleed) · text overflowing the edge = lost characters
    if (tx && tx.textContent.trim() && (x < -2 || y < -2 || x + r.width / k > W + 2 || y + r.height / k > H + 2)) out.push('text overflows the slide edge: ' + name(el));
    // a small overflow (≤ 16px) is drawn past the box by PowerPoint too · more than that = the font on this machine is wider than on the machine that made the .pptx
    if (tx && (tx.scrollHeight - tx.clientHeight) / k > 16 && !tx.style.whiteSpace)
      out.push(`text overflows the box by ${Math.round((tx.scrollHeight - tx.clientHeight) / k)}px: ` + name(el));
    if (el.matches('.unsupported')) out.push(el.textContent.trim());
  }
  for (const img of s.querySelectorAll('img')) if (!(img.complete && img.naturalWidth)) out.push('image does not load');
  return [...new Set(out)];
}"""


def self_test() -> int:
    """A normal deck → exit 0 and 3 slides · a deck with an unsupported box → exit 1"""
    import subprocess
    import tempfile
    from click_steps import sample_deck
    here = Path(__file__).resolve()
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        pptx, good, bad = sample_deck(t / "t.pptx"), t / "good.html", t / "bad.html"
        subprocess.run([sys.executable, "-B", str(here.with_name("pptx_to_html.py")), str(pptx), "-o", str(good)],
                       check=True, capture_output=True)
        html = good.read_text(encoding="utf-8")
        bad.write_text(html.replace("</section>", '<div class="s unsupported">แปลงไม่ได้: ทดสอบ</div></section>', 1), encoding="utf-8")

        def run(deck, *extra):
            return subprocess.run([sys.executable, "-B", str(here), str(deck), "--out", str(t / deck.stem), "--wait", "300", *extra],
                                  capture_output=True, text=True, encoding="utf-8")
        try:
            ok, no = run(good, "--pptx", str(pptx)), run(bad)
        except OSError as e:
            print(f"SKIP self-test: {e}")
            return 0
        if "BrowserType.launch" in ok.stderr:
            print("SKIP self-test: chromium is missing (playwright install chromium)")
            return 0
        checks = {
            "normal deck exit 0": ok.returncode == 0,
            "normal deck: 3 slides · total steps 2 · issues 0": "3 slides · total steps 2 · issues 0" in ok.stdout,
            "all 3 images captured + the sheet": len(list((t / "good").glob("p*.png"))) == 3 and (t / "good" / "sheet-1.png").exists(),
            "deck with an unsupported box exit 1": no.returncode == 1 and "แปลงไม่ได้" in no.stdout,
        }
    for name, good_ in checks.items():
        print("ok  " if good_ else "FAIL", name)
    if not all(checks.values()):
        print(ok.stdout[-400:], ok.stderr[-400:])
    print(f"self-test {sum(checks.values())}/{len(checks)}")
    return 0 if all(checks.values()) else 1


def main() -> None:
    if "--self-test" in sys.argv:
        raise SystemExit(self_test())
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("deck", type=Path)
    ap.add_argument("--out", type=Path, default=Path("_to_delete/deck-check"))
    ap.add_argument("--pptx", type=Path, help="source file, to compare the slide count and steps")
    ap.add_argument("--wait", type=int, default=2600, help="milliseconds to wait for the animation to finish before capturing")
    a = ap.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    problems, errors = 0, []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(a.deck.resolve().as_uri())
        page.wait_for_timeout(1200)
        names = page.evaluate("S.map(s=>s.dataset.menu||'')")
        steps = page.evaluate("S.map(steps)")
        inserted = page.evaluate("S.map(s=>!!s.dataset.inserted)")
        for n, name in enumerate(names):
            page.evaluate(f"show({n},true)")                    # entering backwards = every step of the slide is visible
            page.wait_for_timeout(a.wait)
            page.screenshot(path=str(a.out / f"p{n + 1:02d}.png"))
            for issue in page.evaluate(PROBE, page.query_selector_all(".slide")[n]):
                print(f"slide {n + 1:02d} {name[:30]}: {issue}")
                problems += 1
        page.evaluate("show(0)")
        downs = rights = 0                                      # ↓ opens a step in the slide · → changes slide (the step returns to 0)
        while downs + rights < 2000:
            while downs < 2000 and page.evaluate("st<steps(S[i])"):
                page.keyboard.press("ArrowDown")
                downs += 1
            if page.evaluate("i===S.length-1"):
                break
            page.keyboard.press("ArrowRight")
            rights += 1
            if page.evaluate("st") != 0:
                print(f"slide {rights + 1:02d}: after entering a new slide the player did not reset to step 0")
                problems += 1
        if (rights, downs) != (len(names) - 1, sum(steps)):
            print(f"pressed → {rights} · ↓ {downs} times to reach the end of the deck · expected → {len(names) - 1} · ↓ {sum(steps)}")
            problems += 1
        browser.close()
    if a.pptx:
        from pptx import Presentation
        from pptx_to_html import click_steps
        prs = Presentation(str(a.pptx))
        src = [len(set(click_steps(s).values())) for s in prs.slides]
        own = [n for n, ins in zip(steps, inserted) if not ins]   # slides added with --insert are not counted
        if src != own:
            print(f"differs from the source: slides {len(src)} → {len(own)} · steps per slide {src} → {own}")
            problems += 1
    for e in errors:
        print("JavaScript error:", e)
        problems += 1
    shots = sorted(a.out.glob("p*.png"))
    for s in range(0, len(shots), 9):
        sheet = Image.new("RGB", (480 * 3 + 20, 270 * 3 + 20), "white")
        for j, f in enumerate(shots[s:s + 9]):
            im = Image.open(f)
            im.thumbnail((480, 270))
            sheet.paste(im, ((j % 3) * 490, (j // 3) * 280))
        sheet.save(a.out / f"sheet-{s // 9 + 1}.png")
    print(f"{len(shots)} slides · total steps {sum(steps)} · issues {problems} · images at {a.out}")
    raise SystemExit(1 if problems else 0)


if __name__ == "__main__":
    main()
