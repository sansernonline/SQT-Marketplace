"""Checks the geometry of an HTML figure: lines must be vertical or horizontal and turn only with rounded corners (no diagonal lines, no free curves),
labels and sequence numbers must not overlap, lines must not cross text or icons, and a wire label must not touch another line,
cover a bend or an arrowhead, or sit on a box border (owner 2026-12-06: "ข้อความมันดูทับกันตรงเส้นเชื่อม", which the older checks passed).
Limit: a label is not tied to its own wire, so one that drifts off its line and touches only one stretch of another wire still passes; look at the render.

    python check-figure-geometry.py <.html file or folder>     (exit 0 = pass)
    python check-figure-geometry.py --self-test                    (checks the checker itself · skipped without playwright/chromium)

Needs playwright (pip install playwright && playwright install chromium)"""
import asyncio, sys
from pathlib import Path
try:
    from playwright.async_api import async_playwright
except ImportError:                      # --self-test below skips instead of crashing
    if sys.argv[1:] != ["--self-test"]:
        raise
    async_playwright = None

JS = r"""() => {
  const R = e => { const r = e.getBoundingClientRect(); return {x0:r.left, y0:r.top, x1:r.right, y1:r.bottom}; };
  const hit = (a, b, m) => a.x0 + m < b.x1 && b.x0 + m < a.x1 && a.y0 + m < b.y1 && b.y0 + m < a.y1;
  const name = e => (e.className && e.className.baseVal === undefined ? e.className : "") + " '" + (e.textContent || "").trim().slice(0, 30) + "'";
  const out = [];
  const st = document.getElementById("stage").getBoundingClientRect();
  const segs = [];
  document.querySelectorAll("svg.wires path.wire").forEach((p, i) => {
    const cmds = [...p.getAttribute("d").matchAll(/([MLAQ])([^MLAQ]*)/g)].map(m => [m[1], m[2].trim().split(/[\s,]+/).map(Number)]);
    if (/[^MLAQ\d.\s,-]/.test(p.getAttribute("d"))) out.push(`wire ${i}: curve command other than a quarter-circle elbow`);
    const pts = cmds.map(([c, v]) => [c, [v[v.length-2] + st.left, v[v.length-1] + st.top], v[0]]);
    for (let k = 1; k < pts.length; k++) {
      const [a, b] = [pts[k-1][1], pts[k][1]];
      if (pts[k][0] === "Q") { const v = cmds[k][1], c = [v[0] + st.left, v[1] + st.top];
        const ok = (Math.abs(c[0]-a[0]) < .5 || Math.abs(c[1]-a[1]) < .5) && (Math.abs(c[0]-b[0]) < .5 || Math.abs(c[1]-b[1]) < .5);
        if (!ok) out.push(`wire ${i}: curve is not a corner elbow at ${a}`);
        continue; }
      if (pts[k][0] === "A") { const r = pts[k][2];
        if (Math.abs(Math.abs(a[0]-b[0]) - r) > 0.5 || Math.abs(Math.abs(a[1]-b[1]) - r) > 0.5) out.push(`wire ${i}: elbow is not a quarter circle at ${a}`);
        continue; }
      if (Math.abs(a[0]-b[0]) > 0.5 && Math.abs(a[1]-b[1]) > 0.5) out.push(`wire ${i}: diagonal segment ${a} -> ${b}`);
      segs.push({i, x0:Math.min(a[0],b[0]), y0:Math.min(a[1],b[1]), x1:Math.max(a[0],b[0]), y1:Math.max(a[1],b[1]), ends:[a, b]});
    }
  });
  const tags = [...document.querySelectorAll(".wire-label .pill, .wire-step .step")];
  const content = [...document.querySelectorAll(".stage .name,.stage .desc,.stage .tile,.stage .ic,.stage h2,.stage li,.stage .note,.stage .box-label,.stage .box-note,.stage .kicker,.stage .tagline,.stage .gain,.stage .callout h3,.stage .callout p,.stage .logo-slot")];
  for (let a = 0; a < tags.length; a++) {
    for (let b = a + 1; b < tags.length; b++) if (hit(R(tags[a]), R(tags[b]), 1)) out.push(`overlap: ${name(tags[a])} x ${name(tags[b])}`);
    for (const c of content) if (hit(R(tags[a]), R(c), 1)) out.push(`overlap: ${name(tags[a])} x ${name(c)}`);
  }
  for (const s of segs) for (const c of content) {
    const r = R(c); if (hit({x0:s.x0-1, y0:s.y0-1, x1:s.x1+1, y1:s.y1+1}, r, 2)) out.push(`wire ${s.i} runs through ${name(c)}`);
  }
  // wire labels: beside one line, or centred on one straight stretch of its own line · never on a second line, a bend, an arrowhead or a box border
  const len = s => Math.max(s.x1 - s.x0, s.y1 - s.y0), flat = s => s.y1 - s.y0 < 0.5;
  const sameLine = (a, b) => flat(a) === flat(b) && (flat(a) ? Math.abs(a.y0 - b.y0) : Math.abs(a.x0 - b.x0)) < 12;   // a jog under 12px reads as one line
  const longSegs = segs.filter(s => len(s) >= 4), points = [];   // points = line ends and real bends (two long stretches that turn)
  for (const i of new Set(segs.map(s => s.i))) {
    const mine = longSegs.filter(s => s.i === i); if (!mine.length) continue;
    points.push(mine[0].ends[0], mine.at(-1).ends[1]);
    for (let k = 1; k < mine.length; k++) if (!sameLine(mine[k-1], mine[k])) points.push(mine[k-1].ends[1]);
  }
  const labels = [...document.querySelectorAll(".wire-label")].map(l => l.querySelector(".pill") || l);
  const boxes = [...document.querySelectorAll(".stage .box,.stage .group,.stage .layer,.stage .card,.stage .system,.stage .ext,.stage .actor")];
  const boxName = e => (e.className || "") + " '" + ((e.querySelector(".box-label,.glabel,.lname,.name") || e).textContent || "").trim().slice(0, 30) + "'";
  for (const t of labels) {
    const r = R(t), n = name(t);
    for (const bx of boxes) {
      const q = R(bx), inside = r.x0 >= q.x0 + 8 && r.x1 <= q.x1 - 8 && r.y0 >= q.y0 + 8 && r.y1 <= q.y1 - 8;   // 8px clear of every border
      if (!inside && hit({x0:r.x0-8, y0:r.y0-8, x1:r.x1+8, y1:r.y1+8}, q, 0)) out.push(`label ${n} sits on the border of ${boxName(bx)}: move it into the gap beside its line`);
    }
    const near = {x0:r.x0-3, y0:r.y0-3, x1:r.x1+3, y1:r.y1+3};
    const touching = longSegs.filter(s => hit(near, {x0:s.x0-1, y0:s.y0-1, x1:s.x1+1, y1:s.y1+1}, 0));
    const stretches = touching.filter((s, k) => !touching.slice(0, k).some(o => o.i === s.i && sameLine(o, s)));   // a small jog in one line is still one stretch
    if (stretches.length > 1) out.push(`label ${n} touches ${stretches.length} line stretches: put it beside one line, clear of the others`);
    else if (stretches.length === 1 && points.some(([x, y]) => x > r.x0-2 && x < r.x1+2 && y > r.y0-2 && y < r.y1+2))
      out.push(`label ${n} covers a bend or an arrowhead of its line: move it along the line (lp) or beside it (side)`);
  }
  return {wires: document.querySelectorAll("svg.wires path.wire").length, problems: out};
}"""

