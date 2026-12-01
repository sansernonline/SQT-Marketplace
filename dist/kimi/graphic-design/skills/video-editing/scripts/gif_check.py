"""gif_check.py — read the size, weight, frames, fps and length of a GIF (or WebM/MP4 through ffprobe) and compare against limits the user passes in

    python gif_check.py out.gif                                   # report only
    python gif_check.py out.gif --max-mb 5 --max-width 480 --max-seconds 6 --max-fps 15 --max-frames 120
    python gif_check.py out.webm --max-mb 2                       # needs ffprobe in PATH
    python gif_check.py --self-test

The script embeds no limit for any destination (limits for LINE OA, Shopee and email have not been checked against official pages) · the user opens the destination's help page
and passes the numbers through --max-* · without limits = report the numbers only, no pass or fail judgment
GIF is read from the file header itself (no dependency) · other files call ffprobe · no network
Written from scratch, no code copied from anthropics/skills slack-gif-creator
"""
from __future__ import annotations

import argparse
import json
import shutil
import struct
import subprocess
import sys
import tempfile
from pathlib import Path


def skip_sub_blocks(data: bytes, i: int) -> int:
    while i < len(data) and data[i] != 0:
        i += data[i] + 1
    return i + 1


def read_gif(data: bytes) -> dict:
    """width, height, frame count, total seconds (per loop) and loop count (0 = unlimited · None = no NETSCAPE extension = plays once)"""
    if data[:6] not in (b"GIF87a", b"GIF89a"):
        raise ValueError("not a GIF file")
    w, h, flags = struct.unpack("<HHB", data[6:11])
    i = 13 + (3 * 2 ** ((flags & 7) + 1) if flags & 0x80 else 0)
    frames, centis, loops, delay = 0, 0, None, 10
    while i < len(data):
        b = data[i]
        if b == 0x21:  # extension
            label = data[i + 1]
            if label == 0xF9:  # graphic control: delay in hundredths of a second
                delay = struct.unpack("<H", data[i + 4:i + 6])[0]
            elif label == 0xFF and data[i + 3:i + 14] == b"NETSCAPE2.0" and data[i + 15] == 1:
                loops = struct.unpack("<H", data[i + 16:i + 18])[0]
            i = skip_sub_blocks(data, i + 2)
        elif b == 0x2C:  # image
            frames += 1
            centis += delay if delay > 0 else 10  # most browsers treat 0 as 0.1 seconds
            delay = 10
            f = data[i + 9]
            i += 10 + (3 * 2 ** ((f & 7) + 1) if f & 0x80 else 0)
            i = skip_sub_blocks(data, i + 1)  # skip the 1-byte LZW min code size, then skip the data blocks
        elif b == 0x3B:
            break
        else:
            raise ValueError(f"bad GIF structure at byte {i}")
    return {"width": w, "height": h, "frames": frames, "seconds": centis / 100, "loops": loops}


def read_ffprobe(path: Path) -> dict:
    exe = shutil.which("ffprobe")
    if not exe:
        raise RuntimeError("not a GIF and ffprobe not found in PATH · install ffmpeg or pass a .gif")
    out = subprocess.run(
        [exe, "-v", "error", "-select_streams", "v:0", "-count_frames", "-show_entries",
         "stream=width,height,nb_read_frames,duration:format=duration", "-of", "json", str(path)],
        capture_output=True, text=True, check=True).stdout
    j = json.loads(out)
    s = j["streams"][0]
    dur = float(s.get("duration") or j["format"].get("duration") or 0)
    return {"width": s["width"], "height": s["height"], "frames": int(s["nb_read_frames"]), "seconds": dur, "loops": None}


def judge(info: dict, size_bytes: int, lim: dict) -> list[str]:
    """Return the list of items over the limits passed in · empty = not over (or no limits passed)"""
    fps = info["frames"] / info["seconds"] if info["seconds"] else 0.0
    rows = [
        ("weight MB", size_bytes / 1e6, lim.get("max_mb")),
        ("width px", info["width"], lim.get("max_width")),
        ("length seconds", info["seconds"], lim.get("max_seconds")),
        ("fps", fps, lim.get("max_fps")),
        ("frame count", info["frames"], lim.get("max_frames")),
    ]
    return [f"{name} {val:.2f} is over the limit {cap}" for name, val, cap in rows if cap is not None and val > cap]


def report(path: Path, lim: dict) -> tuple[dict, list[str]]:
    data = path.read_bytes()
    info = read_gif(data) if data[:3] == b"GIF" else read_ffprobe(path)
    return info, judge(info, len(data), lim)


