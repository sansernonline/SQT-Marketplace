"""md_to_docx.py — turn 1 Markdown report into a laid-out .docx (centered-logo cover · table of contents · brand-colored tables)

    python md_to_docx.py report.md                     # → report.docx next to the source file
    python md_to_docx.py report.md -o _to_delete/Report_v1.0.docx --pdf
    python md_to_docx.py --self-test                   # convert a small sample, then reopen the .docx and count headings, tables, lists

Markdown is the source: edit the .md and run again · never edit the .docx by hand
Needs python-docx >= 1.1 · uses brandkit.py from the skill branded-document-design (the folder next to this one)
Front matter format and what each line becomes → SKILL.md of this skill
"""
from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "branded-document-design" / "scripts"))
from brandkit import SIZE, BrandDoc, keep_with_next, style_run, use_brand  # noqa: E402
from docx.enum.text import WD_ALIGN_PARAGRAPH  # noqa: E402
from docx.shared import Cm, Pt  # noqa: E402

COLOR_KEYS = ("brand", "brand_2", "brand_deep", "brand_tint", "brand_tint_2")
CALLOUTS = {"NOTE": ("note", "หมายเหตุ"), "TIP": ("tip", "ข้อแนะนำ"), "IMPORTANT": ("warning", "สำคัญ"),
            "WARNING": ("warning", "ข้อควรระวัง"), "CAUTION": ("critical", "อันตราย")}
TABLE_ROW = re.compile(r"^\|.*\|\s*$")
TABLE_RULE = re.compile(r"^\|[-| :]+\|\s*$")


# -- reading the source -----------------------------------------------------------------------------------
def split_front(md: str) -> tuple[dict, str]:
    """front matter as key: value, one value per line → (meta, body)"""
    m = re.match(r"---\r?\n(.*?)\r?\n---\r?\n(.*)", md, re.S)
    if not m:
        return {}, md
    meta = dict(line.split(": ", 1) for line in m.group(1).splitlines() if ": " in line)
    return {k.strip(): v.strip() for k, v in meta.items()}, m.group(2)


def inline(text: str) -> list[tuple[str, dict]]:
    """**bold** and `code` → pieces for BrandDoc.rich()"""
    parts = []
    for piece in re.split(r"(\*\*[^*]+\*\*|`[^`]+`)", text):
        if piece.startswith("**"):
            parts.append((piece[2:-2], {"bold": True, "color": "text"}))
        elif piece.startswith("`"):
            parts.append((piece[1:-1], {"mono": True, "color": "brand_deep"}))
        elif piece:
            parts.append((piece, {"color": "text_body"}))
    return parts


def plain(text: str) -> str:
    return re.sub(r"\*\*|`", "", text)


def widths(rows: list[list[str]], total=9360) -> list[int]:
    """Width from the longest text of each column, squeezed to fit → code and name columns are not cut mid-word"""
    longest = [max(min(len(r[i]) if i < len(r) else 0, 120) for r in rows) for i in range(len(rows[0]))]
    raw = [max(n, 14) ** 0.7 for n in longest]
    raw[0] *= 1.35                                   # the first column is a name or heading; Thai names must not wrap to a new line
    w = [int(total * n / sum(raw)) for n in raw]
    w[-1] += total - sum(w)
    return w


def next_line(lines: list[str], i: int) -> str:
    return next((x for x in lines[i + 1:] if x.strip()), "")


# -- report-specific parts ------------------------------------------------------------------------
def centered_cover(doc: BrandDoc, meta: dict, base: Path) -> None:
    """Report cover: centered logo → brand-colored title → subtitle → meta line → italic note"""
    d = doc.doc
    d.add_paragraph().paragraph_format.space_after = Pt(float(meta.get("cover_top_pt", 150)))

    def line(text, size, color, bold=False, italic=False, after=4):
        p = d.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(after)
        style_run(p.add_run(text), size=size, color=color, bold=bold, italic=italic)

    if meta.get("logo"):
        p = d.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(14)
        p.add_run().add_picture(str(base / meta["logo"]), width=Cm(float(meta.get("logo_width_cm", 6.5))))
    line(meta.get("title", ""), SIZE["cover_title"], "brand", bold=True)
    if meta.get("subtitle"):
        line(meta["subtitle"], SIZE["cover_subtitle"], "text", bold=True, after=18)
    if meta.get("meta"):
        line(meta["meta"], SIZE["cover_meta"], "text_body", after=2)
    if meta.get("note"):
        line(meta["note"], SIZE["cover_note"], "text_muted", italic=True)
    d.add_page_break()


