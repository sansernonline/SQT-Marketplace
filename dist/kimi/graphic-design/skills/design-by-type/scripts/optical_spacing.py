"""Optical spacing for a wordmark: the extra space per letter pair that evens out the white between letters.

Usage:  python optical_spacing.py <font.ttf> <word> [--size 100] [--tight 0.9] [--depth 0.22]
Prints one line per pair, `<index> <pair> <extra px>`, then the reference area. Add each value after glyph
<index> when you set the word from the font's outlines (fontTools), or use it as manual kerning.

How it measures: row by row inside the x-height band, the gap between the right edge of one glyph and the left
edge of the next, each side capped at --depth x-heights deep so an open side (the r's lower right, the a's upper
left) does not count as endless space. The target is the font's own n-n area times --tight; a wordmark usually
sits a little tighter than text (0.9 is a starting value, not a rule). Latin type only: Thai spacing follows the
font. Needs fontTools and Pillow.
"""
import argparse
import os
import sys

try:
    from fontTools.pens.basePen import BasePen
    from fontTools.ttLib import TTFont
    from PIL import Image, ImageChops, ImageDraw
except ImportError as missing:
    raise SystemExit(f"error: {missing.name} is not installed; run `pip install fonttools pillow`")

STEPS = 16   # curve segments per Bezier when flattening outlines
ROWS = 60    # sample rows inside the x-height band


class _Flatten(BasePen):
    def __init__(self, glyph_set):
        super().__init__(glyph_set)
        self.contours, self.current = [], []

    def _moveTo(self, p):
        self.current = [p]

    def _lineTo(self, p):
        self.current.append(p)

    def _curveToOne(self, a, b, c):
        p0 = self.current[-1]
        for k in range(1, STEPS + 1):
            t = k / STEPS
            u = 1 - t
            self.current.append(tuple(u ** 3 * p0[i] + 3 * u * u * t * a[i] + 3 * u * t * t * b[i] + t ** 3 * c[i]
                                      for i in (0, 1)))

    def _qCurveToOne(self, a, b):
        p0 = self.current[-1]
        for k in range(1, STEPS + 1):
            t = k / STEPS
            u = 1 - t
            self.current.append(tuple(u * u * p0[i] + 2 * u * t * a[i] + t * t * b[i] for i in (0, 1)))

    def _closePath(self):
        self.contours.append(self.current)
        self.current = []

    _endPath = _closePath


def profiles(font, ch, xh, rows):
    """Left and right ink x (font units from the glyph origin) for each row height; None where a row is empty."""
    glyph_set, cmap = font.getGlyphSet(), font.getBestCmap()
    if ord(ch) not in cmap:
        raise SystemExit(f"error: the font has no glyph for {ch!r}; pick another font or drop the letter")
    glyph = glyph_set[cmap[ord(ch)]]
    pen = _Flatten(glyph_set)
    glyph.draw(pen)
    pad = 200
    width, height = int(glyph.width) + 2 * pad, int(xh) + 2
    ink = Image.new("1", (width, height), 0)
    for contour in pen.contours:
        layer = Image.new("1", (width, height), 0)
        ImageDraw.Draw(layer).polygon([(x + pad, xh - y) for x, y in contour], fill=1)
        ink = ImageChops.logical_xor(ink, layer)   # xor keeps counters open
    px = ink.load()
    left, right = [], []
    for r in rows:
        y = min(height - 1, int(xh - r))
        xs = [x for x in range(width) if px[x, y]]
        left.append(xs[0] - pad if xs else None)
        right.append(xs[-1] - pad if xs else None)
    return left, right, glyph.width


def mean_gap(font, a, b, xh, rows, depth):
    """Mean white gap between a and b at zero tracking, in font units."""
    _, right_a, width_a = profiles(font, a, xh, rows)
    left_b, _, _ = profiles(font, b, xh, rows)
    edge_a = max(v for v in right_a if v is not None)
    edge_b = min(v for v in left_b if v is not None)
    total = 0.0
    for ra, lb in zip(right_a, left_b):
        right = max(ra if ra is not None else -1e9, edge_a - depth)
        left = min(lb if lb is not None else 1e9, edge_b + depth)
        total += (width_a - right) + left
    return total / len(rows)


def spacing(font_path, word, size, tight=0.9, depth_k=0.22):
    """Return ({pair index: extra px at `size`}, target gap in font units)."""
    font = TTFont(font_path)
    upem, xh = font["head"].unitsPerEm, font["OS/2"].sxHeight
    rows = [xh * (k + 0.5) / ROWS for k in range(ROWS)]
    depth = depth_k * xh
    target = mean_gap(font, "n", "n", xh, rows, depth) * tight
    extra = {i: (target - mean_gap(font, word[i], word[i + 1], xh, rows, depth)) * size / upem
             for i in range(len(word) - 1)}
    return extra, target


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("font", help="a .ttf or .otf file (a static instance; cut one from a variable font first)")
    ap.add_argument("word", help="the Latin word to space, e.g. aurio (use the dotless i if the dot is replaced)")
    ap.add_argument("--size", type=float, default=100.0, help="type size in px for the printed values (default 100)")
    ap.add_argument("--tight", type=float, default=0.9, help="share of the font's own n-n gap (default 0.9)")
    ap.add_argument("--depth", type=float, default=0.22, help="cap on how deep a gap counts, in x-heights")
    args = ap.parse_args(argv)
    if len(args.word) < 2:
        raise SystemExit("error: give a word of 2 or more letters")
    if not os.path.isfile(args.font):
        raise SystemExit(f"error: no font file at {args.font}; give the path to a .ttf or .otf")
    extra, target = spacing(args.font, args.word, args.size, args.tight, args.depth)
    for i, value in extra.items():
        print(f"{i} {args.word[i]}{args.word[i + 1]} {value:+.2f}")
    print(f"target gap {target:.1f} font units (n-n x {args.tight})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
