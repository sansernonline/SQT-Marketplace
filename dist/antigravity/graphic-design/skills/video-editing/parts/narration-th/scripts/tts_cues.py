"""tts_cues.py — generate Thai narration audio from a script, one subtitle at a time · gives the audio file, the .srt subtitles and the slide timings in one run

Script (UTF-8):
  - 1 line = 1 subtitle · use | to break a line inside one subtitle (the voice reads it as one run)
  - a line [สไลด์ 3] (or [slide 3]) = switch to slide 3 before the next subtitle
  - blank lines and lines starting with # are skipped
Reading (--lexicon optional): .tsv, one per line: term<TAB>reading, for example Git<TAB>กิต · the voice reads the reading, the subtitle still shows the original term
Respell (--respell optional): .tsv, one per line: reading<TAB>spelling the voice reads correctly, for example คอนโทรลเลอร์<TAB>คอนโทรเล่อ · applied after the reading
  find the terms that need respelling with term_sample.py before generating a whole episode

Usage:
  python tts_cues.py ep01.txt -o out --engine windows                     # draft: the voice that comes with Windows
  python tts_cues.py ep01.txt -o out --engine edge --lexicon words.tsv    # needs pip install edge-tts
  python tts_cues.py ep01.txt -o out --engine f5 --f5-python <F5>/venv/Scripts/python.exe \\
      --f5-root <F5> --ref me.wav --ref-text "the exact words spoken in me.wav, every word"

Output: out/narration.wav (48 kHz mono) · out/narration.srt · out/cues.json (time of every subtitle + data-at of the slides)
     out/cues/ keeps the audio for each subtitle · a rerun regenerates only subtitles whose text or settings changed
"""
import argparse
import asyncio
import hashlib
import json
import re
import subprocess
import sys
import time
import wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
SR = 48000
SLIDE = re.compile(r"^\[(?:สไลด์|slide)\s*(\d+)\]$", re.I)
MIN_SUB, MAX_SUB = 0.9, 7.0  # a subtitle stays on screen 5/6–7 seconds, per the caption table of video-script


def parse_script(path):
    cues, pending = [], None
    for raw in Path(path).read_text(encoding="utf-8-sig").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        m = SLIDE.match(line)
        if m:
            pending = int(m.group(1))
            continue
        cues.append({"text": "\n".join(p.strip() for p in line.split("|")), "slide": pending})
        pending = None
    if not cues:
        sys.exit("the script has no lines to read")
    return cues


def load_lexicon(path):
    if not path:
        return []
    pairs = []
    for line in Path(path).read_text(encoding="utf-8-sig").splitlines():
        if "\t" not in line or line.startswith("#"):
            continue
        word, reading = (s.strip() for s in line.split("\t", 1))
        if word and reading and word.lower() not in ("คำ", "word"):  # skip empty rows and the table header row
            pairs.append((word, reading))
    return sorted(pairs, key=lambda p: -len(p[0]))  # longer terms first, so GitHub is not replaced as กิต+Hub


def spoken_of(text, lexicon, join=False):
    """join=True (--keep-spaces): readings merge into one word and the spaces around replaced Latin words are removed · those spaces are for human readers, but the voice pauses there"""
    s = " ".join(text.split("\n"))
    for word, reading in lexicon:
        if re.fullmatch(r"[A-Za-z0-9.+# -]+", word):  # Latin word (including multi-word terms): replace only whole words, ignore case
            pat = rf"(?<![A-Za-z0-9]){re.escape(word)}(?![A-Za-z0-9])"
            say = reading.replace(" ", "") if join else reading
            s = re.sub(rf" *{pat} *" if join else pat, lambda _m: say, s, flags=re.I)
        else:
            s = s.replace(word, reading)
    return s


DIGITS = "ศูนย์ หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า".split()
PLACES = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"]
NUMBER = re.compile(r"(?<![A-Za-z0-9.,])\d{1,3}(?:,\d{3})+(?:\.\d+)?(?![A-Za-z0-9])|(?<![A-Za-z0-9.,])\d+(?:\.\d+)?(?![A-Za-z0-9])")


def _below_million(n):
    out = ""
    for i, ch in enumerate(str(n)[::-1]):
        d = int(ch)
        if d == 0:
            continue
        if i == 0:
            out = ("เอ็ด" if d == 1 and n > 10 else DIGITS[d]) + out
        elif i == 1:
            out = ("" if d == 1 else "ยี่" if d == 2 else DIGITS[d]) + "สิบ" + out
        else:
            out = DIGITS[d] + PLACES[i] + out
    return out


def thai_int(n):
    """A whole integer as Thai words, for example 2569 → สองพันห้าร้อยหกสิบเก้า (millions and above are split and repeated)"""
    if n == 0:
        return DIGITS[0]
    hi, lo = divmod(n, 1_000_000)
    return (thai_int(hi) + "ล้าน" if hi else "") + (_below_million(lo) if lo else "")


