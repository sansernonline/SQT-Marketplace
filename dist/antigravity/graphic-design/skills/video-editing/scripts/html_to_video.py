"""html_to_video.py — render an animated HTML page to MP4, frame by frame, plus a storyboard sheet

The page must define window.seek(t) that sets everything on screen for time t in seconds, with no timers
of its own; the script calls seek(n / fps) for each frame and screenshots it, so the result is exact and
the same on every run. Picture only: add sound afterwards with ffmpeg (-map 0:v -map 1:a).

    python html_to_video.py compose.html -o clip.mp4 --seconds 10
    python html_to_video.py compose.html -o clip.mp4 --seconds 10 --size 1920x1080 --fps 30 --storyboard 1.2,3.4,5.9
    python html_to_video.py --self-test

Needs Playwright (python -m pip install playwright · python -m playwright install chromium) and ffmpeg.
Web fonts load over the network; wait is built in (document.fonts.ready).
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from outguard import expect_refusal, refuse_overwrite

WAIT_IMAGES = "Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))"


def parse_size(text: str) -> tuple[int, int]:
    w, h = text.lower().split("x")
    return int(w), int(h)


def render(html: Path, out: Path, seconds: float, size: tuple[int, int], fps: int) -> int:
    from playwright.sync_api import sync_playwright

    frames = round(seconds * fps)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={"width": size[0], "height": size[1]})
        page.goto(html.resolve().as_uri())
        page.evaluate("document.fonts.ready")
        page.evaluate(WAIT_IMAGES)
        # check before ffmpeg starts, so a bad page never touches the output file
        if not page.evaluate("typeof window.seek === 'function'"):
            browser.close()
            sys.exit(f"{html} has no window.seek(t) · add one that sets the whole picture for time t")
        ffmpeg = subprocess.Popen(
            ["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(fps), "-i", "-",
             "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p",
             "-movflags", "+faststart", str(out)],
            stdin=subprocess.PIPE,
        )
        for n in range(frames):
            page.evaluate("t => window.seek(t)", n / fps)
            ffmpeg.stdin.write(page.screenshot(type="png"))
        browser.close()
    ffmpeg.stdin.close()
    if ffmpeg.wait() != 0:
        sys.exit("ffmpeg failed while encoding")
    return frames


def storyboard(video: Path, times: list[float], fps: int, sheet: Path) -> None:
    """One still per time, side by side, each 432 px wide · read it as stills before calling the motion done"""
    pick = "+".join(f"eq(n\\,{round(t * fps)})" for t in times)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(video),
                    "-vf", f"select='{pick}',scale=432:-1,tile={len(times)}x1",
                    "-frames:v", "1", "-q:v", "3", str(sheet)], check=True)


def probe(video: Path) -> str:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_frames",
                        "-show_entries", "stream=width,height,nb_read_frames:format=duration",
                        "-of", "csv=p=0", str(video)], capture_output=True, text=True, check=True)
    return " ".join(r.stdout.split())


TEST_PAGE = """<!DOCTYPE html><html><body style="margin:0;background:#000">
<div id="box" style="position:absolute;top:20px;width:40px;height:40px;background:#fff"></div>
<script>window.seek = t => { document.getElementById('box').style.left = (t * 100) + 'px'; };</script>
</body></html>"""


def self_test() -> int:
    ok = True

    def expect(name, cond):
        nonlocal ok
        ok &= bool(cond)
        print(f"{name}:", "ผ่าน" if cond else "ไม่ผ่าน")

    expect("reads 1080x1920", parse_size("1080x1920") == (1080, 1920))
    with tempfile.TemporaryDirectory() as d:
        out = Path(d) / "a.mp4"
        expect("refuses to overwrite an existing output", expect_refusal(Path(__file__), [__file__, "-o", str(out), "--seconds", "1"], out))
        if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
            print("ffmpeg not found: skipped the real render")
            return 0 if ok else 1
        try:
            import playwright  # noqa: F401
        except ImportError:
            print("playwright not installed: skipped the real render")
            return 0 if ok else 1
        page, out = Path(d) / "t.html", Path(d) / "t.mp4"
        page.write_text(TEST_PAGE, encoding="utf-8")
        frames = render(page, out, 1.0, (320, 180), 10)
        info = probe(out).split(",")
        expect("renders 10 frames for 1 s at 10 fps", frames == 10 and info[2].split()[0] == "10")
        expect("output is 320x180", info[:2] == ["320", "180"])
        sheet = Path(d) / "s.jpg"
        storyboard(out, [0.0, 0.5, 0.9], 10, sheet)
        expect("storyboard sheet written", sheet.exists() and sheet.stat().st_size > 0)
    return 0 if ok else 1


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html", nargs="?", type=Path)
    ap.add_argument("-o", "--out", type=Path)
    ap.add_argument("--seconds", type=float)
    ap.add_argument("--size", default="1080x1920", help="WIDTHxHEIGHT, default 1080x1920 (9:16)")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--storyboard", help="times in seconds, comma separated · writes <out>-storyboard.jpg")
    ap.add_argument("--force", action="store_true", help="overwrite an existing output")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not (a.html and a.out) or a.seconds is None or a.seconds <= 0:
        sys.exit("give the HTML page, -o out.mp4 and --seconds above 0 · see --help")
    if not a.html.exists():
        sys.exit(f"{a.html} not found")
    refuse_overwrite(a.out, a.force)
    render(a.html, a.out, a.seconds, parse_size(a.size), a.fps)
    print(probe(a.out), "(width,height,frames duration)")
    if a.storyboard:
        sheet = a.out.with_name(a.out.stem + "-storyboard.jpg")
        storyboard(a.out, [float(x) for x in a.storyboard.split(",")], a.fps, sheet)
        print("storyboard:", sheet)


if __name__ == "__main__":
    main()
