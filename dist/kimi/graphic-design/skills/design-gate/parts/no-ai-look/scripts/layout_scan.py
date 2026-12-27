#!/usr/bin/env python3
"""Look at the rendered skeleton of a screen: the formula slop_scan.py cannot see from code.

    python layout_scan.py mockup/App-mockup.html                    findings for the first screen
    python layout_scan.py page.html#orders --click "#nav-orders"    open another screen first
    python layout_scan.py page.html --projects <folder of projects> --sheet out.png
                                                                    also place it beside the mockups of sibling projects
    python layout_scan.py --self-test
Options: --width 1440 --height 900 --json --limit 8 (most sibling projects on the sheet)
--projects reads <folder>/*/mockup/*.html, the newest file of each project, and changes nothing there.
A finding is a question, not an error: keep the row if the content gives a reason, and write the reason.
Exit 0 looked, 1 bad path or page, 2 no Playwright or browser.
"""
import argparse, base64, json, sys, tempfile
from pathlib import Path

HINT = {
    "stat-row": "row of equal boxes, each a label and a number → ask what the user decides from each; put the number where the decision is made, or let the one that matters lead",
    "dashboard-formula": "number boxes on top, chart or table boxes below → the default dashboard; rebuild from the first question the user brings to this screen",
    "equal-cards": "row of 3 or more equal boxes → keep only if the items really weigh the same; else a list, a table, or one leading item",
    "one-box-style": "most of the screen is the same box repeated → separate by space, type or a line, and keep the box for what is picked up, moved or opened",
}
PROBE = r"""() => {
  const W = innerWidth, H = innerHeight, rects = [], shown = e => {
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < H && r.bottom > 0 && r.left < W && r.right > 0 && s.visibility !== 'hidden' && +s.opacity > .05 };
  const clear = c => c === 'transparent' || /, 0\)$/.test(c);
  for (const e of document.body.querySelectorAll('*')) {
    const r = e.getBoundingClientRect();
    if (r.width < 110 || r.height < 48 || r.width > W * .97 || !shown(e) || /^(BUTTON|INPUT|SELECT|TEXTAREA|TR|TD|TH|TABLE|NAV|ASIDE|HEADER|svg|IMG|CANVAS|VIDEO)$/i.test(e.tagName)) continue;
    const s = getComputedStyle(e), up = getComputedStyle(e.parentElement);
    const edged = parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderLeftWidth) > 0 && !clear(s.borderTopColor);
    const filled = !clear(s.backgroundColor) && s.backgroundColor !== up.backgroundColor && parseFloat(s.borderTopLeftRadius) > 0;
    if (!edged && s.boxShadow === 'none' && !filled) continue;
    rects.push([e, r, [s.borderTopLeftRadius, s.backgroundColor, s.boxShadow, s.borderTopWidth].join('|')]);
  }
  const boxes = rects.filter(([e]) => !rects.some(([o]) => o !== e && o.contains(e) && o.getBoundingClientRect().width < W * .6));
  const number = e => { let big = 0, digits = false;
    for (const t of [e, ...e.querySelectorAll('*')]) for (const n of t.childNodes) if (n.nodeType === 3 && n.data.trim()) {
      const z = parseFloat(getComputedStyle(t).fontSize); if (z > big) { big = z; digits = /^\s*[-+฿$€]?\s*\d/.test(n.data) } }
    return digits && big >= 18 && e.innerText.trim().length < 140 };
  const rows = [], used = new Set();
  for (const [e, r] of boxes) { if (used.has(e)) continue;
    const same = boxes.filter(([, q]) => Math.abs(q.top - r.top) < 4 && Math.abs(q.height - r.height) < 4 && Math.abs(q.width - r.width) < 6);
    if (same.length < 3) continue;
    same.forEach(([x]) => used.add(x));
    rows.push({top: Math.round(r.top), count: same.length, numbers: same.filter(([x]) => number(x)).length, bottom: r.bottom,
               text: e.innerText.trim().replace(/\s+/g, ' ').slice(0, 50)}) }
  const big = [...document.querySelectorAll('svg,canvas,table,[role=table],[role=grid]')].filter(shown).map(e => e.getBoundingClientRect()).filter(r => r.width > 240 && r.height > 90);
  const kinds = {}; let boxed = 0;
  for (const [, r, k] of boxes) { const a = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
    boxed += a; const g = kinds[k] = kinds[k] || {n: 0, a: 0}; g.n++; g.a += a }
  const top = Object.values(kinds).sort((a, b) => b.n - a.n)[0] || {n: 0, a: 0};
  return {rows, below: rows.map(q => big.filter(r => r.top >= q.bottom - 4).length), boxes: boxes.length, same: top.n, share: +(top.a / (W * H)).toFixed(2)};
}"""


def findings(p):
    out = []
    for row, below in zip(p["rows"], p["below"]):
        where = f"y={row['top']} · {row['count']} boxes · \"{row['text']}\""
        if row["numbers"] >= 3:
            out.append(("stat-row", where))
            if below:
                out.append(("dashboard-formula", f"{where} · {below} chart or table below"))
        else:
            out.append(("equal-cards", where))
    if p["same"] >= 5 and p["share"] >= .4:
        out.append(("one-box-style", f"{p['same']} of {p['boxes']} boxes share one style and cover {p['share']:.0%} of the screen"))
    return out


