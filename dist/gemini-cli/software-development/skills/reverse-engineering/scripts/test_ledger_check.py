"""Tests for ledger_check.py. Run: python -I scripts/test_ledger_check.py"""

import json
import os
import re
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import ledger_check as lc  # noqa: E402

DOC = os.path.join(HERE, "..", "references", "evidence-ledger.md")
EVIDENCE = """| id | ไฟล์ | ตำแหน่ง | ได้มาอย่างไร | เห็นอะไร |
|---|---|---|---|---|
| E1 | a.dll (3f2a91c0) | import | `pe_elf_info.py` | เรียก WinHttpOpen |
| E2 | b.js (77b0e4aa) | main.js | `asar_extract.py` | มี preload.js |
"""


def ledger(*findings, evidence=EVIDENCE):
    rows = "\n".join(f"| {i} | {t} | {c} | {lab} |" for i, (t, c, lab) in enumerate(findings, 1))
    return evidence + "\n| # | ข้อสรุป | หลักฐาน | ป้าย |\n|---|---|---|---|\n" + rows + "\n"


def run_cli(text, *flags):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "ledger.md")
        with open(p, "w", encoding="utf-8") as f:
            f.write(text)
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "ledger_check.py"), p, *flags],
                           capture_output=True, text=True, encoding="utf-8")
    return r.returncode, r.stdout


class CitationChecks(unittest.TestCase):
    def test_clean_ledger_has_no_problems(self):
        problems, _ = lc.check_ledger(ledger(("ส่งผ่าน HTTP", "E1", "จากแหล่ง")))
        self.assertEqual(problems, [])

    def test_finding_without_e_id_is_a_problem(self):
        problems, _ = lc.check_ledger(ledger(("ส่งผ่าน HTTP", "-", "จากแหล่ง")))
        self.assertIn("finding 1: cites no E-id", problems)

    def test_undefined_e_id_is_a_problem(self):
        problems, _ = lc.check_ledger(ledger(("ส่งผ่าน HTTP", "E1 + E9", "จากแหล่ง")))
        self.assertEqual(len(problems), 1)
        self.assertIn("E9", problems[0])

    def test_unknown_finding_number_is_a_problem(self):
        problems, _ = lc.check_ledger(ledger(("x", "E1", "จากแหล่ง"), ("y", "ข้อ 7", "อนุมาน")))
        self.assertTrue(any("finding 7" in p for p in problems))

    def test_inferred_finding_may_rest_on_an_earlier_finding(self):
        problems, _ = lc.check_ledger(ledger(("x", "E1", "จากแหล่ง"), ("y", "ข้อ 1", "อนุมาน")))
        self.assertEqual(problems, [])


class NotFoundChecks(unittest.TestCase):
    def test_not_found_without_place_is_a_problem(self):
        problems, _ = lc.check_ledger(ledger(("ไม่พบ oauth", "E1", "จากแหล่ง")))
        self.assertEqual(len(problems), 1)
        self.assertIn("not found", problems[0])

    def test_not_found_with_place_is_clean(self):
        problems, _ = lc.check_ledger(ledger(("ไม่พบใน core.dll ทุก section · pattern oauth", "E1", "จากแหล่ง")))
        self.assertEqual(problems, [])

    def test_english_no_evidence_without_place_is_a_problem(self):
        problems, _ = lc.check_ledger(ledger(("no evidence of telemetry", "E1", "จากแหล่ง")))
        self.assertEqual(len(problems), 1)

    def test_not_found_in_evidence_row_is_checked(self):
        evidence = EVIDENCE + "| E3 | c.exe (11223344) | - | `strings` | not found |\n"
        problems, _ = lc.check_ledger(ledger(("x", "E1", "จากแหล่ง"), evidence=evidence))
        self.assertTrue(any(p.startswith("E3") for p in problems))


class LabelChecks(unittest.TestCase):
    def test_source_label_on_inferred_only_is_a_problem(self):
        text = ledger(("x", "E1", "จากแหล่ง"), ("y", "ข้อ 1", "อนุมาน"), ("z", "ข้อ 2", "ตรวจจริง"))
        problems, _ = lc.check_ledger(text)
        self.assertIn("finding 3: labelled ตรวจจริง but rests only on inferred findings", problems)

    def test_source_label_with_e_id_and_inferred_is_clean(self):
        text = ledger(("x", "E1", "จากแหล่ง"), ("y", "ข้อ 1", "อนุมาน"), ("z", "E2 + ข้อ 2", "จากแหล่ง"))
        problems, _ = lc.check_ledger(text)
        self.assertEqual(problems, [])

    def test_unknown_label_is_only_a_warning(self):
        problems, warnings = lc.check_ledger(ledger(("x", "E1", "เดา")))
        self.assertEqual(problems, [])
        self.assertEqual(len(warnings), 1)

    def test_missing_tables_warn_not_fail(self):
        problems, warnings = lc.check_ledger("# empty\n")
        self.assertEqual(problems, [])
        self.assertEqual(len(warnings), 2)


class Cli(unittest.TestCase):
    def test_exit_0_when_clean(self):
        code, out = run_cli(ledger(("x", "E1", "จากแหล่ง")))
        self.assertEqual(code, 0)
        self.assertIn("ledger clean", out)

    def test_exit_1_when_problems(self):
        code, out = run_cli(ledger(("x", "E9", "จากแหล่ง")))
        self.assertEqual(code, 1)
        self.assertIn("PROBLEM", out)

    def test_json_output(self):
        code, out = run_cli(ledger(("x", "E9", "จากแหล่ง")), "--json")
        self.assertEqual(code, 1)
        self.assertEqual(len(json.loads(out)["problems"]), 1)

    def test_missing_file_exits_2(self):
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "ledger_check.py"), "nope.md"],
                           capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(r.returncode, 2)


class WorkedExample(unittest.TestCase):
    def example(self):
        with open(DOC, encoding="utf-8") as f:
            blocks = re.findall(r"```markdown\n(.*?)```", f.read(), re.S)
        return next(b for b in blocks if "## หลักฐาน" in b)

    def test_doc_example_is_clean(self):
        problems, _ = lc.check_ledger(self.example())
        self.assertEqual(problems, [])

    def test_doc_example_without_e5_row_is_flagged(self):
        text = re.sub(r"^\| E5 \|.*\n", "", self.example(), flags=re.M)
        problems, _ = lc.check_ledger(text)
        self.assertEqual(len(problems), 1)
        self.assertIn("E5", problems[0])


if __name__ == "__main__":
    unittest.main()