def numbers_to_thai(s):
    """Arabic digits to Thai words before sending to the voice · a leading 0 (phone number, code) is read digit by digit · attached to Latin letters (ESP32) is left alone"""
    def one(m):
        raw = m.group(0).replace(",", "")
        whole, _, frac = raw.partition(".")
        head = "".join(DIGITS[int(c)] for c in whole) if len(whole) > 1 and whole[0] == "0" else thai_int(int(whole))
        return head + ("จุด" + "".join(DIGITS[int(c)] for c in frac) if frac else "")
    return NUMBER.sub(one, s)


def smooth(s):
    """Remove spaces between Thai letters and Thai letters, so the voice reads one sentence · a space makes the voice pause for breath"""
    return re.sub(r"(?<=[฀-๿])\s+(?=[฀-๿])", "", s)


def read_aloud(text, lexicon, respell, keep_spaces=False):
    """Text sent to the voice: reading → numbers as words → remove spaces mid-sentence → respell (respell may add spaces itself, so it goes last)
    keep_spaces: Thai-Thai spaces become short pauses · "," is a stop (presentation script with long sentences per slide · owner accepted 2026-11-26)"""
    if keep_spaces:
        s = spoken_of(numbers_to_thai(spoken_of(text, lexicon, join=True)), respell)
        return re.sub(r",(?=\S)", ", ", s).strip()
    return spoken_of(smooth(numbers_to_thai(spoken_of(text, lexicon))), respell)


EXT = {"windows": ".wav", "edge": ".mp3", "f5": ".wav"}


def synth_windows(jobs, out, voice):
    jobfile = out / "windows-jobs.json"
    jobfile.write_text(json.dumps(jobs, ensure_ascii=False), encoding="utf-8")
    subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(HERE / "windows_tts.ps1"),
                    "-Jobs", str(jobfile), "-OutDir", str(out), "-Voice", voice or ""], check=True)


def synth_edge(jobs, out, voice, rate):
    try:
        import edge_tts
    except ImportError:
        sys.exit("edge-tts is missing · install it in the project venv first: python -m pip install edge-tts")

    async def one(job):
        for attempt in range(3):  # the service sometimes answers "No audio was received" · the same text works on retry (tested 2026-10-24)
            try:
                part = out / f"{job['id']}.mp3.part"  # rename only after writing finishes · a leftover file from a failed run is not counted as done
                await edge_tts.Communicate(job["text"], voice or "th-TH-NiwatNeural", rate=rate).save(str(part))
                part.replace(out / f"{job['id']}.mp3")
                return
            except Exception as e:  # noqa: BLE001  retry on every network and service error
                err = e
                await asyncio.sleep(2 * (attempt + 1))
        sys.exit(f"edge-tts failed 3 times ({type(err).__name__}): {job['text']}")

    async def run():
        for job in jobs:
            await one(job)
    asyncio.run(run())


def synth_f5(jobs, out, a):
    if not (a.f5_python and a.f5_root and a.ref and a.ref_text):
        sys.exit("--engine f5 needs --f5-python --f5-root --ref --ref-text (the reference voice must be your own or you must have a consent letter)")
    jobfile = out / "f5-jobs.json"
    jobfile.write_text(json.dumps(jobs, ensure_ascii=False), encoding="utf-8")
    subprocess.run([a.f5_python, "-I", str(HERE / "f5_worker.py"), "--root", a.f5_root, "--ckpt", a.f5_ckpt,
                    "--jobs", str(jobfile), "--out", str(out), "--ref", a.ref, "--ref-text", a.ref_text,
                    "--nfe", str(a.nfe), "--speed", str(a.speed)], check=True)


def to_48k_trimmed(src, dst):
    # trim the silence at the head and tail of each subtitle (leaving 50 ms) so the gap between subtitles is the same for every voice engine
    trim = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05"
    part = dst.with_name(dst.name.replace(".48k.wav", ".48k.part.wav"))  # rename only after conversion finishes · a leftover file will not be reused
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", f"{trim},areverse,{trim},areverse",
                    "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", str(part)], check=True)
    part.replace(dst)


