"""richmenu_check.py — check a LINE rich menu JSON and image locally before calling the API (no token, no network)

    python richmenu_check.py menu.json menu.png      # check both
    python richmenu_check.py menu.json               # check the JSON only
    python richmenu_check.py --self-test

Limits come from references/richmenu-limits.json (has a checked date) · after passing here, still call POST /v2/bot/richmenu/validate before creating for real
Standard Python only · reads the image size from the PNG or JPEG header itself
"""
from __future__ import annotations

import argparse
import json
import struct
import sys
from datetime import date
from pathlib import Path

LIMITS = Path(__file__).resolve().parent.parent / "references" / "richmenu-limits.json"


def image_info(data: bytes) -> tuple[str, int, int] | None:
    """(type, width, height) from the file header · None if unreadable"""
    if data[:8] == b"\x89PNG\r\n\x1a\n" and data[12:16] == b"IHDR":
        w, h = struct.unpack(">II", data[16:24])
        return "png", w, h
    if data[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(data):
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):  # SOFn holds the image size
                h, w = struct.unpack(">HH", data[i + 5:i + 9])
                return "jpeg", w, h
            i += 2 + struct.unpack(">H", data[i + 2:i + 4])[0]
    return None


def check(menu: dict, image: bytes | None, lim: dict) -> list[str]:
    """Return the list of findings · empty = all checks pass"""
    bad = []
    if not isinstance(menu, dict):
        return ["JSON root must be an object { ... } with size · chatBarText · areas, not a list or a single value"]
    size = menu.get("size")
    size = size if isinstance(size, dict) else {}
    w, h = size.get("width"), size.get("height")
    if not (isinstance(w, int) and isinstance(h, int)):
        bad.append("size must have width and height as integers")
        w = h = None
    else:
        lo, hi = lim["width_range"]
        if not lo <= w <= hi:
            bad.append(f"width {w} px is outside {lo}-{hi} · adjust the image and size to 2500×1686 or 2500×843")
        if h < lim["min_height"]:
            bad.append(f"height {h} px is below {lim['min_height']}")
        if w / h < lim["min_aspect_ratio"]:
            bad.append(f"aspect ratio width/height {w / h:.2f} is below {lim['min_aspect_ratio']} · the menu is too narrow")
    text = menu.get("chatBarText", "")
    if not isinstance(text, str):
        bad.append("chatBarText must be a string")
        text = ""
    if not text or len(text) > lim["chat_bar_text_max"]:
        bad.append(f"chatBarText is {len(text)} characters, must be 1-{lim['chat_bar_text_max']} · shorten the text")
    areas = menu.get("areas")
    if not isinstance(areas, list) or not areas:
        bad.append("areas must have at least 1 area")
        areas = []
    elif len(areas) > lim["max_areas"]:
        bad.append(f"areas has {len(areas)} areas, over {lim['max_areas']} · merge buttons that are close together")
    for n, a in enumerate(areas, 1):
        if not isinstance(a, dict):
            bad.append(f"areas[{n}] must be an object with bounds and action")
            continue
        b = a.get("bounds")
        if not isinstance(b, dict):
            bad.append(f"areas[{n}] has no bounds object with x y width height")
            continue
        try:
            x, y, bw, bh = (b[k] for k in ("x", "y", "width", "height"))
        except KeyError:
            bad.append(f"areas[{n}] bounds is missing x y width or height")
            continue
        if not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in (x, y, bw, bh)):
            bad.append(f"areas[{n}] bounds must be numbers in every field (x={x!r} y={y!r} width={bw!r} height={bh!r})")
            continue
        if w and (x < 0 or y < 0 or bw <= 0 or bh <= 0 or x + bw > w or y + bh > h):
            bad.append(f"areas[{n}] goes past the image edge {w}×{h} (x={x} y={y} width={bw} height={bh})")
        act = a.get("action")
        if not (isinstance(act, dict) and act.get("type")):
            bad.append(f"areas[{n}] has no action.type")
    if image is not None:
        if len(image) > lim["max_file_bytes"]:
            bad.append(f"image file {len(image) / 1e6:.2f} MB exceeds {lim['max_file_bytes'] / 1e6:.0f} MB · reduce colors to PNG-8 or JPEG quality ~80")
        info = image_info(image)
        if info is None:
            bad.append("cannot read the image header · must be PNG or JPEG")
        else:
            if info[0] not in lim["image_formats"]:
                bad.append(f"image type {info[0]} is not supported")
            if w and (info[1], info[2]) != (w, h):
                bad.append(f"image {info[1]}×{info[2]} does not match size in the JSON {w}×{h}")
    return bad


