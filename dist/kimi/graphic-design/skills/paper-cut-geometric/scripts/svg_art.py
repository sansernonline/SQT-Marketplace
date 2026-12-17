#!/usr/bin/env python3
"""Draw a layered paper-cut or a geometric grid illustration as SVG, and render SVG to PNG.

Commands
  papercut   layered hills with a drop shadow between sheets and a light paper texture
  geometric  a grid of cells, each holding one shape (quarter circle, half circle, circle, triangle)
  render     SVG -> PNG with Playwright (Chromium), so you can look at the real picture

Run `python svg_art.py <command> --help` for the options. Output is a few short lines for a model
reader; the last line is OK or ERROR. Exit 0 = written · 1 = bad input · 2 = render tool missing.
"""
import argparse
import colorsys
import math
import random
import sys
from pathlib import Path

# Palettes list colours front -> back for papercut (darkest sheet first) and a plain set for geometric.
# They are starting points chosen by eye on 2026-12-15, not taken from a published source.
PALETTES = {
    "dusk": {"front": "#3A1F3D", "back": "#F6C6A8", "sky": "#FCE9DA", "sun": "#F08A5D"},
    "forest": {"front": "#1F3B2D", "back": "#CFE3C8", "sky": "#EEF5E9", "sun": "#F2C14E"},
    "ocean": {"front": "#0B2545", "back": "#A9D6E5", "sky": "#E6F4F8", "sun": "#FFD166"},
    "sakura": {"front": "#5A2A3C", "back": "#F7D6DF", "sky": "#FFF1F4", "sun": "#E86A92"},
    "bauhaus": {"colors": ["#1D3557", "#E63946", "#F1C453", "#F1FAEE", "#457B9D"]},
    "earth": {"colors": ["#3D405B", "#E07A5F", "#F2CC8F", "#F4F1DE", "#81B29A"]},
    "mono-blue": {"colors": ["#0B2545", "#13315C", "#5D7FA3", "#EEF4ED", "#8DA9C4"]},
}


def fail(msg):
    print(f"ERROR: {msg}")
    sys.exit(1)


def hex_to_rgb(h):
    h = h.lstrip("#")
    if len(h) != 6:
        fail(f"colour '#{h}' is not #RRGGBB, for example #2B2D42")
    try:
        return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    except ValueError:
        fail(f"colour '#{h}' is not hex, for example #2B2D42")


def rgb_to_hex(rgb):
    return "#" + "".join(f"{round(max(0, min(1, c)) * 255):02X}" for c in rgb)


def mix(a, b, t):
    """Blend in RGB. Blending hue instead swung peach -> navy through magenta in the 2026-12-15 test run."""
    ra, rb = hex_to_rgb(a), hex_to_rgb(b)
    return rgb_to_hex(tuple(x + (y - x) * t for x, y in zip(ra, rb)))


def darken(h, amount):
    hh, ll, ss = colorsys.rgb_to_hls(*hex_to_rgb(h))
    return rgb_to_hex(colorsys.hls_to_rgb(hh, max(0, ll - amount), ss))


def smooth_path(points):
    """Catmull-Rom through the points, written as cubic Bezier curves: one smooth edge, no corners."""
    d = [f"M{points[0][0]:.1f},{points[0][1]:.1f}"]
    for i in range(len(points) - 1):
        p0 = points[i - 1] if i > 0 else points[i]
        p1, p2 = points[i], points[i + 1]
        p3 = points[i + 2] if i + 2 < len(points) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f"C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}")
    return " ".join(d)


def tree_path(x, base, h):
    """A rounded paper-cut tree: a soft teardrop crown on a short trunk, all curves."""
    w = h * 0.42
    top = base - h
    return (f"M{x - w * 0.08:.1f},{base:.1f} L{x - w * 0.08:.1f},{base - h * 0.22:.1f} "
            f"C{x - w:.1f},{base - h * 0.2:.1f} {x - w * 0.6:.1f},{top + h * 0.25:.1f} {x:.1f},{top:.1f} "
            f"C{x + w * 0.6:.1f},{top + h * 0.25:.1f} {x + w:.1f},{base - h * 0.2:.1f} {x + w * 0.08:.1f},{base - h * 0.22:.1f} "
            f"L{x + w * 0.08:.1f},{base:.1f} Z")


