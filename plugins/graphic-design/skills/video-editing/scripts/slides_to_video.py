"""slides_to_video.py — join slide images with narration audio into a video, following each slide's data-at time

    python slides_to_video.py deck.html frames/ narration.wav -o episode.mp4
    python slides_to_video.py deck.html frames/ narration.wav -o episode.mp4 --check   # print the timing table only

- deck.html  a deck already built from html-slide-deck · every <section class="slide"> has data-at="m:ss" = the time that slide should be reached
- frames/    images p01.png p02.png … from check_deck.py (1920×1080), as many as there are slides
- slide n shows from its own data-at to the data-at of the next slide · the last slide shows until the audio ends
Standard Python only + ffmpeg/ffprobe in PATH
"""
from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path

from outguard import expect_refusal, refuse_overwrite

SECTION = re.compile(r"<section\b([^>]*)>", re.I)
ATTR = re.compile(r'([\w-]+)\s*=\s*"([^"]*)"')


def slide_starts(deck: Path) -> list[float]:
    """Start time of every slide in file order (seconds)"""
    starts = []
    for tag in SECTION.finditer(deck.read_text(encoding="utf-8")):
        attrs = dict(ATTR.findall(tag.group(1)))
        if "slide" not in attrs.get("class", "").split():
            continue
        at = attrs.get("data-at")
        if at is None:
            sys.exit(f"slide number {len(starts) + 1} has no data-at — put a time on every slide first")
        parts = [float(p) for p in at.split(":")]
        starts.append(sum(v * 60 ** i for i, v in enumerate(reversed(parts))))
    if not starts:
        sys.exit("no <section class=\"slide\"> found in the file — use the built file, not the content file")
    bad = [i + 1 for i in range(1, len(starts)) if starts[i] <= starts[i - 1]]
    if bad:
        sys.exit(f"data-at must increase on every slide · offending slides: {bad}")
    return starts


def media_seconds(path: Path) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def self_test() -> int:
    """Check the data-at reader with a sample deck · with ffmpeg → build a 2-slide video from solid-color images and 3 seconds of audio, then measure its length"""
    import shutil
    import tempfile
    checks = []
    with tempfile.TemporaryDirectory() as d:
        deck = Path(d) / "deck.html"
        deck.write_text('<section class="cover"></section><section class="slide" data-at="0:00"></section>\n'
                        '<section data-at="1:05.5" class="slide wide"></section>', encoding="utf-8")
        checks.append(("reads data-at and skips sections that are not slides", slide_starts(deck) == [0.0, 65.5]))
        deck.write_text('<section class="slide" data-at="0:10"></section><section class="slide" data-at="0:05"></section>',
                        encoding="utf-8")
        try:
            slide_starts(deck)
            checks.append(("rejects a decreasing data-at", False))
        except SystemExit:
            checks.append(("rejects a decreasing data-at", True))
        if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
            print("skipping the real video build: ffmpeg/ffprobe not found in PATH")
        else:
            deck.write_text('<section class="slide" data-at="0:00"></section><section class="slide" data-at="0:01.5"></section>',
                            encoding="utf-8")
            frames, audio, out = Path(d) / "frames", Path(d) / "voice.wav", Path(d) / "ep.mp4"
            frames.mkdir()
            run = ["ffmpeg", "-v", "error", "-y", "-f", "lavfi"]
            for n, colour in ((1, "navy"), (2, "white")):
                subprocess.run([*run, "-i", f"color=c={colour}:s=320x180", "-frames:v", "1",
                                str(frames / f"p{n:02d}.png")], check=True)
            subprocess.run([*run, "-i", "sine=frequency=440:duration=3", str(audio)], check=True)
            r = subprocess.run([sys.executable, __file__, str(deck), str(frames), str(audio), "-o", str(out)],
                               capture_output=True, text=True, encoding="utf-8", errors="replace")
            sec = media_seconds(out) if out.exists() else 0.0
            checks.append((f"builds a real video of {sec:.2f} seconds (audio 3.00)", r.returncode == 0 and abs(sec - 3.0) < 0.15))
            checks.append(("does not overwrite an existing file", expect_refusal(Path(__file__), [str(deck), str(frames), str(audio), "-o", str(out)], out)))
    for name, ok in checks:
        print(f"{name}:", "ผ่าน" if ok else "ไม่ผ่าน")
    ok = all(ok for _, ok in checks)
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    if "--self-test" in sys.argv[1:]:
        sys.exit(self_test())
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("deck", type=Path)
    ap.add_argument("frames", type=Path)
    ap.add_argument("audio", type=Path)
    ap.add_argument("-o", "--out", type=Path, default=Path("episode.mp4"))
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--force", action="store_true", help="overwrite an existing output file (without it = refuse)")
    ap.add_argument("--check", action="store_true", help="print the timing table and stop, no video is built")
    ap.add_argument("--self-test", action="store_true", help="test itself (without ffmpeg the real video build is skipped)")
    a = ap.parse_args()
    if not a.check:
        refuse_overwrite(a.out, a.force)

    starts = slide_starts(a.deck)
    frames = sorted(a.frames.glob("p[0-9][0-9].png"))
    if len(frames) != len(starts):
        sys.exit(f"{len(starts)} slides but {len(frames)} image files — rerun check_deck.py on the same deck")
    total = media_seconds(a.audio)
    if starts[-1] >= total:
        sys.exit(f"the last slide starts at {starts[-1]:.1f} seconds but the audio is only {total:.1f} seconds long — fix data-at or the audio")
    ends = starts[1:] + [total]
    if starts[0] > 0:
        print(f"the first slide starts at {starts[0]:.1f} seconds · make the first slide appear from second 0 instead")
        starts[0] = 0.0
    print("slide | start | length (seconds)")
    for n, (s, e) in enumerate(zip(starts, ends), 1):
        print(f"{n:>4} | {s:>6.1f} | {e - s:>6.1f}")
    print(f"total {total:.1f} seconds")
    if a.check:
        return

    listing = a.out.with_suffix(".frames.txt")
    lines = []
    for f, s, e in zip(frames, starts, ends):
        lines += [f"file '{f.resolve().as_posix()}'", f"duration {e - s:.3f}"]
    lines.append(f"file '{frames[-1].resolve().as_posix()}'")  # the concat demuxer uses the duration of the last slide when a duplicate file is appended
    listing.write_text("\n".join(lines) + "\n", encoding="utf-8")
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", *(["-y"] if a.force else []),
           "-f", "concat", "-safe", "0", "-i", str(listing), "-i", str(a.audio),
           "-vf", f"fps={a.fps},format=yuv420p", "-c:v", "libx264", "-tune", "stillimage", "-crf", "20",
           # -t cuts at exactly the audio length · -shortest alone leaves about 1–2 seconds of extra picture when a filter is used
           "-c:a", "aac", "-b:a", "192k", "-t", f"{total:.3f}", "-movflags", "+faststart", str(a.out)]
    subprocess.run(cmd, check=True)
    listing.unlink()
    print(f"wrote {a.out} · length {media_seconds(a.out):.2f} seconds (audio {total:.2f})")


if __name__ == "__main__":
    main()
