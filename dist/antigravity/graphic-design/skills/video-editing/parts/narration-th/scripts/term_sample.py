"""term_sample.py — listen to the reading of every term before generating a whole episode: reads one term at a time like "1, คอนโทรเล่อ" and gives 1 male audio file, 1 female audio file and a numbered list

The listener notes the numbers of terms that sound wrong, then opens term-sample-list.md to see what reading that term sent to the voice · fix it in --respell and rerun, only changed terms are regenerated

Usage (needs pip install edge-tts and ffmpeg):
  python term_sample.py --lexicon words.tsv -o terms                                  # every term in the reading file
  python term_sample.py --lexicon words.tsv --respell respell.tsv --script ep01.txt -o terms   # only terms that appear in the script

Output: terms/term-sample-male.mp3 · terms/term-sample-female.mp3 · terms/term-sample-list.md · terms/cache/ (audio per term)
"""
import argparse
import asyncio
import hashlib
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tts_cues import load_lexicon, spoken_of  # noqa: E402

# speeds the user listened to and chose (2026-11-09 · 338 terms): +10%/+8% too fast · +0%/-2% every term is easy to follow
VOICES = {"male": ("th-TH-NiwatNeural", "+0%"), "female": ("th-TH-PremwadeeNeural", "-2%")}
GAP = 0.7  # seconds between terms, enough to note the number


def pick_terms(lexicon, respell, script_text=None):
    """Return [(written term, text sent to the voice to read)] · with a script → only terms that appear"""
    base = None if script_text is None else spoken_of(script_text, [])  # spoken_of turns line breaks into spaces · compare only after conversion
    terms = []
    for word, reading in lexicon:
        if base is None or spoken_of(base, [(word, "\0")]) != base:
            terms.append((word, spoken_of(reading, respell)))
    return terms


async def say(text, voice, rate, path, sem):
    import edge_tts
    if path.exists():
        return True
    part = path.with_suffix(".part")  # rename only after writing finishes and the file is not empty · an empty file from a failed run is not counted as done
    async with sem:
        for k in range(6):  # the service sometimes answers "No audio was received" (3 of 676 terms on 2026-11-09) · retrying works
            try:
                await edge_tts.Communicate(text, voice, rate=rate).save(str(part))
                if part.stat().st_size:
                    part.replace(path)
                    return True
            except Exception:  # noqa: BLE001  retry on every network and service error
                pass
            await asyncio.sleep(3 * (k + 1))
    print("could not generate:", text)
    return False


def build(terms, out, voices):
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        sys.exit("edge-tts is missing · install it in the project venv first: python -m pip install edge-tts")
    cache = out / "cache"
    cache.mkdir(parents=True, exist_ok=True)
    files = {who: [cache / (hashlib.sha1(f"{v}|{r}|{n}, {sp}".encode()).hexdigest()[:12] + ".mp3")
                   for n, (_, sp) in enumerate(terms, 1)] for who, (v, r) in voices.items()}

    async def run():
        sem = asyncio.Semaphore(2)  # 2 terms at a time · more than this and the service refuses more often (not measured)
        jobs = [say(f"{n}, {sp}", v, r, files[who][n - 1], sem)
                for who, (v, r) in voices.items() for n, (_, sp) in enumerate(terms, 1)]
        return await asyncio.gather(*jobs)
    if not all(asyncio.run(run())):
        sys.exit("some terms have no audio yet · rerun the same command, only the missing terms will be generated")

    gap = cache / "gap.mp3"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
                    "-t", str(GAP), "-c:a", "libmp3lame", "-b:a", "48k", str(gap)], check=True)
    for who, paths in files.items():
        listing = cache / f"{who}.txt"
        listing.write_text("".join(f"file '{p.as_posix()}'\nfile '{gap.as_posix()}'\n" for p in paths), encoding="utf-8")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(listing),
                        "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k",
                        str(out / f"term-sample-{who}.mp3")], check=True)
    (out / "term-sample-list.md").write_text(
        "| # | คำเขียน | คำที่ส่งให้เสียงอ่าน |\n|---|---|---|\n"
        + "".join(f"| {n} | {w} | {sp} |\n" for n, (w, sp) in enumerate(terms, 1)), encoding="utf-8")


def self_test():
    lexicon = [("Controller", "คอนโทรลเลอร์"), ("IoT", "ไอโอที"), ("Git", "กิต")]
    respell = [("คอนโทรลเลอร์", "คอนโทรเล่อ")]
    checks = [("respelling applies after the reading conversion", pick_terms(lexicon, respell)[0] == ("Controller", "คอนโทรเล่อ")),
              ("picks only terms in the script, ignoring case", [w for w, _ in pick_terms(lexicon, [], "ต่อ iot\nกับ controller\n")]
               == ["Controller", "IoT"]),
              ("does not match a term inside another word", pick_terms(lexicon, [], "GitHub") == [])]
    for name, ok in checks:
        print(f"{name}:", "ผ่าน" if ok else "ไม่ผ่าน")
    ok = all(ok for _, ok in checks)
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if "--self-test" in sys.argv[1:]:
        sys.exit(self_test())
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lexicon", required=True, help="term<TAB>reading, same format as tts_cues.py")
    ap.add_argument("--respell", help="reading<TAB>spelling that makes the voice read it correctly (fix after listening)")
    ap.add_argument("--script", help="the episode's script · when given, only terms in the script are picked")
    ap.add_argument("-o", "--out", required=True)
    ap.add_argument("--male-rate", default=VOICES["male"][1])
    ap.add_argument("--female-rate", default=VOICES["female"][1])
    ap.add_argument("--self-test", action="store_true", help="test the term picking, no network")
    a = ap.parse_args()
    script_text = Path(a.script).read_text(encoding="utf-8-sig") if a.script else None
    terms = pick_terms(load_lexicon(a.lexicon), load_lexicon(a.respell), script_text)
    if not terms:
        sys.exit("no terms to read · check the reading file or the script")
    voices = {"male": (VOICES["male"][0], a.male_rate), "female": (VOICES["female"][0], a.female_rate)}
    out = Path(a.out)
    build(terms, out, voices)
    print(f"{len(terms)} terms → {out / 'term-sample-male.mp3'} · {out / 'term-sample-female.mp3'} · {out / 'term-sample-list.md'}")


if __name__ == "__main__":
    main()