def self_test() -> int:
    lim = json.loads(LIMITS.read_text(encoding="utf-8"))

    def png(w, h, pad=0):
        return (b"\x89PNG\r\n\x1a\n" + struct.pack(">I", 13) + b"IHDR" + struct.pack(">II", w, h)
                + b"\x08\x06\x00\x00\x00" + b"\0" * pad)

    def cell(x, y, w, h):
        return {"bounds": {"x": x, "y": y, "width": w, "height": h}, "action": {"type": "message", "text": "x"}}

    good = {"size": {"width": 2500, "height": 1686}, "chatBarText": "เมนู",
            "areas": [cell(0, 0, 833, 843), cell(833, 0, 834, 843), cell(1667, 0, 833, 843)]}
    jpeg = b"\xff\xd8\xff\xc0\x00\x11\x08" + struct.pack(">HH", 843, 2500) + b"\x03" + b"\0" * 9
    cases = [  # (name, menu, image, number of findings expected)
        ("good JSON + PNG of matching size", good, png(2500, 1686), 0),
        ("area goes past image edge", {**good, "areas": [cell(2000, 0, 833, 843)]}, None, 1),
        ("21 areas", {**good, "areas": [cell(0, 0, 10, 10)] * 21}, None, 1),
        ("chatBarText 15 characters", {**good, "chatBarText": "a" * 15}, None, 1),
        ("image over 1 MB", good, png(2500, 1686, 1_200_000), 1),
        ("image size does not match JSON", good, png(1200, 810), 1),
        ("size in JSON out of range (3000×1686)", {**good, "size": {"width": 3000, "height": 1686}}, None, 1),
        ("JSON root is a list", [], None, 1),
        ("bounds is a string", {**good, "areas": [{"bounds": {"x": "0", "y": 0, "width": 10, "height": 10}, "action": {"type": "message"}}]}, None, 1),
        ("bounds is a list · area is a number", {**good, "areas": [{"bounds": [1], "action": {"type": "message"}}, 5]}, None, 2),
        ("JPEG 2500×843 matches compact size", {**good, "size": {"width": 2500, "height": 843}}, jpeg, 0),
    ]
    ok = True
    for name, menu, img, want in cases:
        got = len(check(menu, img, lim))
        ok &= got == want
        print(f"{name}: caught {got} findings (expected {want})", "ผ่าน" if got == want else "ไม่ผ่าน")
    if date.today() > date.fromisoformat(lim["recheck_by"]):
        print(f"warning: limits last checked {lim['checked']}, past the re-check due date {lim['recheck_by']} · check the LINE page before trusting them")
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("menu", type=Path, nargs="?")
    ap.add_argument("image", type=Path, nargs="?")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.menu:
        sys.exit("give the path of menu.json (and a .png or .jpg image if the image should be checked)")
    lim = json.loads(LIMITS.read_text(encoding="utf-8"))
    bad = check(json.loads(a.menu.read_text(encoding="utf-8")), a.image.read_bytes() if a.image else None, lim)
    for line in bad:
        print("ไม่ผ่าน:", line)
    print("ผ่านทุกข้อ · still call /validate before creating for real" if not bad else f"ไม่ผ่าน {len(bad)} findings")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
