"""Recolor SVG icons made by a designer (for example Fluent color style) to the brand's hue while keeping the original light and shadow.

  python recolor_icon.py <files.svg ...> --hue 35 --out <folder> [--squeeze 0.5]
  python recolor_icon.py --hex "#C2461A" ...      (use the hue of this color instead of --hue)
  python recolor_icon.py --self-test

Method: convert every color in the file to OKLCH, keep lightness (L) and chroma (C), and rotate only the hue (h)
so the icon's average hue matches the brand hue · greys (low C) are not touched · --squeeze pulls the sub-hues together
(0 = keep all the original hue differences · 1 = every point gets one hue) · use only with files whose license allows modification
"""
import argparse
import math
import re
import sys
import tempfile
from pathlib import Path

HEX = re.compile(r"#[0-9a-fA-F]{6}\b")
# color formats the script does not convert: hex of 3 · 4 · 8 digits · rgb() hsl() · color names
OTHER = re.compile(r'#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{3,4}\b|\b(?:rgb|hsl)a?\(|(?:fill|stroke|stop-color)[=:]\s*"?(?!none|url|#|currentColor)[a-zA-Z]+')
GREY = 0.04  # chroma below this counts as grey


def to_oklch(hex_):
    r, g, b = ((c / 12.92) if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
               for c in (int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)))
    l = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    m = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    s = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360


def to_hex(L, C, h):
    a, b = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
    l, m, s = ((L + 0.3963377774 * a + 0.2158037573 * b) ** 3, (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
               (L - 0.0894841775 * a - 1.2914855480 * b) ** 3)
    rgb = (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
           -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
           -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    out = []
    for c in rgb:
        c = min(1, max(0, c))
        out.append(round((12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055) * 255))
    return "#" + "".join(f"{v:02x}" for v in out)


def mean_hue(colors):
    """Circular mean hue weighted by chroma · None if there is no vivid color"""
    vivid = [to_oklch(c) for c in colors if to_oklch(c)[1] > GREY]
    if not vivid:
        return None
    x = sum(c * math.cos(math.radians(h)) for _, c, h in vivid)
    y = sum(c * math.sin(math.radians(h)) for _, c, h in vivid)
    return math.degrees(math.atan2(y, x)) % 360


def recolor(svg, hue, squeeze=0.5):
    center = mean_hue(set(HEX.findall(svg)))
    if center is None:
        return svg

    def swap(m):
        L, C, h = to_oklch(m[0])
        if C <= GREY:
            return m[0]
        dh = ((h - center + 180) % 360) - 180
        return to_hex(L, C, hue + dh * (1 - squeeze))
    return HEX.sub(swap, svg)


def self_test():
    ok = []
    svg = '<svg><stop stop-color="#ff921f"/><stop stop-color="#eb4824"/><path fill="#808080"/></svg>'
    out = recolor(svg, 250)
    hues = [to_oklch(c)[2] for c in HEX.findall(out)[:2]]
    ok.append(("new hue is near 250", all(abs(((h - 250 + 180) % 360) - 180) < 20 for h in hues)))
    ok.append(("grey is not touched", "#808080" in out))
    L0 = [round(to_oklch(c)[0], 2) for c in HEX.findall(svg)[:2]]
    L1 = [round(to_oklch(c)[0], 2) for c in HEX.findall(out)[:2]]
    ok.append(("lightness unchanged (drift at most 0.05)", all(abs(a - b) <= 0.05 for a, b in zip(L0, L1))))
    ok.append(("file with no vivid color is returned unchanged", recolor('<svg fill="#777777"/>', 30) == '<svg fill="#777777"/>'))
    ok.append(("round trip returns the original color", to_hex(*to_oklch("#3a7bd5")) == "#3a7bd5"))
    for name, passed in ok:
        print(f"  {'ผ่าน' if passed else 'fail'} {name}")
    n = sum(p for _, p in ok)
    print(f"\nself-test {n}/{len(ok)} ผ่าน")
    return n == len(ok)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("files", nargs="*", type=Path)
    ap.add_argument("--hue", type=float)
    ap.add_argument("--hex")
    ap.add_argument("--squeeze", type=float, default=0.5)
    ap.add_argument("--out", type=Path, default=Path("recolored"))
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(0 if self_test() else 1)
    if a.hex:
        if not HEX.fullmatch(a.hex):
            ap.error("--hex must be a 6-digit hex color such as #C2461A")
        a.hue = to_oklch(a.hex)[2]
    if a.hue is None or not a.files or not math.isfinite(a.hue):
        ap.error("need SVG files and --hue (a number) or --hex")
    missing = [str(f) for f in a.files if not f.is_file()]
    if missing:
        ap.error(f"files not found: {', '.join(missing)}")
    if not 0 <= a.squeeze <= 1:
        ap.error("--squeeze must be between 0 and 1")
    a.out.mkdir(parents=True, exist_ok=True)
    for f in a.files:
        svg = f.read_text(encoding="utf-8")
        if OTHER.search(svg):
            print(f"warning {f.name}: has colors in formats other than #rrggbb, those parts are not changed")
        if mean_hue(set(HEX.findall(svg))) is None:
            print(f"warning {f.name}: no vivid color to change")
        (a.out / f.name).write_text(recolor(svg, a.hue, a.squeeze), encoding="utf-8")
    print(f"recolored {len(a.files)} files to hue {a.hue:.0f} into {a.out} · always open the images yourself, then run icon_check.py")


if __name__ == "__main__":
    main()