def paper_defs(shadow_dy, shadow_blur, shadow_color, shadow_opacity, texture):
    defs = [
        '<filter id="sheet" x="-5%" y="-20%" width="110%" height="140%">'
        f'<feDropShadow dx="0" dy="{shadow_dy}" stdDeviation="{shadow_blur}" '
        f'flood-color="{shadow_color}" flood-opacity="{shadow_opacity}"/></filter>'
    ]
    if texture:
        # fractalNoise at a high base frequency reads as paper fibre; the rect using it sits at low opacity.
        defs.append(
            '<filter id="grain" x="0" y="0" width="100%" height="100%">'
            '<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>'
            '<feColorMatrix in="n" type="saturate" values="0"/></filter>'
        )
    return defs


def cmd_papercut(a):
    pal = PALETTES.get(a.palette)
    if pal is None or "front" not in pal:
        names = ", ".join(k for k, v in PALETTES.items() if "front" in v)
        fail(f"palette '{a.palette}' is not a papercut palette. Choose one of: {names}")
    front, back = a.front or pal["front"], a.back or pal["back"]
    sky, sun = a.sky or pal["sky"], a.sun or pal["sun"]
    if not 3 <= a.layers <= 9:
        fail(f"--layers {a.layers}: use 3 to 9 (fewer looks flat, more turns to stripes at small sizes)")
    rnd = random.Random(a.seed)
    W, H, n = a.width, a.height, a.layers
    body = [f'<rect width="{W}" height="{H}" fill="url(#sky)"/>']
    body.append(f'<circle cx="{W * 0.68:.0f}" cy="{H * 0.30:.0f}" r="{min(W, H) * 0.11:.0f}" fill="{sun}" filter="url(#sheet)"/>')
    colours = []
    for i in range(n):  # i = 0 is the back sheet
        t = i / (n - 1)
        colour = mix(back, front, t)
        colours.append(colour)
        base = H * (0.42 + 0.42 * t)  # back ridge near 42 % of the height, front near 84 %
        amp = H * (0.05 + 0.05 * (1 - t))  # far hills taller, so the eye reads distance
        k = rnd.randint(4, 6)
        pts = [(-W * 0.05 + (W * 1.1) * j / k, base + rnd.uniform(-amp, amp)) for j in range(k + 1)]
        d = smooth_path(pts) + f" L{W * 1.05:.1f},{H + 10} L{-W * 0.05:.1f},{H + 10} Z"
        shapes = [f'<path d="{d}"/>']
        if a.trees and i in (n // 2, n - 2):
            for _ in range(a.trees):
                x = rnd.uniform(W * 0.08, W * 0.92)
                j = min(int((x + W * 0.05) / (W * 1.1) * k), k - 1)
                y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * (((x + W * 0.05) / (W * 1.1) * k) - j)
                shapes.append(f'<path d="{tree_path(x, y + H * 0.03, H * rnd.uniform(0.07, 0.11))}"/>')
        body.append(f'<g id="layer-{i + 1}" fill="{colour}" filter="url(#sheet)">{"".join(shapes)}</g>')
    defs = paper_defs(a.shadow_dy, a.shadow_blur, darken(front, 0.1), a.shadow_opacity, not a.no_texture)
    defs.append(f'<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky}"/>'
                f'<stop offset="1" stop-color="{mix(sky, back, 0.5)}"/></linearGradient>')
    if not a.no_texture:
        body.append(f'<rect width="{W}" height="{H}" filter="url(#grain)" opacity="{a.texture_opacity}" style="mix-blend-mode:multiply"/>')
    write_svg(a.out, W, H, defs, body)
    print(f"wrote {a.out} · {W}x{H} · {n} layers · back -> front {' '.join(colours)}")
    print(f"shadow feDropShadow dy={a.shadow_dy} blur={a.shadow_blur} opacity={a.shadow_opacity} · "
          f"texture {'off' if a.no_texture else a.texture_opacity} · trees {a.trees} · seed {a.seed}")
    print(f"next: python svg_art.py render {a.out} --out <file.png>, then open the PNG and look")
    print("OK")


def cell_shape(kind, x, y, s, rot, colour):
    cx, cy = x + s / 2, y + s / 2
    tr = f' transform="rotate({rot} {cx:.1f} {cy:.1f})"' if rot else ""
    if kind == "quarter":
        d = f"M{x:.1f},{y:.1f} L{x + s:.1f},{y:.1f} A{s:.1f},{s:.1f} 0 0 1 {x:.1f},{y + s:.1f} Z"
    elif kind == "half":
        d = f"M{x:.1f},{y + s:.1f} A{s / 2:.1f},{s / 2:.1f} 0 0 1 {x + s:.1f},{y + s:.1f} Z"
    elif kind == "circle":
        return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{s * 0.38:.1f}" fill="{colour}"/>'
    elif kind == "triangle":
        d = f"M{x:.1f},{y:.1f} L{x + s:.1f},{y + s:.1f} L{x:.1f},{y + s:.1f} Z"
    else:
        return ""
    return f'<path d="{d}" fill="{colour}"{tr}/>'


def cmd_geometric(a):
    pal = PALETTES.get(a.palette)
    if a.colors:
        cols = [c if c.startswith("#") else "#" + c for c in a.colors.split(",")]
        for c in cols:
            hex_to_rgb(c)
    elif pal and "colors" in pal:
        cols = pal["colors"]
    else:
        names = ", ".join(k for k, v in PALETTES.items() if "colors" in v)
        fail(f"palette '{a.palette}' is not a geometric palette. Choose one of: {names}, or pass --colors")
    if len(cols) < 3:
        fail("geometric needs at least 3 colours (one shape colour must differ from its cell)")
    rnd = random.Random(a.seed)
    s = a.cell
    margin = s // 2 if a.margin is None else a.margin  # half a cell of margin keeps the grid off the edge
    my = margin if a.margin_y is None else a.margin_y  # top and bottom may differ to hit an exact size (16:9)
    W, H = a.cols * s + 2 * margin, a.rows * s + 2 * my
    paper = cols[3] if len(cols) > 3 else cols[-1]
    body = [f'<rect width="{W}" height="{H}" fill="{paper}"/>']
    kinds = ["quarter"] * 4 + ["half"] * 3 + ["circle"] * 2 + ["triangle"] * 1  # curves 9 of 10: softer rhythm
    grid = {}
    used = {}
    shapes = []
    for r in range(a.rows):
        for c in range(a.cols):
            avoid = {grid.get((r - 1, c)), grid.get((r, c - 1))}  # no two neighbours share a cell colour
            if r in (0, a.rows - 1) or c in (0, a.cols - 1):
                avoid.add(paper)  # an edge cell in the paper colour melts into the margin and breaks the frame
            bg = rnd.choice([x for x in cols if x not in avoid] or cols)
            grid[(r, c)] = bg
            fg = rnd.choice([x for x in cols if x != bg])
            kind = rnd.choice(kinds)
            x, y = margin + c * s, my + r * s
            # 0.5 px overlap hides the hairline seam anti-aliasing leaves between touching cells
            body.append(f'<rect x="{x - 0.5}" y="{y - 0.5}" width="{s + 1}" height="{s + 1}" fill="{bg}"/>')
            shapes.append(cell_shape(kind, x, y, s, rnd.choice([0, 90, 180, 270]), fg))
            used[kind] = used.get(kind, 0) + 1
    write_svg(a.out, W, H, [], body + shapes)  # all cells first, then shapes, so no cell overlaps a shape
    mix = " ".join(f"{k} {v}" for k, v in sorted(used.items()))
    print(f"wrote {a.out} · {W}x{H} · grid {a.cols}x{a.rows} · cell {s} · margin {margin} sides, {my} top and bottom")
    print(f"colours {' '.join(cols)} · shapes {mix} · seed {a.seed}")
    print(f"next: python svg_art.py render {a.out} --out <file.png>, then open the PNG and look")
    print("OK")


def write_svg(out, W, H, defs, body):
    out = Path(out)
    out.parent.mkdir(parents=True, exist_ok=True)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
           f'<defs>{"".join(defs)}</defs>{"".join(body)}</svg>\n')
    out.write_text(svg, encoding="utf-8")