async def main(folder):
    p = Path(folder)
    files = [p] if p.is_file() else sorted(p.glob("*.html"))
    bad = 0
    async with async_playwright() as p:
        br = await p.chromium.launch(); pg = await br.new_page()
        for f in files:
            await pg.goto(f.resolve().as_uri()); await pg.wait_for_timeout(400)
            r = await pg.evaluate(JS)
            print(("OK  " if not r["problems"] else "BAD ") + f"{f.name}: {r['wires']} wires")
            for m in r["problems"]: print("    " + m)
            bad += bool(r["problems"])
        await br.close()
    sys.exit(1 if bad else 0)

PAGE = """<html><body style="margin:0"><div id="stage" class="stage" style="position:relative;width:400px;height:240px">
<div class="name" style="position:absolute;left:150px;top:90px;width:80px;height:20px">Box</div>
<svg class="wires" width="400" height="240" style="position:absolute;left:0;top:0"><path class="wire" d="%s" fill="none" stroke="#000"/></svg>
</div></body></html>"""


LABEL_PAGE = """<html><body style="margin:0"><div id="stage" class="stage" style="position:relative;width:400px;height:240px">
<div class="box" style="position:absolute;left:200px;top:40px;width:150px;height:160px"></div>
<svg class="wires" width="400" height="240" style="position:absolute;left:0;top:0">%s</svg>
<div class="wire-label" style="position:absolute;left:%dpx;top:%dpx"><span class="pill" style="display:inline-block;width:60px;height:20px">IF-1</span></div>
</div></body></html>"""
H = '<path class="wire" d="M 10 120 L 200 120" fill="none" stroke="#000"/>'
V = '<path class="wire" d="M 100 20 L 100 220" fill="none" stroke="#000"/>'


def self_test():
    """Tiny pages: a clean elbow wire passes; a diagonal wire and a wire through a label fail;
    a label beside its line or centred on its own straight stretch passes; a label on a box border, on two lines or on an arrowhead fails."""
    import tempfile
    if async_playwright is None:
        print("self-test skipped: playwright missing (pip install playwright && playwright install chromium)")
        return
    cases = (("clean", "M 10 20 L 100 20 A 10 10 0 0 1 110 30 L 110 200", 0),
             ("diagonal", "M 10 10 L 100 100", 1),
             ("through-text", "M 10 100 L 390 100", 1))
    pages = [(n, PAGE % d, want) for n, d, want in cases] + [
        ("label-beside", LABEL_PAGE % (H, 70, 92), 0),
        ("label-on-own-line", LABEL_PAGE % (H, 70, 110), 0),
        ("label-on-box-border", LABEL_PAGE % (H, 170, 60), 1),
        ("label-6px-from-border", LABEL_PAGE % (H, 134, 92), 1),
        ("label-10px-from-border", LABEL_PAGE % (H, 130, 92), 0),
        ("label-on-two-lines", LABEL_PAGE % (H + V, 70, 110), 1),
        ("label-on-arrowhead", LABEL_PAGE % (H.replace("L 200 120", "L 180 120"), 140, 110), 1)]
    with tempfile.TemporaryDirectory() as tmp:
        for name, html, want in pages:
            (Path(tmp) / f"{name}.html").write_text(html, encoding="utf-8")
            try:
                asyncio.run(main(str(Path(tmp) / f"{name}.html")))
            except SystemExit as done:
                assert done.code == want, f"{name}: exit {done.code}, wanted {want}"
    print("self-test ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        self_test()
    else:
        asyncio.run(main(sys.argv[1]))
