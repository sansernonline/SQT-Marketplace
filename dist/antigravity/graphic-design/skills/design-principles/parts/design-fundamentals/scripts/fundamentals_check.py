#!/usr/bin/env python3
"""Measure the basics of a rendered design so they are not judged by eye.

Writes gray.png and blur.png next to each other in --out, prints colour shares,
checks that type sizes come from one ratio, and checks contrast pairs (WCAG 2.x).

Usage:
  python fundamentals_check.py design.png --out check/ [--sizes 32,43,57] [--pair "#FFFFFF:#1D4ED8" ...]
  python fundamentals_check.py --self-test
Needs Pillow (pip install pillow).
"""
import argparse
import json
import os
import sys
import tempfile

try:
    from PIL import Image, ImageFilter
except ImportError:  # pragma: no cover
    sys.exit("Pillow is missing: pip install pillow")


def hex_to_rgb(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        raise ValueError(f"not a hex colour: #{h}")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def rel_luminance(rgb):
    def ch(c):
        c = c / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    la, lb = sorted((rel_luminance(a), rel_luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def colour_shares(img, k=6, step=24):
    """Top k colour groups. Pixels are grouped into RGB buckets of `step`; each group is
    named by its most common real pixel, so the hex matches a colour in the file."""
    small = img.convert("RGB").resize((min(img.width, 400), min(img.height, 400)), Image.NEAREST)
    groups = {}
    for count, rgb in small.getcolors(small.width * small.height):
        key = tuple(c // step for c in rgb)
        g = groups.setdefault(key, [0, 0, rgb])
        g[0] += count
        if count > g[1]:
            g[1], g[2] = count, rgb
    total = sum(g[0] for g in groups.values())
    top = sorted(groups.values(), reverse=True)[:k]
    out = [{"hex": "#%02X%02X%02X" % g[2], "share": round(100 * g[0] / total, 1),
            "luminance": round(rel_luminance(g[2]), 3)} for g in top]
    rest = round(100 - sum(o["share"] for o in out), 1)
    if rest > 0:
        out.append({"hex": "other", "share": rest})
    return out


def size_ratios(sizes, tolerance=0.05):
    sizes = sorted(sizes)
    steps = [round(b / a, 3) for a, b in zip(sizes, sizes[1:])]
    if not steps:
        return {"sizes": sizes, "steps": [], "one_ratio": True, "count_ok": len(sizes) <= 4}
    mean = sum(steps) / len(steps)
    one = all(abs(s - mean) / mean <= tolerance for s in steps)
    return {"sizes": sizes, "steps": steps, "mean_ratio": round(mean, 3),
            "one_ratio": one, "weak_step": any(s < 1.15 for s in steps),
            "count_ok": len(sizes) <= 4}


def check(path, out, sizes=None, pairs=(), large=False):
    img = Image.open(path).convert("RGB")
    os.makedirs(out, exist_ok=True)
    gray = img.convert("L")
    gray.save(os.path.join(out, "gray.png"))
    radius = max(4, round(min(img.size) / 100))
    img.filter(ImageFilter.GaussianBlur(radius)).save(os.path.join(out, "blur.png"))
    hist = gray.histogram()
    n = sum(hist)
    mean = sum(v * c for v, c in enumerate(hist)) / n
    spread = (sum(c * (v - mean) ** 2 for v, c in enumerate(hist)) / n) ** 0.5
    report = {
        "file": path, "size": list(img.size), "blur_radius_px": radius,
        "gray": os.path.join(out, "gray.png"), "blur": os.path.join(out, "blur.png"),
        "value_spread": round(spread, 1),
        "value_spread_note": "under 40 = little light/dark contrast; check C3 and A1 on gray.png",
        "colours": colour_shares(img),
    }
    shares = report["colours"]
    if shares:
        smallest_visible = [c for c in shares if c["share"] >= 1 and c["hex"] != "other"]
        report["accent_candidate"] = smallest_visible[-1] if len(smallest_visible) >= 3 else None
    if sizes:
        report["type_scale"] = size_ratios(sizes)
    res = []
    for p in pairs:
        fg, bg = p.split(":")
        r = contrast(hex_to_rgb(fg), hex_to_rgb(bg))
        need = 3.0 if large else 4.5
        res.append({"pair": p, "ratio": round(r, 2), "need": need, "pass": r >= need})
    if res:
        report["contrast"] = res
    return report


def self_test():
    assert round(contrast((255, 255, 255), (0, 0, 0)), 1) == 21.0
    assert round(contrast(hex_to_rgb("#777"), hex_to_rgb("#FFF")), 2) == 4.48
    assert size_ratios([32, 43, 57])["one_ratio"]
    assert not size_ratios([16, 18, 40])["one_ratio"]
    assert size_ratios([16, 18])["weak_step"]
    with tempfile.TemporaryDirectory() as d:
        img = Image.new("RGB", (200, 100), (240, 240, 240))
        for x in range(60):
            for y in range(100):
                img.putpixel((x, y), (20, 40, 120))
        for x in range(180, 200):
            for y in range(0, 50):
                img.putpixel((x, y), (250, 120, 0))
        p = os.path.join(d, "t.png")
        img.save(p)
        r = check(p, os.path.join(d, "out"), sizes=[32, 43, 57], pairs=["#FFFFFF:#14287A"])
        assert os.path.exists(r["gray"]) and os.path.exists(r["blur"])
        top = r["colours"][0]
        assert top["share"] > 50, r["colours"]
        assert r["contrast"][0]["pass"]
    print("self-test ok (5 checks)")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("image", nargs="?")
    ap.add_argument("--out", default="check")
    ap.add_argument("--sizes", help="type sizes in use, comma separated, e.g. 32,43,57")
    ap.add_argument("--pair", action="append", default=[], help='"#fg:#bg" text/background pair; repeat')
    ap.add_argument("--large", action="store_true", help="pairs are large text or icons (3:1)")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.image:
        ap.error("give an image, or --self-test")
    sizes = [float(s) for s in a.sizes.split(",")] if a.sizes else None
    print(json.dumps(check(a.image, a.out, sizes, a.pair, a.large), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