def cmd_render(a):
    src = Path(a.svg).resolve()
    if not src.exists():
        fail(f"{a.svg} not found")
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("ERROR: Playwright for Python is missing. Open the SVG in a browser and take a screenshot instead,")
        print("or install from the official source: inside a throwaway container run it yourself; on the user's machine list the command under the to-do for the user (pip install playwright, then playwright install chromium).")
        sys.exit(2)
    import re
    head = src.read_text(encoding="utf-8")[:400]
    m = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', head)
    if not m:
        fail("the SVG has no viewBox='0 0 W H'; add one so the PNG has the right size")
    w, h = float(m.group(1)), float(m.group(2))
    scale = a.width / w
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch()
        except Exception as e:  # browser binary not downloaded
            print(f"ERROR: Chromium for Playwright did not start ({str(e).splitlines()[0]})")
            print("Chromium missing: run `playwright install chromium` inside a throwaway container, or list it for the user on their machine")
            sys.exit(2)
        # Open the SVG itself at its viewBox size and scale the pixels, so filters render at the right size.
        page = browser.new_page(viewport={"width": math.ceil(w), "height": math.ceil(h)}, device_scale_factor=scale)
        page.goto(src.as_uri())
        page.screenshot(path=str(out))
        browser.close()
    print(f"wrote {out} · {a.width}x{math.ceil(h * scale)} px from {a.svg}")
    print("next: open the PNG with Read and check depth, shadow and edges at this size and at 400 px wide")
    print("OK")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("papercut", help="layered paper-cut landscape")
    p.add_argument("--out", required=True, help="SVG path to write")
    p.add_argument("--layers", type=int, default=6, help="sheets of paper, 3-9 (default 6)")
    p.add_argument("--palette", default="dusk", help="dusk · forest · ocean · sakura")
    p.add_argument("--front", help="colour of the front sheet, overrides the palette (#RRGGBB)")
    p.add_argument("--back", help="colour of the back sheet (#RRGGBB)")
    p.add_argument("--sky", help="sky colour (#RRGGBB)")
    p.add_argument("--sun", help="sun or moon colour (#RRGGBB)")
    p.add_argument("--width", type=int, default=1600)
    p.add_argument("--height", type=int, default=1000)
    p.add_argument("--shadow-dy", type=float, default=6, help="shadow drop in px at 1600 wide (default 6)")
    p.add_argument("--shadow-blur", type=float, default=8, help="feDropShadow stdDeviation (default 8)")
    p.add_argument("--shadow-opacity", type=float, default=0.32, help="0-1 (default 0.32)")
    p.add_argument("--texture-opacity", type=float, default=0.10, help="paper grain strength, 0.05-0.15 reads as paper")
    p.add_argument("--no-texture", action="store_true", help="flat sheets, no grain")
    p.add_argument("--trees", type=int, default=0, help="trees on 2 middle sheets (default 0)")
    p.add_argument("--seed", type=int, default=1, help="same seed = same hills")
    p.set_defaults(fn=cmd_papercut)

    g = sub.add_parser("geometric", help="grid of geometric cells")
    g.add_argument("--out", required=True, help="SVG path to write")
    g.add_argument("--cols", type=int, default=8)
    g.add_argument("--rows", type=int, default=5)
    g.add_argument("--cell", type=int, default=160, help="cell size in px (default 160)")
    g.add_argument("--margin", type=int, help="outer margin in px (default half a cell)")
    g.add_argument("--margin-y", type=int, help="top and bottom margin in px (default same as --margin)")
    g.add_argument("--palette", default="bauhaus", help="bauhaus · earth · mono-blue")
    g.add_argument("--colors", help="comma list of #RRGGBB, 3-6 colours, overrides the palette")
    g.add_argument("--seed", type=int, default=1)
    g.set_defaults(fn=cmd_geometric)

    r = sub.add_parser("render", help="SVG -> PNG with Playwright")
    r.add_argument("svg")
    r.add_argument("--out", required=True, help="PNG path, keep it under _to_delete/")
    r.add_argument("--width", type=int, default=1200, help="PNG width in px (default 1200)")
    r.set_defaults(fn=cmd_render)

    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