def numbered(doc: BrandDoc, items: list[str]) -> None:
    """Number items ourselves, because Word's List Number keeps counting across lists"""
    for k, item in enumerate(items, 1):
        p = doc.rich([(f"{k}.", {"bold": True, "color": "brand"}), ("\t", {})] + inline(item), space_after=2)
        p.paragraph_format.left_indent = Cm(0.9)
        p.paragraph_format.first_line_indent = Cm(-0.6)
        p.paragraph_format.tab_stops.add_tab_stop(Cm(0.9))


def bullets(doc: BrandDoc, items: list[str]) -> None:
    for item in items:
        p = doc.doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(2)
        for text, opts in inline(item):
            style_run(p.add_run(text), size=SIZE["body"], **opts)


def keep_table_together(table, rows: int) -> None:
    """Short table (≤ 8 rows) stays on one page as a whole"""
    if rows <= 8:
        for row in table.rows[:-1]:
            for cell in row.cells:
                for par in cell.paragraphs:
                    keep_with_next(par)


# -- convert line by line -------------------------------------------------------------------------------
def build(md_path: Path, out: Path) -> Path:
    meta, body = split_front(md_path.read_text(encoding="utf-8"))
    use_brand(**{k: meta[k] for k in COLOR_KEYS if k in meta})
    doc = BrandDoc(footer_text=meta.get("footer", "หน้า"))
    base = md_path.parent
    centered_cover(doc, meta, base)
    if meta.get("toc", "yes") != "no":
        doc.toc()

    lines, i, fig = body.splitlines(), 0, 0
    while i < len(lines):
        line = lines[i].rstrip()
        if not line or line == "---" or (line.startswith("<!--") and "pagebreak" not in line):
            i += 1
            continue
        if "<!-- pagebreak -->" in line:
            doc.page_break()
        elif line.startswith("```"):
            code, i = [], i + 1
            while i < len(lines) and not lines[i].startswith("```"):
                code.append(lines[i])
                i += 1
            doc.code("\n".join(code))
        elif m := re.match(r"(#{1,3}) (.+)", line):
            getattr(doc, f"h{len(m.group(1))}")(plain(m.group(2)))
        elif line.startswith(">"):
            quote = []
            while i < len(lines) and lines[i].startswith(">"):
                quote.append(lines[i].lstrip("> ").rstrip())
                i += 1
            kind, title = "note", "หมายเหตุ"
            if m := re.match(r"\[!(\w+)\]\s*(.*)", quote[0]):
                kind, title = CALLOUTS.get(m.group(1).upper(), CALLOUTS["NOTE"])
                quote[0] = m.group(2)
            t = doc.callout(kind, title, plain(" ".join(q for q in quote if q)))
            if TABLE_ROW.match(next_line(lines, i - 1)):
                for par in t.rows[0].cells[0].paragraphs:
                    keep_with_next(par)
            continue
        elif m := re.match(r"!\[(.*?)\]\((.*?)\)", line):
            fig += 1
            cap = doc.figure(str(base / m.group(2)), m.group(1) or None,
                             width_cm=float(meta.get("figure_width_cm", 17)), number=fig)
            keep_with_next(cap)                              # caption on the same page as the picture
        elif TABLE_ROW.match(line):
            block = []
            while i < len(lines) and TABLE_ROW.match(lines[i]):
                if not TABLE_RULE.match(lines[i]):
                    block.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            head, rows = [plain(c) for c in block[0]], [[plain(c) for c in r] for r in block[1:]]
            t = doc.table(head, rows, widths=widths(block), zebra=len(rows) > 6, first_col_bold=True)
            keep_table_together(t, len(rows))
            continue
        elif re.match(r"\d+\. ", line):
            items = []
            while i < len(lines) and re.match(r"\d+\. ", lines[i]):
                items.append(re.sub(r"^\d+\. ", "", lines[i].rstrip()))
                i += 1
            numbered(doc, items)
            continue
        elif re.match(r"[-*] ", line):
            items = []
            while i < len(lines) and re.match(r"[-*] ", lines[i]):
                items.append(lines[i][2:].rstrip())
                i += 1
            bullets(doc, items)
            continue
        else:
            par = doc.rich(inline(line))
            if TABLE_ROW.match(next_line(lines, i)):         # the line leading into a table stays on the same page as the table
                keep_with_next(par)
        i += 1

    out.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out))
    return out


