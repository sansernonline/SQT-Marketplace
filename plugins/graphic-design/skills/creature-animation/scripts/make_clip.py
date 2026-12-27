#!/usr/bin/env python3
"""Render the walking 3D cat to a looping MP4.

    python make_clip.py --check                      motion numbers only, 1 second
    python make_clip.py --preview --out p.mp4        small clip, about 1 minute on 2 cores
    python make_clip.py --out cat-walk.mp4           1080x1920 at 60 frames a second, about 40 minutes on 2 cores

Options: --step 0.96 (seconds per step cycle)  --stride 8.8  --cycles 6 (even number)  --loops 2
         --fps 60 (30 halves the time)  --samples 2 (1 is faster, fur edges flicker more)
         --coat f7ede1,e09a55,7d706c (base, left and back, right)  --size 1080x1920
Needs gcc and ffmpeg. Finished parts are kept in --work, so a stopped render goes on where it was.
Exit 0 done, 1 bad option or failed check, 2 a tool is missing.
"""
import argparse, hashlib, re, shutil, subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--out"); p.add_argument("--work", default=str(Path(tempfile.gettempdir()) / "creature-animation"))
    p.add_argument("--check", action="store_true"); p.add_argument("--preview", action="store_true")
    p.add_argument("--step", type=float, default=.96); p.add_argument("--stride", type=float, default=8.8)
    p.add_argument("--fps", type=int, default=60, choices=(30, 60)); p.add_argument("--samples", type=int, default=2, choices=(1, 2, 4))
    p.add_argument("--cycles", type=int, default=6); p.add_argument("--loops", type=int, default=2)
    p.add_argument("--coat", default="f7ede1,e09a55,7d706c"); p.add_argument("--size", default="1080x1920")
    a = p.parse_args()
    coat, size = a.coat.lower().replace("#", "").split(","), re.fullmatch(r"(\d+)x(\d+)", a.size)
    if len(coat) != 3 or not all(re.fullmatch(r"[0-9a-f]{6}", c) for c in coat):
        print("ERROR --coat needs 3 hex colours, for example f7ede1,e09a55,7d706c"); return 1
    if not size or not .4 <= a.step <= 2 or not 4 <= a.stride <= 13 or not 2 <= a.cycles <= 20 or a.cycles % 2 or a.loops < 1:
        print("ERROR out of range: --size WxH, --step 0.4-2, --stride 4-13, --cycles an even number 2-20, --loops 1 or more"); return 1
    if not a.check and not a.out:
        print("ERROR give --out file.mp4, or --check"); return 1
    if a.out and Path(a.out).is_dir():
        print(f"ERROR {a.out} is a folder: give a file name, for example cat-walk.mp4"); return 1
    if a.out and not Path(a.out).resolve().parent.is_dir():
        print(f"ERROR folder {Path(a.out).resolve().parent} not found: make it first, or change --out"); return 1
    for tool in ("gcc",) if a.check else ("gcc", "ffmpeg"):
        if not shutil.which(tool):
            print(f"ERROR {tool} not found: install it and run again"); return 2
    w, h = (306, 544) if a.preview else map(int, size.groups())
    fps, samples = (30, 1) if a.preview else (a.fps, a.samples)
    w, h = w - w % 2, h - h % 2
    defs = [f"-DFPS={fps}", f"-DCYCLE={a.step}f", f"-DSTRIDE={a.stride}f", f"-DCYCLES={a.cycles}",
            f"-DCOAT_BASE=0x{coat[0]}", f"-DCOAT_LEFT=0x{coat[1]}", f"-DCOAT_RIGHT=0x{coat[2]}"]
    source = HERE / "cat3d.c"
    key = hashlib.sha1((source.read_text(encoding="utf-8") + " ".join(defs) + f"{w}x{h}x{samples}").encode()).hexdigest()[:10]
    work = Path(a.work).resolve() / key; work.mkdir(parents=True, exist_ok=True)
    exe = work / "cat3d"
    subprocess.run(["gcc", "-Ofast", "-march=native", "-fopenmp", *defs, str(source), "-o", str(exe), "-lm"], check=True)
    report = subprocess.run([str(exe), "10", "10", "0", "0", "1", "1", "check"], stderr=subprocess.PIPE, text=True, check=True).stderr
    print(report.strip())
    frames = int(re.search(r"frames in loop (\d+)", report)[1])
    slip, neck = (float(re.search(k + r" ([\d.]+)", report)[1]) for k in ("planted paw slip", "neck length varies"))
    if slip > .01 or neck > .6:
        print("ERROR motion check failed: a paw slides or the head leaves the neck. Undo the last change to the motion."); return 1
    legs = max(float(x) for x in re.findall(r"leg \w\w [\d.]+/([\d.]+)", report))
    if legs > 900:
        print(f"WARNING legs jolt {legs:.0f} (the calm walk has about 550): use a longer --step or a shorter --stride")
    if a.check:
        return 0
    parts = []
    for first in range(0, frames, 30):
        last = min(first + 30, frames); part = work / f"part_{first:04d}.mp4"; parts.append(part)
        if part.exists():
            continue
        tmp = part.with_suffix(".tmp.mp4")
        draw = subprocess.Popen([str(exe), str(w), str(h), str(first), str(last), "1", str(samples)], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        code = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps),
                               "-i", "-", "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-pix_fmt", "yuv420p", str(tmp)], stdin=draw.stdout).returncode
        if draw.wait() or code:
            print(f"ERROR frames {first}-{last} failed; run the same command again to go on"); return 1
        tmp.rename(part); print(f"frames {last}/{frames}", flush=True)
    listing = work / "list.txt"
    listing.write_text("".join(f"file '{x.as_posix()}'\n" for _ in range(a.loops) for x in parts), encoding="utf-8")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", "-movflags", "+faststart", a.out], check=True)
    print(f"OK {a.out} {w}x{h} {frames * a.loops / fps:.1f}s")
    return 0

if __name__ == "__main__":
    sys.exit(main())