def ts(sec):
    ms = int(round(sec * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def mss(sec):
    t = round(sec, 1)  # round before splitting minutes, so 59.97 does not become 0:60.0
    return f"{int(t // 60)}:{t % 60:04.1f}"


def self_test():
    """Check the script reader, readings and timings without calling a voice engine or the network · with ffmpeg → also check the head and tail silence trim"""
    import shutil
    import tempfile
    checks = []
    with tempfile.TemporaryDirectory() as d:
        script, lex = Path(d) / "ep.txt", Path(d) / "words.tsv"
        script.write_text("# หมายเหตุ ข้าม\n[สไลด์ 2]\nสวัสดีครับ|วันนี้มาลอง Git\n\n[slide 3]\nใช้ GitHub กับ git\n", encoding="utf-8")
        lex.write_text("คำ\tคำอ่าน\nGit\tกิต\nGitHub\tกิตฮับ\n", encoding="utf-8")
        cues = parse_script(script)
        lexicon = load_lexicon(lex)
        checks += [("splits subtitles and slides", [(c["text"], c["slide"]) for c in cues]
                    == [("สวัสดีครับ\nวันนี้มาลอง Git", 2), ("ใช้ GitHub กับ git", 3)]),
                   ("skips the reading table header row · longer terms first", [w for w, _ in lexicon] == ["GitHub", "Git"]),
                   ("replaces whole words only, ignoring case", spoken_of(cues[1]["text"], lexicon) == "ใช้ กิตฮับ กับ กิต"),
                   ("respell applies after reading replacement", spoken_of(spoken_of("ใช้ GitHub", lexicon), [("กิตฮับ", "กิ๊ตฮับ")]) == "ใช้ กิ๊ตฮับ"),
                   ("years and numbers become whole words", numbers_to_thai("ปี 2569 มี 1,250,000 บาท 21 ตัว 3.5 โวลต์ เบอร์ 081 ESP32")
                    == "ปี สองพันห้าร้อยหกสิบเก้า มี หนึ่งล้านสองแสนห้าหมื่น บาท ยี่สิบเอ็ด ตัว สามจุดห้า โวลต์ เบอร์ ศูนย์แปดหนึ่ง ESP32"),
                   ("removes spaces mid Thai sentence, keeps spaces next to Latin letters", smooth("ปี สองพัน\nห้าร้อย ใช้ Git ได้") == "ปีสองพันห้าร้อยใช้ Git ได้"),
                   ("--keep-spaces: keeps Thai spaces, removes spaces around replaced words, merges readings",
                    read_aloud("ส่งผ่าน Tablet เข้าเครื่อง POS,เร็ว", [("Tablet", "แทป เล็ต"), ("POS", "พี-โอ-เอส")], [], keep_spaces=True)
                    == "ส่งผ่านแทปเล็ตเข้าเครื่องพี-โอ-เอส, เร็ว"),
                   ("time in .srt", ts(3661.5) == "01:01:01,500" and ts(0.0004) == "00:00:00,000"),
                   ("time in data-at rounds without overflowing the minute", mss(59.97) == "1:00.0" and mss(75.25) == "1:15.2")]
        if not shutil.which("ffmpeg"):
            print("skipping the head and tail silence trim: ffmpeg not found in PATH")
        else:
            src, dst = Path(d) / "pad.wav", Path(d) / "pad.48k.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono:d=0.5",
                            "-f", "lavfi", "-i", "sine=frequency=440:duration=1:sample_rate=44100",
                            "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono:d=0.5",
                            "-filter_complex", "[0][1][2]concat=n=3:v=0:a=1", str(src)], check=True)
            to_48k_trimmed(src, dst)
            with wave.open(str(dst), "rb") as w:
                sec, rate = w.getnframes() / w.getframerate(), w.getframerate()
            checks.append((f"head and tail silence trim 2.0 → {sec:.2f} seconds at {rate} Hz", rate == SR and 0.95 <= sec <= 1.2))
    for name, ok in checks:
        print(f"{name}:", "ผ่าน" if ok else "ไม่ผ่าน")
    ok = all(ok for _, ok in checks)
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main():
    if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing Thai through a pipe crashes
        sys.stdout.reconfigure(encoding="utf-8")
    if "--self-test" in sys.argv[1:]:
        sys.exit(self_test())
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("script")
    ap.add_argument("-o", "--out", required=True)
    ap.add_argument("--engine", choices=["windows", "edge", "f5"], required=True)
    ap.add_argument("--self-test", action="store_true", help="test itself, no audio is generated and no network is used")
    ap.add_argument("--voice", default="", help="windows: part of the voice name (Pattara) · edge: th-TH-NiwatNeural or th-TH-PremwadeeNeural")
    ap.add_argument("--rate", default="+0%", help="edge: speed, for example -10%%")
    ap.add_argument("--lexicon")
    ap.add_argument("--respell", help="reading<TAB>spelling that makes the voice read it correctly · applied after --lexicon")
    ap.add_argument("--keep-spaces", action="store_true",
                    help="presentation script: Thai spaces become short pauses, put , where a stop is wanted · without it = Thai spaces are removed (podcast)")
    # these 4 defaults are not measured · adjust to the pace of the work
    ap.add_argument("--gap", type=float, default=0.25, help="silence between subtitles (seconds), default not measured")
    ap.add_argument("--slide-gap", type=float, default=0.6, help="silence before a subtitle that changes slide, default not measured")
    ap.add_argument("--lead", type=float, default=0.3, help="silence before the first subtitle (seconds), default not measured")
    ap.add_argument("--tail", type=float, default=0.8, help="silence after the last subtitle (seconds), default not measured")
    ap.add_argument("--f5-python")
    ap.add_argument("--f5-root")
    ap.add_argument("--f5-ckpt", default="hf://VIZINTZOR/F5-TTS-THAI/model_1000000.pt")
    ap.add_argument("--ref")
    ap.add_argument("--ref-text")
    ap.add_argument("--nfe", type=int, default=32)
    ap.add_argument("--speed", type=float, default=1.0)
    a = ap.parse_args()

    out = Path(a.out)
    cache = out / "cues"
    cache.mkdir(parents=True, exist_ok=True)
    cues = parse_script(a.script)
    lexicon, respell = load_lexicon(a.lexicon), load_lexicon(a.respell)
    setting = {"windows": a.voice, "edge": f"{a.voice}|{a.rate}", "f5": f"{a.ref}|{a.ref_text}|{a.nfe}|{a.speed}|{a.f5_ckpt}"}[a.engine]
    for c in cues:
        c["spoken"] = read_aloud(c["text"], lexicon, respell, a.keep_spaces)
        c["id"] = hashlib.sha1(f"{a.engine}|{setting}|{c['spoken']}".encode()).hexdigest()[:12]

    # reused for both converted files and raw files finished before the job failed (F5 on CPU is slow, do not restart the whole episode)
    raw = lambda i: cache / f"{i}{EXT[a.engine]}"  # noqa: E731
    pending = list({c["id"]: c for c in cues if not (cache / f"{c['id']}.48k.wav").exists()}.values())
    todo = [{"id": c["id"], "text": c["spoken"]} for c in pending if not (raw(c["id"]).exists() and raw(c["id"]).stat().st_size)]
    t0 = time.time()
    if todo:
        {"windows": lambda: synth_windows(todo, cache, a.voice),
         "edge": lambda: synth_edge(todo, cache, a.voice, a.rate),
         "f5": lambda: synth_f5(todo, cache, a)}[a.engine]()
    for c in pending:
        if not (raw(c["id"]).exists() and raw(c["id"]).stat().st_size):
            sys.exit(f"no audio for subtitle: {c['text']}")
        to_48k_trimmed(raw(c["id"]), cache / f"{c['id']}.48k.wav")
    made = time.time() - t0

    t, pcm, slides = a.lead, bytearray(int(round(a.lead * SR)) * 2), [{"slide": 1, "at": 0.0}]
    for i, c in enumerate(cues):
        if i:
            gap = a.slide_gap if c["slide"] else a.gap
            if c["slide"]:
                slides.append({"slide": c["slide"], "at": round(t + gap / 2, 2)})
            pcm += bytes(int(round(gap * SR)) * 2)
            t += gap
        elif c["slide"] and c["slide"] != 1:
            slides[0]["slide"] = c["slide"]
        with wave.open(str(cache / f"{c['id']}.48k.wav"), "rb") as w:
            frames = w.readframes(w.getnframes())
        c["start"], c["end"] = round(t, 3), round(t + len(frames) / 2 / SR, 3)
        pcm += frames
        t = c["end"]
    pcm += bytes(int(round(a.tail * SR)) * 2)
    total = len(pcm) / 2 / SR
    with wave.open(str(out / "narration.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(pcm))

    lines, long_cues = [], []
    for i, c in enumerate(cues):
        nxt = cues[i + 1]["start"] - 0.05 if i + 1 < len(cues) else total
        sub_end = min(max(c["end"], c["start"] + MIN_SUB), nxt)
        if c["end"] - c["start"] > MAX_SUB:
            long_cues.append(i + 1)
        lines += [str(i + 1), f"{ts(c['start'])} --> {ts(sub_end)}", c["text"], ""]
    (out / "narration.srt").write_text("\n".join(lines), encoding="utf-8")
    for s in slides:
        s["data_at"] = mss(s["at"])
    (out / "cues.json").write_text(json.dumps({"engine": a.engine, "total": round(total, 3), "slides": slides,
                                               "cues": [{k: c[k] for k in ("text", "spoken", "start", "end", "slide")} for c in cues]},
                                              ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"{len(cues)} subtitles · regenerated {len(todo)} · reused {len(cues) - len(todo)} · {made:.1f} seconds · total audio {total:.2f} seconds")
    print("data-at: " + " · ".join(f"slide {s['slide']}={s['data_at']}" for s in slides))
    if long_cues:
        print(f"subtitles longer than {MAX_SUB:.0f} seconds: {long_cues} · break the lines in the script and rerun")


if __name__ == "__main__":
    main()
