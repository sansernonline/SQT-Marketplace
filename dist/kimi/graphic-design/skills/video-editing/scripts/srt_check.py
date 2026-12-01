"""srt_check.py — check a Thai .srt subtitle file before embedding or uploading

    python srt_check.py episode.srt
    python srt_check.py episode.srt --max-chars 35 --max-cps 17 --self-test

Checks: UTF-8 · sequence numbers · time format · start before end · no overlap · time on screen 5/6–7 seconds · at most 2 lines
· at most 35 characters per line and reading speed at most 17 characters per second (tone marks and upper/lower vowels are not counted)
· punctuation in speech: no ending period · no ? or dash · "..." must be a single …
Numbers follow the table "Caption and on-screen text rules" of the video-script skill (Netflix Thai Timed Text Style Guide)
Standard Python only · exit 1 when a problem is found
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

TIME = re.compile(r"^(\d{2}):(\d{2}):(\d{2}),(\d{3}) --> (\d{2}):(\d{2}):(\d{2}),(\d{3})$")
# upper vowels, lower vowels, tone marks and other marks that stack on another character take no width in the line
STACKED = set("ัิีึืฺุู็่้๊๋์ํ๎")


def width(text: str) -> int:
    return sum(1 for ch in text if ch not in STACKED)


def seconds(h, m, s, ms) -> float:
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000


def check(text: str, max_chars: int, max_cps: float, min_dur: float, max_dur: float) -> list[str]:
    problems, prev_end = [], 0.0
    blocks = [b for b in re.split(r"\n\s*\n", text.replace("\r\n", "\n").strip()) if b.strip()]
    for n, block in enumerate(blocks, 1):
        lines = block.split("\n")
        where = f"subtitle {n}"
        if lines[0].strip() != str(n):
            problems.append(f"{where}: sequence number is '{lines[0].strip()}' should be {n}")
        m = TIME.match(lines[1].strip()) if len(lines) > 1 else None
        if not m:
            problems.append(f"{where}: time line is not in the format 00:00:00,000 --> 00:00:00,000")
            continue
        start, end = seconds(*m.groups()[:4]), seconds(*m.groups()[4:])
        body = [l for l in lines[2:] if l.strip()]
        dur = end - start
        if end <= start:
            problems.append(f"{where}: end time is not after start time")
        if start < prev_end:
            problems.append(f"{where}: starts before the previous subtitle ends ({start:.3f} < {prev_end:.3f})")
        if dur < min_dur:
            problems.append(f"{where}: on screen {dur:.2f} seconds, shorter than {min_dur:.2f}")
        if dur > max_dur:
            problems.append(f"{where}: on screen {dur:.2f} seconds, longer than {max_dur:.0f}")
        if not body:
            problems.append(f"{where}: no text")
        if len(body) > 2:
            problems.append(f"{where}: {len(body)} lines, over 2")
        for line in body:
            if width(line) > max_chars:
                problems.append(f"{where}: line is {width(line)} characters long, over {max_chars} · '{line}'")
            if line.rstrip().endswith("."):
                problems.append(f"{where}: sentence ends with a period · '{line}'")
            if re.search(r"[?]|\s[-–—]\s|^[-–—]", line):
                problems.append(f"{where}: has ? or dash in the speech · '{line}'")
            if "..." in line:
                problems.append(f"{where}: uses ... , change it to a single …")
        if dur > 0 and body:
            cps = sum(width(l) for l in body) / dur
            if cps > max_cps:
                problems.append(f"{where}: reads {cps:.1f} characters per second, over {max_cps:g} — split the subtitle or cut words")
        prev_end = max(prev_end, end)
    return problems


def self_test() -> int:
    good = ("1\n00:00:00,500 --> 00:00:02,800\nสวัสดีครับ วันนี้มาลองฝังซับไทย\n\n"
            "2\n00:00:03,000 --> 00:00:06,500\nผู้ใหญ่ใจดี น้ำแข็งใส ก๋วยเตี๋ยว\nบรรทัดที่สอง ติ๊กต่อก\n")
    bad = ("1\n00:00:00,000 --> 00:00:00,400\nสั้นเกินไปนะครับ.\n\n"
           "3\n00:00:00,300 --> 00:00:09,000\nทับซับก่อนหน้าและนานเกิน 7 วินาที ใช่ไหม?\nบรรทัด 2\nบรรทัด 3\n")
    ok_good = check(good, 35, 17, 5 / 6, 7) == []
    found = check(bad, 35, 17, 5 / 6, 7)
    want = ["shorter than", "ends with a period", "sequence number", "starts before", "longer than", "over 2", "? or dash"]
    missed = [w for w in want if not any(w in p for p in found)]
    print("good input raises no finding:", "ผ่าน" if ok_good else check(good, 35, 17, 5 / 6, 7))
    print("bad input caught:", len(found), "findings · missed:", missed or "-")
    print("width of 'ก๋วยเตี๋ยว' =", width("ก๋วยเตี๋ยว"), "(expected 7)")
    ok = ok_good and not missed and width("ก๋วยเตี๋ยว") == 7
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("srt", type=Path, nargs="?")
    ap.add_argument("--max-chars", type=int, default=35)
    ap.add_argument("--max-cps", type=float, default=17)
    ap.add_argument("--min-dur", type=float, default=5 / 6)
    ap.add_argument("--max-dur", type=float, default=7)
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.srt:
        sys.exit("give the path of an .srt file")
    raw = a.srt.read_bytes()
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        sys.exit("file is not UTF-8 — save it again as UTF-8 first (YouTube and libass read UTF-8)")
    problems = check(text, a.max_chars, a.max_cps, a.min_dur, a.max_dur)
    for p in problems:
        print(p)
    print(f"{a.srt.name}: {'ผ่าน' if not problems else f'found {len(problems)} findings'}")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