WD_EXPORT_FORMAT_PDF = 17   # Word's wdExportFormatPDF value


# -- PDF for visual checking ----------------------------------------------------------------------------
def to_pdf(docx: Path) -> Path:
    """Word on Windows (also updates the table of contents); if not available → LibreOffice"""
    pdf = docx.with_suffix(".pdf")
    # the path goes through an environment variable, not into the command string → a file name containing ' cannot inject a command
    ps = ("$w=New-Object -ComObject Word.Application;$w.Visible=$false;"
          "$d=$w.Documents.Open($env:MD2DOCX_IN);$d.TablesOfContents | % {$_.Update()};$d.Save();"
          f"$d.ExportAsFixedFormat($env:MD2DOCX_OUT,{WD_EXPORT_FORMAT_PDF});$d.Close();$w.Quit()")
    env = {**os.environ, "MD2DOCX_IN": str(docx.resolve()), "MD2DOCX_OUT": str(pdf.resolve())}
    try:
        subprocess.run(["powershell", "-NoProfile", "-Command", ps], env=env, check=True, capture_output=True, timeout=300)
    except (OSError, subprocess.SubprocessError):
        subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(docx.parent), str(docx)],
                       check=True, capture_output=True, timeout=300)
    return pdf


SAMPLE = """---
title: ทดสอบรายงาน
toc: no
---
# หัวข้อหนึ่ง
ข้อความ **ตัวหนา** และ `โค้ด`
## หัวข้อย่อย
| ชื่อ | ค่า |
|---|---|
| ก | 1 |
| ข | 2 |
- รายการหนึ่ง
- รายการสอง
1. ขั้นหนึ่ง
2. ขั้นสอง
> [!WARNING] ระวังข้อมูลหาย
"""


def self_test() -> int:
    """Convert SAMPLE, then count things in the resulting .docx · python-docx missing → skip and say so clearly"""
    import tempfile
    try:
        import docx
    except ImportError:
        print("SKIP self-test: python-docx not installed (pip install python-docx)")
        return 0
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / "t.md"
        src.write_text(SAMPLE, encoding="utf-8")
        d = docx.Document(str(build(src, Path(tmp) / "t.docx")))
    # BrandDoc makes headings plain paragraphs with outlineLvl set (so the table of contents sees them), not Heading styles
    heads = [p.text for p in d.paragraphs if p._p.xpath("./w:pPr/w:outlineLvl")]
    bullets = [p for p in d.paragraphs if p.style.name == "List Bullet"]
    checks = {
        "headings == 2": heads == ["หัวข้อหนึ่ง", "หัวข้อย่อย"],
        "bullets == 2": len(bullets) == 2,
        "numbered 2 items": sum(p.text.startswith(("1.", "2.")) for p in d.paragraphs) == 2,
        "table 2 data rows": any(len(t.rows) == 3 and t.cell(2, 0).text == "ข" for t in d.tables),
        "callout has text": any("ระวังข้อมูลหาย" in c.text for t in d.tables for r in t.rows for c in r.cells),
    }
    for name, ok in checks.items():
        print("ok  " if ok else "FAIL", name)
    print(f"self-test {sum(checks.values())}/{len(checks)}")
    return 0 if all(checks.values()) else 1


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    ap.add_argument("source", type=Path, help="source Markdown file")
    ap.add_argument("-o", "--out", type=Path, help=".docx file to write (default: same name as the source)")
    ap.add_argument("--pdf", action="store_true", help="also make a .pdf for visual checking")
    a = ap.parse_args()
    out = build(a.source, a.out or a.source.with_suffix(".docx"))
    print("wrote", out)
    if a.pdf:
        print("wrote", to_pdf(out))


if __name__ == "__main__":
    main()
