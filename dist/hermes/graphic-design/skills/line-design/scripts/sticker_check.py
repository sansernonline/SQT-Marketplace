"""sticker_check.py — check LINE sticker or emoji files locally before uploading to Creators Market (no network)

    python sticker_check.py DIR --kind static          # folder with main.png tab.png 01.png 02.png ...
    python sticker_check.py a.png b.png --kind animated
    python sticker_check.py DIR --kind emoji
    python sticker_check.py --self-test

The names main.png and tab.png are the main image and the tab image (this script's convention). Every other file is a sticker image.
Limits come from references/sticker-limits.json (has a checked date) · standard Python only, reads PNG/APNG itself.
Passing here is not enough: LINE still reviews content, copyright and fonts itself. The script checks only numbers and transparent background.
Real pixels (transparent background, content edge) are checked only for 8-bit RGBA PNG · other formats are checked only for having an alpha channel.
"""
from __future__ import annotations

import argparse
import json
import struct
import sys
import tempfile
import zlib
from datetime import date
from pathlib import Path

LIMITS = Path(__file__).resolve().parent.parent / "references" / "sticker-limits.json"
SIG = b"\x89PNG\r\n\x1a\n"


def chunks(data: bytes):
    i = 8
    while i + 8 <= len(data):
        n = struct.unpack(">I", data[i:i + 4])[0]
        yield data[i + 4:i + 8], data[i + 8:i + 8 + n]
        i += 12 + n


def read_png(data: bytes) -> dict | None:
    """size · color type · has alpha channel · APNG (frames, loops, seconds) · real content edge (8-bit RGBA only)"""
    if data[:8] != SIG:
        return None
    info = {"alpha": False, "frames": 1, "plays": None, "seconds": 0.0, "apng": False, "bbox": None, "transparent": None}
    idat = b""
    for kind, body in chunks(data):
        if kind == b"IHDR":
            info["w"], info["h"], info["depth"], info["ctype"] = struct.unpack(">IIBB", body[:10])
            info["alpha"] = info["ctype"] in (4, 6)
        elif kind == b"tRNS":
            info["alpha"] = True
        elif kind == b"acTL":
            info["apng"] = True
            info["frames"], info["plays"] = struct.unpack(">II", body[:8])
        elif kind == b"fcTL":
            num, den = struct.unpack(">HH", body[20:24])
            info["seconds"] += num / (den or 100)
        elif kind == b"IDAT":
            idat += body
    if "w" not in info:
        return None
    if info["ctype"] == 6 and info["depth"] == 8 and idat:
        info.update(alpha_scan(zlib.decompress(idat), info["w"], info["h"]))
    return info