def _gif(w, h, delays, loops=0):
    """Test GIF: screen w×h · 1×1 pixel per frame · delays are the hundredths of a second of each frame"""
    out = b"GIF89a" + struct.pack("<HHBBB", w, h, 0x80, 0, 0) + b"\x00\x00\x00\xff\xff\xff"
    if loops is not None:
        out += b"\x21\xff\x0bNETSCAPE2.0\x03\x01" + struct.pack("<H", loops) + b"\x00"
    for d in delays:
        out += b"\x21\xf9\x04\x00" + struct.pack("<H", d) + b"\x00\x00"
        out += b"\x2c" + struct.pack("<HHHHB", 0, 0, 1, 1, 0) + b"\x02\x02\x44\x01\x00"
    return out + b"\x3b"


def self_test() -> int:
    ok = True

    def expect(name, cond):
        nonlocal ok
        ok &= bool(cond)
        print(f"{name}:", "ผ่าน" if cond else "ไม่ผ่าน")

    g = _gif(480, 270, [10] * 12)  # 12 frames of 0.1 seconds each = 1.2 seconds = 10 fps
    info = read_gif(g)
    expect("reads size 480×270", (info["width"], info["height"]) == (480, 270))
    expect("counts 12 frames", info["frames"] == 12)
    expect("length 1.2 seconds", abs(info["seconds"] - 1.2) < 1e-9)
    expect("unlimited loop (loops=0)", info["loops"] == 0)
    expect("no limits passed = no judgment", judge(info, len(g), {}) == [])
    expect("over width 400 → 1 finding", len(judge(info, len(g), {"max_width": 400})) == 1)
    expect("over frames 10 and fps 5 → 2 findings", len(judge(info, len(g), {"max_frames": 10, "max_fps": 5})) == 2)
    expect("not over limits that are wide enough", judge(info, len(g), {"max_mb": 1, "max_width": 480, "max_seconds": 2, "max_fps": 10, "max_frames": 12}) == [])
    expect("weight over limit", len(judge(info, 6_000_000, {"max_mb": 5})) == 1)
    expect("delay 0 counts as 0.1 seconds", abs(read_gif(_gif(10, 10, [0, 0]))["seconds"] - 0.2) < 1e-9)
    expect("no NETSCAPE → loops None", read_gif(_gif(10, 10, [5], loops=None))["loops"] is None)
    try:
        read_gif(b"not a gif")
        expect("a file that is not a GIF must raise an error", False)
    except ValueError:
        expect("a file that is not a GIF must raise an error", True)
    ff, fp = shutil.which("ffmpeg"), shutil.which("ffprobe")
    if ff and fp:
        with tempfile.TemporaryDirectory() as d:
            gif, webm = Path(d) / "t.gif", Path(d) / "t.webm"
            src = ["-f", "lavfi", "-i", "testsrc=size=160x90:rate=10:duration=2"]
            subprocess.run([ff, "-v", "error", "-y", *src, str(gif)], check=True)
            subprocess.run([ff, "-v", "error", "-y", *src, "-c:v", "libvpx-vp9", str(webm)], check=True)
            gi, _ = report(gif, {})
            expect("ffmpeg GIF 160×90 · 20 frames · 2 seconds", (gi["width"], gi["frames"], round(gi["seconds"])) == (160, 20, 2))
            wi, bad = report(webm, {"max_width": 100})
            expect("WebM through ffprobe · width 160 · over limit 100 gives 1 finding", wi["width"] == 160 and len(bad) == 1)
    else:
        print("skipping the ffmpeg part of the test (ffmpeg/ffprobe not found in PATH)")
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("file", type=Path, nargs="?")
    ap.add_argument("--max-mb", type=float)
    ap.add_argument("--max-width", type=int)
    ap.add_argument("--max-seconds", type=float)
    ap.add_argument("--max-fps", type=float)
    ap.add_argument("--max-frames", type=int)
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.file:
        sys.exit("give the path of a .gif (or .webm .mp4) · pass limits through --max-mb --max-width --max-seconds --max-fps --max-frames")
    lim = {k: v for k, v in vars(a).items() if k.startswith("max_") and v is not None}
    info, bad = report(a.file, lim)
    size = a.file.stat().st_size
    fps = info["frames"] / info["seconds"] if info["seconds"] else 0
    loops = {None: "once/unspecified", 0: "unlimited loop"}.get(info["loops"], f"{info['loops']} loops")
    print(f"{info['width']}×{info['height']} px · {size / 1e6:.2f} MB · {info['frames']} frames · {fps:.1f} fps · {info['seconds']:.2f} seconds · {loops}")
    for line in bad:
        print("over limit:", line)
    if bad:
        print("reduce in this order: fps (10-12) and width first · trim the length next · reduce the number of colors last (see video-editing, section Export)")
    elif not lim:
        print("no limits passed, so no judgment · open the destination's help page and pass --max-*")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