def open_page(browser, target, size, click=None):
    name, _, anchor = target.partition("#")
    path = Path(name)
    if not path.is_file():
        raise FileNotFoundError(name)
    page = browser.new_page(viewport=size)
    page.goto(path.resolve().as_uri() + (f"#{anchor}" if anchor else ""), wait_until="domcontentloaded", timeout=20000)
    try:
        page.wait_for_load_state("load", timeout=4000)
    except Exception:
        pass    # a slow web font must not hold the check; the fallback font keeps the same skeleton
    if click:
        page.click(click, timeout=5000)
    page.wait_for_timeout(400)
    return page


def siblings(folder, mine, limit):
    newest = []
    for project in sorted(p for p in Path(folder).iterdir() if p.is_dir()):
        pages = [f for f in project.glob("mockup/*.html") if f.resolve() != mine]
        if pages and project.resolve() not in mine.parents:
            newest.append(max(pages, key=lambda f: f.stat().st_mtime))
    return sorted(newest, key=lambda f: -f.stat().st_mtime)[:limit]


def sheet(browser, shots, out):
    cells = "".join(f'<figure><img src="data:image/png;base64,{base64.b64encode(b).decode()}"><figcaption>{i}</figcaption></figure>'
                    for i, b in enumerate(shots, 1))
    page = browser.new_page(viewport={"width": 1500, "height": 400})
    page.set_content("<style>body{margin:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font:16px sans-serif}"
                     "figure{margin:0}img{width:100%;border:1px solid #999}</style>" + cells)
    page.screenshot(path=str(out), full_page=True)
    page.close()


BOX = '<div style="border:1px solid #ddd;border-radius:8px;padding:16px;{}">{}</div>'
STATS = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">' + BOX.format("", '<p>Orders</p><b style="font-size:28px">128</b>') * 4 + "</div>"
TABLE = '<table style="width:900px;height:300px"><tr><td>row</td></tr></table>'
CASES = {   # page → the rules that must fire, and no others
    "formula": (STATS + TABLE, {"stat-row", "dashboard-formula"}),
    "features": ('<div style="display:flex;gap:16px">' + BOX.format("width:300px;height:160px", "<h3>Fast</h3><p>Loads quickly</p>") * 3 + "</div>", {"equal-cards"}),
    "boxes": (BOX.format("height:120px;margin:8px;width:1200px", "part") * 6, {"one-box-style"}),
    "list": ("<h1>3 orders wait for you</h1>" + TABLE + BOX.format("width:300px", "Next"), set()),
}


def self_test(browser):
    ok = True
    with tempfile.TemporaryDirectory() as d:
        for name, (html, want) in CASES.items():
            f = Path(d) / f"{name}.html"
            f.write_text("<!doctype html><meta charset=utf-8><body>" + html, encoding="utf-8")
            page = open_page(browser, str(f), {"width": 1440, "height": 900})
            got = {rule for rule, _ in findings(page.evaluate(PROBE))}
            page.close()
            if got != want:
                ok = False
                print(f"{name}: wanted {sorted(want)}, got {sorted(got)}")
    print("self-test PASS" if ok else "self-test FAIL")
    return 0 if ok else 1


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("page", nargs="?"); ap.add_argument("--click"); ap.add_argument("--json", action="store_true")
    ap.add_argument("--width", type=int, default=1440); ap.add_argument("--height", type=int, default=900)
    ap.add_argument("--projects"); ap.add_argument("--sheet"); ap.add_argument("--limit", type=int, default=8)
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if not a.page and not a.self_test:
        ap.error("give an HTML file")
    if bool(a.projects) != bool(a.sheet):
        ap.error("--projects and --sheet go together")
    if a.projects and not Path(a.projects).is_dir():
        print(f"ERROR folder not found: {a.projects}"); return 1
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("ERROR no Playwright. Run: pip install playwright, then: python -m playwright install chromium"); return 2
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch()
        except Exception as e:
            print(f"ERROR no browser: {str(e).splitlines()[0]}. Run: python -m playwright install chromium"); return 2
        if a.self_test:
            return self_test(browser)
        size = {"width": a.width, "height": a.height}
        try:
            page = open_page(browser, a.page, size, a.click)
        except Exception as e:
            print(f"ERROR cannot open {a.page}: {str(e).splitlines()[0]}"); return 1
        found = findings(page.evaluate(PROBE))
        if a.json:
            print(json.dumps([{"rule": r, "where": w, "hint": HINT[r]} for r, w in found], ensure_ascii=False, indent=2))
        else:
            for rule, where in found:
                print(f"{rule} · {where}\n    {HINT[rule]}")
            print(f"{len(found)} findings on the first {a.width}x{a.height} screen · 0 is not a pass, the eye gate still decides")
        if a.sheet:
            shots, names = [page.screenshot()], [a.page]
            for f in siblings(a.projects, Path(a.page.partition("#")[0]).resolve(), a.limit):
                try:
                    other = open_page(browser, str(f), size)
                    shots.append(other.screenshot()); names.append(str(f)); other.close()
                except Exception as e:
                    print(f"skipped {f}: {str(e).splitlines()[0]}")
            sheet(browser, shots, a.sheet)
            print(f"sheet {a.sheet} · " + " · ".join(f"{i} {n}" for i, n in enumerate(names, 1)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
