#!/usr/bin/env python3
"""Mix voice + background music with high-pass voice cleanup, FFmpeg sidechaincompress
ducking, and two-pass linear loudnorm (ITU-R BS.1770 / EBU R128). Pure Python stdlib.

Usage:
  python -I audio_mix_duck.py voice.wav music.mp3 -o final.wav --target -14 --tp -1.0
  python -I audio_mix_duck.py voice.wav music.mp3 -o final.wav --dry-run
  python -I audio_mix_duck.py --self-test
"""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

JSON_BLOCK_RE = re.compile(r"\{[^{}]*\"input_i\"[^{}]*\}", re.S)


def build_duck_cmd(voice, music, mix_out, bed_db=-16, threshold=0.03, ratio=8, attack=20, release=500):
    fc = (
        f"[1:a]highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=10:release=120,asplit=2[sc][vox];"
        f"[0:a]volume={bed_db}dB[bed];"
        f"[bed][sc]sidechaincompress=threshold={threshold}:ratio={ratio}:attack={attack}:release={release}[duck];"
        f"[duck][vox]amix=inputs=2:normalize=0[a]"
    )
    return [
        "ffmpeg", "-y", "-i", str(music), "-i", str(voice),
        "-filter_complex", fc, "-map", "[a]", "-c:a", "pcm_s16le", "-ar", "48000", str(mix_out),
    ]


def build_loudnorm_pass1(in_wav, target=-14.0, tp=-1.0, lra=11.0):
    return [
        "ffmpeg", "-i", str(in_wav),
        "-af", f"loudnorm=I={target}:TP={tp}:LRA={lra}:print_format=json",
        "-f", "null", "-",
    ]


def build_loudnorm_pass2(in_wav, out_wav, m, target=-14.0, tp=-1.0, lra=11.0):
    af = (
        f"loudnorm=I={target}:TP={tp}:LRA={lra}:"
        f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
        f"offset={m['target_offset']}:linear=true"
    )
    return ["ffmpeg", "-y", "-i", str(in_wav), "-af", af, "-ar", "48000", str(out_wav)]


def parse_loudnorm_json(stderr_text):
    m = JSON_BLOCK_RE.search(stderr_text)
    if not m:
        raise ValueError("could not find loudnorm JSON block in ffmpeg stderr")
    return json.loads(m.group(0))


def self_test():
    cmd = build_duck_cmd("voice.wav", "music.mp3", "mix.wav")
    assert "sidechaincompress" in " ".join(cmd) and "highpass=f=80" in " ".join(cmd)
    fake_stderr = 'log...\n{"input_i":"-21.5","input_tp":"-2.1","input_lra":"7.4","input_thresh":"-32.0","target_offset":"0.1"}\n'
    parsed = parse_loudnorm_json(fake_stderr)
    p2 = build_loudnorm_pass2("mix.wav", "out.wav", parsed, target=-14.0, tp=-1.0)
    assert "measured_I=-21.5" in " ".join(p2) and "linear=true" in " ".join(p2)
    print("audio_mix_duck self-test passed")


def main():
    ap = argparse.ArgumentParser(description="Clean voice, duck music, and two-pass loudnorm master.")
    ap.add_argument("voice", nargs="?")
    ap.add_argument("music", nargs="?")
    ap.add_argument("-o", "--out", default="master.wav")
    ap.add_argument("--target", type=float, default=-14.0, help="Integrated LUFS target (-14 YouTube/Spotify, -16 Apple Podcasts)")
    ap.add_argument("--tp", type=float, default=-1.0, help="True peak ceiling in dBTP")
    ap.add_argument("--lra", type=float, default=11.0)
    ap.add_argument("--bed-db", type=float, default=-16.0)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        self_test()
        return
    if not args.voice or not args.music:
        ap.error("provide voice and music file paths, or --self-test")
    out_p = Path(args.out)
    tmp_mix = out_p.with_name(out_p.stem + ".rawmix.wav")
    c_duck = build_duck_cmd(args.voice, args.music, tmp_mix, bed_db=args.bed_db)
    c_p1 = build_loudnorm_pass1(tmp_mix, target=args.target, tp=args.tp, lra=args.lra)
    if args.dry_run:
        print("STEP 1 (clean + duck):", " ".join(c_duck))
        print("STEP 2 (measure):", " ".join(c_p1))
        print("STEP 3 (two-pass linear loudnorm): constructed from Step 2 JSON")
        return
    subprocess.run(c_duck, check=True)
    p1 = subprocess.run(c_p1, capture_output=True, text=True, check=True)
    metrics = parse_loudnorm_json(p1.stderr)
    c_p2 = build_loudnorm_pass2(tmp_mix, out_p, metrics, target=args.target, tp=args.tp, lra=args.lra)
    subprocess.run(c_p2, check=True)
    tmp_mix.unlink(missing_ok=True)
    print(f"Mastered {out_p} (measured_I={metrics['input_i']} -> target={args.target} LUFS, TP={args.tp} dBTP)")


if __name__ == "__main__":
    main()
