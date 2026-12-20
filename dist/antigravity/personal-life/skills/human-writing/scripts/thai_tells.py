#!/usr/bin/env python3
"""Detect habits AI often shows in Thai writing (by the rule codes in references/thai-grammar.md) — warns only, does not judge whether it reads smoothly.

Catches: t-block (words to avoid) · t-budget (ซึ่ง/โดย/ดังนั้น more than 1 per paragraph · a paragraph opening with ทั้งนี้)
        · t-padding (ทำการ มีการ ได้มีการ มีความ) · f3 (full stop mid-paragraph) · g-yamok (ๆ without a space)
        · t-dash (— and ;) · t-thuk (ถูก more than 2 per paragraph) · t-reassure (ไม่ต้องกังวล)
Does not catch: sentence structure f1 f2 f4–f7 · register · smoothness — still needs a human read.

Usage:
  python thai_tells.py report.md ch2.md     show hits (file:line code text) and a summary · always exit 0
  python thai_tells.py report.md --strict  exit 1 when anything is found (use as a check in CI or a hook)
  python thai_tells.py --self-test         prove it still catches real cases

For .html .htm files: strips <script> <style> and data: values before checking (base64 and JavaScript are not text people read).
Skips text in `backticks` · ``` code blocks · and in quotation marks "…" (quoted as a mention) · needs only Python 3.9+, nothing to install.
"""
import re, sys
from pathlib import Path

TH = "[ก-๛]"
BLOCK = [
    "ในยุคปัจจุบัน", "ในโลกปัจจุบัน", "ในโลกที่", "เป็นที่ทราบกันดีว่า", "เป็นที่รู้กันว่า", "ปฏิเสธไม่ได้ว่า",
    "เป็นสิ่งสำคัญที่ต้องตระหนัก", "มีความสำคัญ", "การที่", "ในเรื่องของ", "ในส่วนของ", "อย่างมหาศาล",
    "อย่างน่าทึ่ง", "อย่างไม่น่าเชื่อ", "ทุกสิ่งที่คุณต้องรู้", "โดยสรุปแล้ว", "กล่าวโดยสรุป", "นั่นเอง!", "ไม่ต้องกังวล",
]
# "การที่" matches only the form "การที่…นั้น" at a sentence start, or it would also hit "เหตุการณ์ที่"
# Thai has no spaces between words, so word boundaries (\b) are not used — an exception list is used instead
BLOCK_RE = [(w, re.compile(re.escape(w))) for w in BLOCK if w != "การที่"]
BLOCK_RE.append(("การที่…นั้น", re.compile(r"(?:^|\s)การที่[ก-๛\s]{2,40}?นั้น")))
# Followed by ์ it is another word ("ทำการ์ด" · "มีการ์ตูน"), not padding
PADDING = re.compile(r"(?:ได้มีการ|ได้ทำการ|ทำการ|มีการ)(?!์)|มีความ(?=[ก-๛])")
PADDING_OK = re.compile(r"(วันทำการ|เวลาทำการ|ทำการค้า|ทำการบ้าน|ทำการเกษตร|ทำการตลาด|มีความสุข|มีความหมาย|มีความเห็น|มีความรู้|มีความผิด|มีความจำเป็น|มีความเสี่ยง)")
BUDGET = {"ซึ่ง": re.compile(r"ซึ่ง"), "โดย": re.compile(r"โดย(?!ตรง|เฉพาะ|รวม|สาร|ทั่วไป|ปกติ|ประมาณ|เร็ว|ไม่|ย่อ|ส่วนใหญ่|ที่ไม่|ดี)"), "ดังนั้น": re.compile(r"ดังนั้น")}
ABBR_OK = ("ดร", "นพ", "พญ", "ผศ", "รศ", "ศ", "บจก", "บมจ", "จก", "น", "ศ", "พ", "ค", "อ", "ต", "จ", "ฯลฯ", "กม", "ตร", "ม", "ชม")
PERIOD = re.compile(r"([ก-๛]{2,})\.\s+(?=[ก-๛])")  # Thai word of 2+ letters, then a full stop, then a Thai word = sentence ended with a full stop
YAMOK = re.compile(r"[ก-๛]ๆ|ๆ[ก-๛]")
DASH = re.compile(r"\s[—–]\s|;")
EMPTY_CELL = re.compile(r"\|\s*[—–]\s*(?=\|)")  # a lone dash in a table cell = "none", not a long dash in a sentence
THUK = re.compile(r"ถูก(?!ต้อง|ใจ|กฎ|ลง|กว่า|ที่สุด|สุขลักษณะ|หวย|คอ|ชะตา|อก|ปาก|โฉลก|แพง)(?=[ก-๛])")
STRIP = [re.compile(r"```.*?```", re.S), re.compile(r"`[^`\n]*`"), re.compile(r"\"[^\"\n]{1,200}\""), re.compile(r"“[^”\n]{1,200}”")]


HTML_CODE = [re.compile(r"<script\b.*?</script>", re.S | re.I), re.compile(r"<style\b.*?</style>", re.S | re.I),
             re.compile(r"\bdata:[^\"'\s)]+", re.I)]
STYLE_ATTR = re.compile(r"\bstyle=(\"[^\"]*\"|'[^']*')", re.I)