def alpha_scan(raw: bytes, w: int, h: int) -> dict:
    """Unfilter the PNG and find the edge of non-transparent pixels · bbox=(x0,y0,x1,y1) or None if the whole image is transparent"""
    bpp, stride = 4, w * 4
    prev = bytearray(stride)
    x0, y0, x1, y1 = w, h, -1, -1
    transparent = 0
    p = 0
    for y in range(h):
        f = raw[p]
        line = bytearray(raw[p + 1:p + 1 + stride])
        p += 1 + stride
        for i in range(stride):
            a = line[i - bpp] if i >= bpp else 0
            b = prev[i]
            c = prev[i - bpp] if i >= bpp else 0
            if f == 1:
                line[i] = (line[i] + a) & 255
            elif f == 2:
                line[i] = (line[i] + b) & 255
            elif f == 3:
                line[i] = (line[i] + (a + b) // 2) & 255
            elif f == 4:
                pa, pb, pc = abs(b - c), abs(a - c), abs(a + b - 2 * c)
                pr = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 255
        prev = line
        for x in range(w):
            if line[x * 4 + 3] == 0:
                transparent += 1
            else:
                x0, x1 = min(x0, x), max(x1, x)
                y0, y1 = min(y0, y), max(y1, y)
    return {"bbox": None if x1 < 0 else (x0, y0, x1, y1), "transparent": transparent}


def check_file(path: Path, kind: str, role: str, lim: dict) -> list[str]:
    bad = []
    data = path.read_bytes()
    n = path.name
    if len(data) > lim["max_file_bytes"]:
        bad.append(f"{n}: file {len(data) / 1e6:.2f} MB exceeds 1 MB")
    info = read_png(data)
    if info is None:
        return bad + [f"{n}: not a PNG file (LINE accepts only .png)"]
    k = lim[kind]
    w, h = info["w"], info["h"]
    if w % 2 or h % 2:
        bad.append(f"{n}: {w}×{h} width and height must both be even")
    if kind == "emoji":
        if (w, h) != tuple(k["size"]):
            bad.append(f"{n}: {w}×{h} must be {k['size'][0]}×{k['size'][1]}")
    elif role in ("main", "tab"):
        if (w, h) != tuple(k[role]):
            bad.append(f"{n}: {w}×{h} must be {k[role][0]}×{k[role][1]} ({role})")
    elif w > k["sticker_max"][0] or h > k["sticker_max"][1]:
        bad.append(f"{n}: {w}×{h} exceeds the maximum {k['sticker_max'][0]}×{k['sticker_max'][1]}")
    if not info["alpha"]:
        bad.append(f"{n}: no alpha channel (background must be transparent)")
    elif info["transparent"] is not None:
        if info["bbox"] is None:
            bad.append(f"{n}: whole image is transparent")
        elif info["transparent"] == 0:
            bad.append(f"{n}: has an alpha channel but no transparent pixel at all, background is still solid")
    if kind == "static" and role == "sticker" and info["bbox"]:
        x0, y0, x1, y1 = info["bbox"]
        m = min(x0, y0, w - 1 - x1, h - 1 - y1)
        if m < lim["margin_px"] // 2:
            bad.append(f"{n}: content is {m} px from the edge · LINE recommends about {lim['margin_px']} px of margin (warning)")
    if kind == "animated" and role == "sticker":
        if not info["apng"]:
            bad.append(f"{n}: not an APNG (no acTL found)")
        else:
            lo, hi = k["frames"]
            if not lo <= info["frames"] <= hi:
                bad.append(f"{n}: {info['frames']} frames, must be {lo}-{hi}")
            plays = info["plays"]
            lo, hi = k["loops"]
            if plays == 0 or not lo <= plays <= hi:
                bad.append(f"{n}: loops {plays or 'unlimited'} times, must be {lo}-{hi}")
            total = info["seconds"] * (plays or 1)
            if total > k["max_seconds"] + 1e-6:
                bad.append(f"{n}: total play time {total:.2f} seconds exceeds {k['max_seconds']}")
    return bad


def check_set(files: list[Path], kind: str, lim: dict) -> list[str]:
    bad, stickers = [], []
    for f in files:
        role = {"main.png": "main", "tab.png": "tab"}.get(f.name.lower(), "sticker")
        if role == "sticker":
            stickers.append(f)
        bad += check_file(f, kind, role, lim)
    if kind == "emoji":
        lo, hi = lim["emoji"]["counts_regular"]
        if not lo <= len(stickers) <= hi:
            bad.append(f"plain emoji count {len(stickers)} must be {lo}-{hi} (text-set emoji have other counts, check on the LINE page yourself)")
    else:
        if len(stickers) not in lim[kind]["counts"]:
            bad.append(f"sticker count {len(stickers)} must be one of {lim[kind]['counts']}")
        names = {f.name.lower() for f in files}
        for need in ("main.png", "tab.png"):
            if need not in names:
                bad.append(f"{need} not found ({'main' if need == 'main.png' else 'tab'} image)")
    return bad


# ---- test file builders ----

def _ck(t: bytes, b: bytes) -> bytes:
    return struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b) & 0xFFFFFFFF)


def _png(w, h, pixel, ctype=6, extra=b""):
    """8-bit RGBA PNG · pixel(x,y) returns (r,g,b,a) · ctype=2 makes RGB with no alpha channel"""
    n = 4 if ctype == 6 else 3
    raw = b"".join(b"\x00" + b"".join(bytes(pixel(x, y)[:n]) for x in range(w)) for y in range(h))
    return (SIG + _ck(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, ctype, 0, 0, 0)) + extra
            + _ck(b"IDAT", zlib.compress(raw)) + _ck(b"IEND", b""))


def _actl(frames, plays):
    return _ck(b"acTL", struct.pack(">II", frames, plays))


def _fctl(num, den):
    return _ck(b"fcTL", struct.pack(">IIIIIHHBB", 0, 10, 10, 0, 0, num, den, 0, 0))


