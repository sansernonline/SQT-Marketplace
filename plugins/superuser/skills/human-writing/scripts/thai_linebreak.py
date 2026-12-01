#!/usr/bin/env python3
"""Mark word breaks in Thai text in .docx .md .txt files so Word and other programs wrap lines at word boundaries.

Problem: Thai has no spaces between words. If a program cannot find a break point, justified text stretches the spacing letter by letter.
Fix: insert a zero-width space (U+200B, invisible on screen) between Thai words · bind numbers to their neighbouring words with a non-breaking space (U+00A0)
     · tag runs in .docx as Thai · report paragraphs set to distributed alignment

Usage:
  python thai_linebreak.py report.docx              fix in place · keep the original in _to_delete/ next to the file
  python thai_linebreak.py report.docx --check      check only, write nothing
  python thai_linebreak.py report.docx --align left set Thai paragraphs to left-aligned (or both = justified)
  python thai_linebreak.py ch1.md                   text file (before converting with pandoc)
  python thai_linebreak.py --self-test              self-check with a fake tokenizer, no pythainlp needed

Requires: pip install pythainlp lxml
"""
import argparse, re, shutil, sys, zipfile
from pathlib import Path

try:
    from pythainlp.tokenize import word_tokenize
except ImportError:
    word_tokenize = None  # --self-test can use a fake tokenizer · real work needs it (checked in main)

ZWSP, NBSP = "​", " "
THAI = re.compile(r"[฀-๿]")
# A number and the word next to it must not split across lines: "4 ประเด็น" · "ตารางที่ 1" · "Week 12" · "พ.ศ. 2569"
GLUE = [
    re.compile(r"(?<=[0-9๐-๙]) (?=[฀-๿%])"),
    re.compile(r"(?<=[฀-๿A-Za-z.]) (?=[0-9๐-๙])"),
]
W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
q = lambda tag: f"{{{W}}}{tag}"


def break_points(text: str) -> list[int]:
    """Positions where ZWSP can go: the joint between 2 adjacent Thai words."""
    if not THAI.search(text):
        return []
    points, pos, prev = [], 0, ""
    for tok in word_tokenize(text, engine="newmm", keep_whitespace=True):
        if pos and THAI.search(prev[-1:]) and THAI.search(tok[:1]) and text[pos - 1] != ZWSP:
            # do not break before ๆ ฯ or vowels/tone marks that cannot start a line
            if tok[0] not in "ๆฯะ-ฺๅ็-๎":
                points.append(pos)
        pos += len(tok)
        prev = tok
    return points


def fix_text(text: str) -> str:
    text = text.replace(ZWSP, "")  # running again gives the same result
    for p in reversed(break_points(text)):
        text = text[:p] + ZWSP + text[p:]
    for g in GLUE:
        text = g.sub(NBSP, text)
    return text


def fix_paragraph(p, stats, align):
    ts = list(p.iter(q("t")))
    full = "".join(t.text or "" for t in ts)
    if not THAI.search(full):
        return
    stats["paragraphs"] += 1
    clean = full.replace(ZWSP, "")
    points = set(break_points(clean))
    stats["breaks"] += len(points)
    # insert ZWSP by position over the whole paragraph, then hand it back to each run (words that span runs are cut correctly)
    offset = 0
    for t in ts:
        src = (t.text or "").replace(ZWSP, "")
        out = "".join((ZWSP if offset + i in points and i > 0 else "") + ch for i, ch in enumerate(src))
        if offset in points and offset > 0 and src:
            out = ZWSP + out
        for g in GLUE:
            out = g.sub(NBSP, out)
        offset += len(src)
        if out != t.text:
            t.text = out
            t.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
        if THAI.search(src):
            r = t.getparent()
            rpr = r.find(q("rPr"))
            if rpr is None:
                rpr = r.makeelement(q("rPr"), {})
                r.insert(0, rpr)
            lang = rpr.find(q("lang"))
            if lang is None:
                lang = rpr.makeelement(q("lang"), {})
                rpr.append(lang)
            if lang.get(q("bidi")) != "th-TH":
                lang.set(q("bidi"), "th-TH")
                stats["lang_tagged"] += 1
    jc = p.find(f"{q('pPr')}/{q('jc')}")
    if jc is not None and jc.get(q("val")) in ("distribute", "thaiDistribute"):
        stats["distributed"] += 1
    if align:
        ppr = p.find(q("pPr"))
        if ppr is None:
            ppr = p.makeelement(q("pPr"), {})
            p.insert(0, ppr)
        if jc is None:
            jc = ppr.makeelement(q("jc"), {})
            ppr.append(jc)
        jc.set(q("val"), align)


