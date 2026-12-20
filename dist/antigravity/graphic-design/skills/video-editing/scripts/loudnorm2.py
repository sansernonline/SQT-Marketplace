"""loudnorm2.py — adjust the loudness of a whole audio file in 2 passes (EBU R128) with ffmpeg loudnorm

    python loudnorm2.py in.wav out.wav --target -16 --tp -1.5 --lra 11
    python loudnorm2.py in.mp4 out.mp4 --target -14          # video file: copy the picture as-is, re-encode the audio to AAC
    python loudnorm2.py in.wav --measure                    # measure only, write no file

Pass 1 measures · pass 2 feeds the measured values back in · the "Normalization Type" line shows the outcome:
Linear = raise or lower the whole file by the same amount (does not squash loud and quiet parts) · Dynamic = ffmpeg squashes loud and quiet parts to reach the target
Standard Python only + ffmpeg in PATH
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

from outguard import expect_refusal, refuse_overwrite

VIDEO_EXT = {".mp4", ".mov", ".mkv", ".m4v", ".webm"}


def ffmpeg(args: list[str]) -> str:
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args], capture_output=True, text=True,
                       encoding="utf-8", errors="replace")
    if r.returncode != 0:
        sys.exit(r.stderr[-2000:])
    return r.stderr


def measure(src: Path, target: float, tp: float, lra: float) -> dict:
    err = ffmpeg(["-i", str(src), "-af", f"loudnorm=I={target}:TP={tp}:LRA={lra}:print_format=json", "-f", "null", "-"])
    return parse_json(err)


def parse_json(stderr: str) -> dict:
    """Pull the last JSON block that loudnorm prints at the end of stderr"""
    return json.loads(stderr[stderr.rindex("{"):stderr.rindex("}") + 1])


def self_test() -> int:
    """Check the JSON reader with sample text · with ffmpeg → build 3 s of audio, adjust it to -16 LUFS, then measure again"""
    import shutil
    import tempfile
    sample = ('[Parsed_loudnorm_0 @ 0x1] \n{\n\t"input_i" : "-27.31",\n\t"input_tp" : "-9.02",\n'
              '\t"input_lra" : "0.00",\n\t"input_thresh" : "-37.31",\n\t"target_offset" : "0.12"\n}\n')
    m = parse_json(sample)
    ok = m["input_i"] == "-27.31" and m["target_offset"] == "0.12"
    print("read loudnorm JSON:", "ผ่าน" if ok else f"ไม่ผ่าน got {m}")
    if not shutil.which("ffmpeg"):
        print("skipping the real audio measurement: ffmpeg not found in PATH")
    else:
        with tempfile.TemporaryDirectory() as d:
            src, out = Path(d) / "quiet.wav", Path(d) / "norm.wav"
            ffmpeg(["-loglevel", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=440:duration=3",
                    "-af", "volume=-20dB", str(src)])
            first = measure(src, -16.0, -1.5, 11.0)
            af = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={first['input_i']}:measured_TP={first['input_tp']}:"
                  f"measured_LRA={first['input_lra']}:measured_thresh={first['input_thresh']}:"
                  f"offset={first['target_offset']}:linear=true")
            ffmpeg(["-y", "-i", str(src), "-af", af, "-ar", "48000", str(out)])
            after = float(measure(out, -16.0, -1.5, 11.0)["input_i"])
            hit = abs(after - -16.0) <= 1.0
            print(f"real adjustment with ffmpeg: before {first['input_i']} → after {after:.1f} LUFS (target -16 ±1):",
                  "ผ่าน" if hit else "ไม่ผ่าน")
            ok = ok and hit
            held = expect_refusal(Path(__file__), [str(src), str(out)], out)
            print("does not overwrite an existing file:", "ผ่าน" if held else "ไม่ผ่าน")
            ok = ok and held
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("src", type=Path, nargs="?")
    ap.add_argument("out", type=Path, nargs="?")
    ap.add_argument("--target", type=float, default=-16.0, help="target integrated loudness in LUFS (default -16)")
    ap.add_argument("--tp", type=float, default=-1.5, help="true peak ceiling in dBTP (default -1.5)")
    ap.add_argument("--lra", type=float, default=11.0, help="target loudness range in LU (default 11)")
    ap.add_argument("--measure", action="store_true", help="measure only")
    ap.add_argument("--force", action="store_true", help="overwrite an existing output file (without it = refuse)")
    ap.add_argument("--self-test", action="store_true", help="test itself (without ffmpeg the real audio measurement is skipped)")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.src:
        sys.exit("give the path of an audio or video file")
    if not a.measure:
        refuse_overwrite(a.out, a.force)  # before the first measurement, so no time is wasted before failing

    m = measure(a.src, a.target, a.tp, a.lra)
    print(f"measured: {m['input_i']} LUFS · true peak {m['input_tp']} dBTP · LRA {m['input_lra']} LU")
    if a.measure:
        return
    if a.out is None:
        sys.exit("give the output file name, or use --measure")
    af = (f"loudnorm=I={a.target}:TP={a.tp}:LRA={a.lra}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:"
          "linear=true:print_format=summary")
    codec = ["-c:v", "copy", "-c:a", "aac", "-b:a", "192k"] if a.src.suffix.lower() in VIDEO_EXT else []
    err = ffmpeg([*(["-y"] if a.force else []), "-i", str(a.src), "-af", af, "-ar", "48000", *codec, str(a.out)])
    for line in err.splitlines():
        if line.strip().startswith(("Output Integrated", "Output True Peak", "Normalization Type")):
            print(line.strip())


if __name__ == "__main__":
    main()
