#!/usr/bin/env python3
"""Check a reverse-engineering evidence ledger (markdown). Never runs the target. Pure stdlib.

Format: references/evidence-ledger.md (evidence table with E-ids, findings table with an
evidence column and a label column). Tables are found by their header cells, not by headings.

Problems (exit 1):
  - a finding cites no E-id (and no earlier finding when it is labelled inferred), or cites an
    E-id or finding number that does not exist
  - a "not found" claim (ไม่พบ / not found / no evidence) that does not say where or what was searched
  - a finding labelled จากแหล่ง / ตรวจจริง that rests only on inferred findings
Warnings (exit 0): no evidence or findings table, label not one of the known labels.

Usage:
  python -I ledger_check.py <ledger.md> [--json]
Exit 0 = clean (warnings allowed) · 1 = problems found · 2 = bad usage or unreadable file.
"""

import json
import re
import sys

SOURCE_LABELS = ("จากแหล่ง", "ตรวจจริง")
INFERRED = "อนุมาน"
KNOWN_LABELS = SOURCE_LABELS + (INFERRED, "ยังไม่ได้ตรวจ")
E_ID = re.compile(r"\bE\d+\b")
ITEM_REF = re.compile(r"ข้อ\s*(\d+)")
NOT_FOUND = re.compile(r"ไม่พบ|not found|no evidence", re.IGNORECASE)
PLACE = re.compile(r"ใน|\bin\b|\bat\b|pattern|search|grep|ค้น|section", re.IGNORECASE)


def parse_tables(text):
    """Return a list of tables; each is (header cells, list of row cells)."""
    tables, block = [], []
    for line in text.splitlines() + [""]:
        if line.strip().startswith("|"):
            block.append([c.strip() for c in line.strip().strip("|").split("|")])
            continue
        rows = [r for r in block if not all(re.fullmatch(r":?-{3,}:?", c) for c in r if c)]
        if len(rows) >= 1 and block:
            tables.append((rows[0], rows[1:]))
        block = []
    return tables


def cell(row, header, name):
    """Value of the column whose header is `name`, or None when the table has no such column."""
    if name not in header:
        return None
    i = header.index(name)
    return row[i] if i < len(row) else ""


def find_evidence(tables):
    return {r[0]: r for h, rows in tables if h and h[0].lower() == "id" for r in rows if r}


def find_findings(tables):
    found = []
    for header, rows in tables:
        if "ข้อสรุป" in header:
            for n, row in enumerate(rows, 1):
                num = cell(row, header, "#") or str(n)
                found.append({"num": num.strip(), "text": cell(row, header, "ข้อสรุป") or "",
                              "cites": cell(row, header, "หลักฐาน"),
                              "label": (cell(row, header, "ป้าย") or "").strip()})
    return found


def evidence_text(tables):
    return [(r[0], " ".join(r[1:])) for h, rows in tables if h and h[0].lower() == "id"
            for r in rows if r]


def check_not_found(where, text, problems):
    if NOT_FOUND.search(text) and not PLACE.search(text):
        problems.append(f"{where}: 'not found' claim does not say where or what was searched")


def check_finding(f, evidence, by_num, problems):
    where = f"finding {f['num']}"
    check_not_found(where, f["text"], problems)
    if f["cites"] is None:
        problems.append(f"{where}: findings table has no หลักฐาน column")
        return
    e_ids = E_ID.findall(f["cites"])
    refs = ITEM_REF.findall(f["cites"])
    for e in e_ids:
        if e not in evidence:
            problems.append(f"{where}: cites {e}, which is not defined in the evidence table")
    for r in refs:
        if r not in by_num:
            problems.append(f"{where}: cites finding {r}, which does not exist")
    if not e_ids and not (refs and f["label"].startswith(INFERRED)):
        problems.append(f"{where}: cites no E-id")
    only_inferred = refs and not e_ids and all(
        r in by_num and by_num[r]["label"].startswith(INFERRED) for r in refs)
    if f["label"].startswith(SOURCE_LABELS) and only_inferred:
        problems.append(f"{where}: labelled {f['label']} but rests only on inferred findings")


def check_ledger(text):
    tables = parse_tables(text)
    evidence, findings = find_evidence(tables), find_findings(tables)
    problems, warnings = [], []
    if not evidence:
        warnings.append("no evidence table found (header starting with 'id')")
    if not findings:
        warnings.append("no findings table found (header with 'ข้อสรุป')")
    by_num = {f["num"]: f for f in findings}
    for eid, body in evidence_text(tables):
        check_not_found(eid, body, problems)
    for f in findings:
        check_finding(f, evidence, by_num, problems)
        if f["label"] and not f["label"].startswith(KNOWN_LABELS):
            warnings.append(f"finding {f['num']}: unknown label '{f['label']}'")
    return problems, warnings


def main(argv):
    args = [a for a in argv[1:] if a != "--json"]
    if len(args) != 1:
        print(__doc__)
        return 2
    try:
        with open(args[0], encoding="utf-8") as f:
            text = f.read()
    except (OSError, UnicodeDecodeError) as e:
        print(f"cannot read {args[0]}: {e}. Pass a UTF-8 markdown ledger file.")
        return 2
    problems, warnings = check_ledger(text)
    if "--json" in argv:
        print(json.dumps({"problems": problems, "warnings": warnings}, ensure_ascii=False))
    else:
        for p in problems:
            print(f"PROBLEM {p}")
        for w in warnings:
            print(f"warning {w}")
        if not problems:
            print("ledger clean")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