def do_docx(path: Path, check: bool, align):
    from lxml import etree
    stats = dict(paragraphs=0, breaks=0, lang_tagged=0, distributed=0)
    parts = {}
    with zipfile.ZipFile(path) as z:
        items = [(i, z.read(i.filename)) for i in z.infolist()]
    for info, data in items:
        n = info.filename
        if n.startswith("word/") and n.endswith(".xml") and re.search(r"(document|header\d*|footer\d*|footnotes|endnotes)\.xml$", n):
            root = etree.fromstring(data)
            for p in root.iter(q("p")):
                fix_paragraph(p, stats, align)
            parts[n] = etree.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)
    report(path, stats)
    if check:
        return
    backup(path)
    tmp = path.with_suffix(".tmp.docx")
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as z:
        for info, data in items:
            z.writestr(info, parts.get(info.filename, data))
    tmp.replace(path)


def do_text(path: Path, check: bool):
    text = path.read_text(encoding="utf-8")
    # skip code in ``` and ` ` so ZWSP does not leak into code
    chunks = re.split(r"(```[\s\S]*?```|`[^`\n]*`)", text)
    out = "".join(c if c.startswith("`") else fix_text(c) for c in chunks)
    report(path, dict(breaks=out.count(ZWSP)))
    if not check and out != text:
        backup(path)
        path.write_text(out, encoding="utf-8")


def backup(path: Path):
    d = path.parent / "_to_delete"
    d.mkdir(exist_ok=True)
    shutil.copy2(path, d / f"{path.stem}.before-linebreak{path.suffix}")


def report(path, s):
    line = f"{path.name}: word breaks {s.get('breaks', 0)}"
    if "paragraphs" in s:
        line += f" · Thai paragraphs {s['paragraphs']} · runs tagged Thai {s['lang_tagged']}"
        if s["distributed"]:
            line += f" · distributed alignment {s['distributed']} paragraphs (use --align both or left)"
    print(line)


def self_test():
    """Use a fake tokenizer built from a word list, so results do not depend on the pythainlp version · does not test .docx (needs lxml)"""
    import tempfile
    global word_tokenize
    words = ["สวัสดี", "ครับ", "เด็ก", "ๆ", "ตาราง", "ที่", "ประเด็น"]

    def fake_tokenize(text, engine=None, keep_whitespace=True):
        out, i = [], 0
        while i < len(text):
            w = next((w for w in words if text.startswith(w, i)), text[i])
            out.append(w)
            i += len(w)
        return out

    real, word_tokenize = word_tokenize, fake_tokenize
    cases = {
        "inserts a break between Thai words": lambda: break_points("สวัสดีครับ") == [6],
        "does not break before ๆ": lambda: break_points("เด็กๆ") == [],
        "text without Thai is left alone": lambda: break_points("hello world") == [] and fix_text("hello world") == "hello world",
        "running again gives the same result": lambda: fix_text(fix_text("สวัสดีครับ")) == fix_text("สวัสดีครับ") == "สวัสดี" + ZWSP + "ครับ",
        "binds numbers to neighbouring words": lambda: fix_text("ตารางที่ 1") == "ตาราง" + ZWSP + "ที่" + NBSP + "1" and NBSP in fix_text("4 ประเด็น"),
    }

    def text_file_case():
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "a.md"
            f.write_text("`สวัสดีครับ` สวัสดีครับ\n", encoding="utf-8")
            do_text(f, check=False)
            out = f.read_text(encoding="utf-8")
            return out.startswith("`สวัสดีครับ`") and ZWSP in out and (Path(d) / "_to_delete" / "a.before-linebreak.md").exists()

    cases["a .md file skips code and backs up the original"] = text_file_case
    failed = 0
    for name, fn in cases.items():
        try:
            ok = fn()
        except Exception as e:  # noqa: BLE001 — report as a failed case, do not abort the whole set
            ok = False
            name += f" ({e})"
        failed += not ok
        print(f"{'ผ่าน ' if ok else 'ไม่ผ่าน'} {name}")
    word_tokenize = real
    print(f"self-test {len(cases) - failed}/{len(cases)} ผ่าน")
    return 1 if failed else 0


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    if word_tokenize is None:
        sys.exit("pythainlp must be installed first: pip install pythainlp")
    ap = argparse.ArgumentParser(description="Mark Thai word breaks for clean line wrapping")
    ap.add_argument("files", nargs="+", type=Path)
    ap.add_argument("--check", action="store_true", help="check only")
    ap.add_argument("--align", choices=["left", "both"], help="change the alignment of Thai paragraphs")
    a = ap.parse_args()
    for f in a.files:
        if f.suffix.lower() == ".docx":
            do_docx(f, a.check, a.align)
        elif f.suffix.lower() in (".md", ".txt"):
            do_text(f, a.check)
        else:
            print(f"{f.name}: skipped — supports .docx .md .txt (for HTML use CSS per references/thai-line-breaking.md)")