def self_test() -> int:
    lim = json.loads(LIMITS.read_text(encoding="utf-8"))

    def art(x, y, size=(100, 80), m=20):  # red rectangle in the middle, margin m
        return (255, 0, 0, 255) if m <= x < size[0] - m and m <= y < size[1] - m else (0, 0, 0, 0)

    good = _png(100, 80, art)
    cases = [  # (name, file, kind, role, number of findings expected)
        ("good 100×80 sticker", good, "static", "sticker", 0),
        ("solid background (2 findings: no transparent pixel, and touches edge)", _png(100, 80, lambda x, y: (255, 255, 255, 255)), "static", "sticker", 2),
        ("no alpha channel (RGB)", _png(100, 80, lambda x, y: (1, 2, 3, 255), ctype=2), "static", "sticker", 1),
        ("odd size 101×81", _png(101, 81, lambda x, y: art(x, y, (101, 81))), "static", "sticker", 1),
        ("too large 400×320", _png(400, 320, lambda x, y: art(x, y, (400, 320))), "static", "sticker", 1),
        ("content touches edge", _png(100, 80, lambda x, y: (0, 0, 0, 0) if (x, y) == (50, 40) else (255, 0, 0, 255)), "static", "sticker", 1),
        ("main image must be 240×240", good, "static", "main", 1),
        ("good 180×180 emoji", _png(180, 180, lambda x, y: art(x, y, (180, 180))), "emoji", "sticker", 0),
        ("APNG 8 frames 2 loops 0.1 s", _png(100, 80, art, extra=_actl(8, 2) + _fctl(1, 10)), "animated", "sticker", 0),
        ("APNG 3 frames", _png(100, 80, art, extra=_actl(3, 2) + _fctl(1, 10)), "animated", "sticker", 1),
        ("APNG longer than 4 seconds", _png(100, 80, art, extra=_actl(8, 4) + _fctl(15, 10)), "animated", "sticker", 1),
        ("still PNG submitted as animated", good, "animated", "sticker", 1),
    ]
    ok = True
    with tempfile.TemporaryDirectory() as d:
        for i, (name, data, kind, role, want) in enumerate(cases):
            p = Path(d) / f"t{i}.png"
            p.write_bytes(data)
            got = len(check_file(p, kind, role, lim))
            ok &= got == want
            print(f"{name}: caught {got} findings (expected {want})", "ผ่าน" if got == want else "ไม่ผ่าน")
        big = Path(d) / "big.png"
        big.write_bytes(good + b"\0" * 1_100_000)
        got = len(check_file(big, "static", "sticker", lim))
        ok &= got == 1
        print(f"file over 1 MB: caught {got} findings (expected 1)", "ผ่าน" if got == 1 else "ไม่ผ่าน")
        sd = Path(d) / "set"
        sd.mkdir()
        (sd / "main.png").write_bytes(_png(240, 240, lambda x, y: art(x, y, (240, 240))))
        (sd / "tab.png").write_bytes(_png(96, 74, lambda x, y: art(x, y, (96, 74), 12)))
        for i in range(7):
            (sd / f"{i + 1:02d}.png").write_bytes(good)
        got = len(check_set(sorted(sd.glob("*.png")), "static", lim))
        ok &= got == 1
        print(f"set of 7 images: caught {got} findings (expected 1)", "ผ่าน" if got == 1 else "ไม่ผ่าน")
        (sd / "08.png").write_bytes(good)
        got = len(check_set(sorted(sd.glob("*.png")), "static", lim))
        ok &= got == 0
        print(f"full set of 8 images: caught {got} findings (expected 0)", "ผ่าน" if got == 0 else "ไม่ผ่าน")
    if date.today() > date.fromisoformat(lim["recheck_by"]):
        print(f"warning: limits last checked {lim['checked']}, past the due date {lim['recheck_by']} · check the LINE page before trusting them")
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("paths", type=Path, nargs="*")
    ap.add_argument("--kind", choices=["static", "animated", "emoji"], default="static")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.paths:
        sys.exit("give a folder or .png files and --kind static|animated|emoji")
    lim = json.loads(LIMITS.read_text(encoding="utf-8"))
    files = sorted(f for p in a.paths for f in (p.glob("*.png") if p.is_dir() else [p]))
    bad = check_set(files, a.kind, lim)
    for line in bad:
        print("ไม่ผ่าน:", line)
    print(f"checked {len(files)} files · " + ("ผ่านทุกข้อ · LINE still reviews content and copyright itself" if not bad else f"ไม่ผ่าน {len(bad)} findings"))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