def strip_html_code(text: str) -> str:
    for rx in HTML_CODE + [STYLE_ATTR]:
        text = rx.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), text)
    return text


def clean(text: str) -> str:
    for rx in STRIP:
        # replace with spaces but keep newlines · so a multi-line code block does not shift the line numbers after it
        text = rx.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), text)
    return text


def scan(text: str):
    """Return a list of (line, code, matched text) — a paragraph = lines separated by a blank line."""
    hits, lines = [], clean(text).split("\n")
    for i, line in enumerate(lines, 1):
        if not re.search(TH, line):
            continue
        for name, rx in BLOCK_RE:
            if rx.search(line):
                hits.append((i, "t-block", name))
        for m in PADDING.finditer(line):
            ctx = line[max(0, m.start() - 6): m.end() + 8]
            if not PADDING_OK.search(ctx):
                hits.append((i, "t-padding", m.group(0)))
        for m in PERIOD.finditer(line):
            if m.group(1) not in ABBR_OK and not m.group(1).endswith(ABBR_OK):
                hits.append((i, "f3", m.group(0).strip() + " …"))
        for m in YAMOK.finditer(line):
            hits.append((i, "g-yamok", m.group(0)))
        for m in DASH.finditer(EMPTY_CELL.sub("| x ", line)):
            hits.append((i, "t-dash", m.group(0).strip() or ";"))
        if line.lstrip().startswith("ทั้งนี้"):
            hits.append((i, "t-budget", "paragraph opens with ทั้งนี้"))
    # per-paragraph budget
    start, para = 1, []
    for i, line in enumerate(lines + [""], 1):
        if line.strip():
            if not para:
                start = i
            para.append(line)
            continue
        if para:
            joined = " ".join(para)
            for word, rx in BUDGET.items():
                n = len(rx.findall(joined))
                if n > 1:
                    hits.append((start, "t-budget", f"{word} {n} times in the paragraph (budget 1)"))
            n = len(THUK.findall(joined))
            if n > 2:
                hits.append((start, "t-thuk", f"ถูก {n} times in the paragraph"))
            para = []
    return sorted(hits)


def report(path: str, hits) -> None:
    for line, code, found in hits:
        print(f"{path}:{line}\t{code}\t{found}")


def self_test() -> int:
    bad = ("ในยุคปัจจุบัน ระบบได้ทำการตรวจสอบ ซึ่งพบว่า… ซึ่งต้องแก้ โดยเร็ว โดยทีม โดยการ\n"
           "เร็วขึ้น. ใช้น้อยลง. ต่างๆ — ทั้งหมด; ถูกลบ ถูกย้าย ถูกเขียน\n\nทั้งนี้ ไม่ต้องกังวล\n")
    good = ("ระบบตรวจแล้วพบ 3 จุด `ทำการ` \"ในยุคปัจจุบัน\" วันทำการถัดไป ดร. สมชาย พ.ศ. 2569 09.00 น. เริ่มงาน\n"
            "ต่าง ๆ โดยตรง ซึ่งตรงกับที่คาด ก่อนทำการ์ด\n"
            "| สื่อ | หัวข้อ |\n| diagram | — |\n")
    page = ("<p>ระบบตรวจแล้วพบ 3 จุด</p>\n"
            '<img src="data:image/png;base64,iVBOR;w0KGgo" style="a:b;c:d">\n'
            "<script>\nconst a = 1; const b = 2;\n</script>\n"
            "<style>p{a:b;c:d}</style>\n<p>ในยุคปัจจุบัน</p>\n")
    html_hits = scan(strip_html_code(page))
    codes = {c for _, c, _ in scan(bad)}
    want = {"t-block", "t-padding", "t-budget", "f3", "g-yamok", "t-dash", "t-thuk"}
    missed = want - codes
    false = scan(good)
    # line numbers after a multi-line code block must not shift: the word to avoid is on line 5
    after_code = [ln for ln, c, _ in scan("ก่อนโค้ด\n```\nx = 1\n```\nในยุคปัจจุบัน ทุกอย่างเปลี่ยน\n") if c == "t-block"]
    print("bad sample caught:", sorted(codes), "| missed:", sorted(missed) or "-")
    print("false alarms on good sample:", false or "-")
    print("line number after code block:", after_code, "(must be [5])")
    print("HTML with script/style/data: stripped leaves only real text:", html_hits, "(must be a single t-block on line 7)")
    ok = not missed and not false and after_code == [5] and [(h[0], h[1]) for h in html_hits] == [(7, "t-block")]
    print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
    return 0 if ok else 1


def main(argv) -> int:
    if "--self-test" in argv:
        return self_test()
    strict = "--strict" in argv
    files = [a for a in argv if not a.startswith("--")]
    if not files:
        print(__doc__)
        return 0
    total = 0
    for f in files:
        text = Path(f).read_text(encoding="utf-8")
        hits = scan(strip_html_code(text) if f.lower().endswith((".html", ".htm")) else text)
        report(f, hits)
        total += len(hits)
    print(f"\nFound {total} hits in {len(files)} files · warnings only, judge by reading aloud" if total else "No habit the script knows was found · still read it yourself per thai-grammar sections 1 and 4")
    return 1 if strict and total else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
