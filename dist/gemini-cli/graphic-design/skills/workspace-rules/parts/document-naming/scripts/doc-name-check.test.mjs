// --self-test: right names, wrong names, and renaming in a temporary folder (including names that differ only by case)
// runs as `node doc-name-check.test.mjs` and as `node doc-name-check.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkName, applyPlan } from "./doc-name-check.mjs";

const GOOD = [
  "acme-quote-v1.0.docx", "acme-quote-v2.0-2026-09-25.docx", "blip-test-cases-v0.3-draft.docx", "acme-report-sales-v0.3-draft.docx",
  "iport-srs-v0.10-review.pdf", "x1-deck-q3-plan-v0.1-draft.pptx", "acme-quote-v1.1-2026-09-25.docx", "acme-quote-v1.2.docx", "iport-srs-v2.10.pdf", "docs/guide-onboarding.md",
  "docs/meetings/2026-09-25-kickoff.md", "README.md", "skills/x/SKILL.md", "docs/BUILD-PLAN.md", "site/index.md", ".claude/superuser/CONTEXT.md",
];
// [wrong name, the name that should be proposed (null = a person names it: too few pieces, Thai, v1 or later with a status word, or v0.x with the word approved)]
const BAD = [
  ["final.docx", null],
  ["ใบเสนอราคา แก้แล้ว.docx", null],
  ["ACME-QUOTE-v1.0.docx", "acme-quote-v1.0.docx"],
  ["ACME-REPORT-sales-v0.3-draft.docx", "acme-report-sales-v0.3-draft.docx"],
  ["acme-quote-v1.1-DRAFT.docx", null],
  ["BLIP-TEST-cases-v1.3-DRAFT.docx", null],
  ["acme-quote-v1.2-draft.docx", null],
  ["acme-quote-v1.0-draft.docx", null],
  ["acme-quote-v2.0-review.docx", null],
  ["acme-quote-v0.3.docx", "acme-quote-v0.3-draft.docx"],
  ["acme-quote-v1.0-approved.docx", "acme-quote-v1.0.docx"],
  ["acme-quote-v1.0.DOCX", "acme-quote-v1.0.docx"],
  ["acme-quote-v0.2-draft.DOCX", "acme-quote-v0.2-draft.docx"],
  ["acme-quote-v01.0.docx", null],
  ["acme-quote-v1.00.docx", null],
  ["ACME-QUOTE-v2.0-APPROVED-2026-09-25.docx", "acme-quote-v2.0-2026-09-25.docx"],
  ["ACME-QUOTE-v1.2-APPROVED.docx", "acme-quote-v1.2.docx"],
  ["acme-quote-v1.2-approved-2026-09-25.docx", "acme-quote-v1.2-2026-09-25.docx"],
  ["acme-quote-v0.3-approved.docx", null],
  ["ACME_REPORT_sales_v1_final.docx", null],
  ["ACME-QUOTE-0.2-DRAFT-25-09-2026.docx", "acme-quote-v0.2-draft-2026-09-25.docx"],
  ["acme-quote-v0.2-draft-2026-02-30.docx", "acme-quote-v0.2-draft-2026-02-30.docx"],
  ["ACME QUOTE.pdf", "acme-quote-v0.1-draft.pdf"],
  ["docs/Spec-v2.md", null],
];

const CASES = {
  "every right name passes"() {
    for (const n of GOOD) assert.ok(checkName(n).ok, `should pass: ${n} → ${checkName(n).problems}`);
  },
  "every wrong name is caught and the expected name is proposed"() {
    for (const [n, want] of BAD) {
      const r = checkName(n);
      assert.ok(!r.ok, `should fail: ${n}`);
      if (want !== null || !n.endsWith(".md")) assert.equal(r.suggest, want, `proposed name for ${n}`);
    }
  },
  "an md with a version in the name gets a proposal without the version": () => assert.equal(checkName("docs/Spec-guide-v2.md").suggest, "spec-guide.md"),
  "a file that is not a document is skipped": () => assert.ok(checkName("logo.png").skipped),
  "v0.x with the word approved says approval starts at v1.0 and proposes nothing"() {
    const r = checkName("acme-quote-v0.3-approved.docx");
    assert.ok(!r.ok && r.suggest === null && /v1\.0/.test(r.problems[0]));
  },
  "v0.x with no status needs a word, and v1 or later with a status is told it is approved (owner 2026-12-07: no draft from v1 on)"() {
    assert.match(checkName("acme-quote-v0.2.docx").problems[0], /-draft or -review/);
    assert.match(checkName("acme-quote-v1.0-draft.docx").problems[0], /approved/);
    assert.match(checkName("blip-test-cases-v1.3-draft.docx").problems[0], /approved/);
    assert.ok(checkName("BLIP-TEST-cases-v1.3-DRAFT.docx").problems.some((p) => /v1\.3 means approved/.test(p)), "the owner's own example in capitals is told why too");
    assert.equal(checkName("acme-quote-v1.3.docx").status, "approved");
  },
  "apply renames, but does not touch approved files (old word or any v1 or later version) and does not overwrite an existing file"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-"));
    try {
      for (const n of ["acme quote.docx", "ACME-QUOTE-v1.2-APPROVED copy.docx", "acme-quote v2.0 copy.docx", "acme-quote v1.3 copy.docx", "acme-report.docx", "acme-report-v0.1-draft.docx"]) writeFileSync(join(dir, n), "");
      const skipped = applyPlan([
        { from: join(dir, "acme quote.docx"), to: "acme-quote-v0.1-draft.docx" },
        { from: join(dir, "ACME-QUOTE-v1.2-APPROVED copy.docx"), to: "acme-quote-v1.2.docx" },
        { from: join(dir, "acme-quote v2.0 copy.docx"), to: "acme-quote-v2.0.docx" },
        { from: join(dir, "acme-quote v1.3 copy.docx"), to: "acme-quote-v1.3.docx" },
        { from: join(dir, "acme-report.docx"), to: "acme-report-v0.1-draft.docx" },
      ]);
      assert.ok(existsSync(join(dir, "acme-quote-v0.1-draft.docx")), "the first file must be renamed");
      assert.ok(existsSync(join(dir, "ACME-QUOTE-v1.2-APPROVED copy.docx")), "an old approved file must not be touched");
      assert.ok(existsSync(join(dir, "acme-quote v2.0 copy.docx")), "a v2.0 file is approved, must not be touched");
      assert.ok(existsSync(join(dir, "acme-quote v1.3 copy.docx")), "v1.3 is approved too, must not be touched");
      assert.ok(existsSync(join(dir, "acme-report.docx")), "the target name already exists, must not overwrite");
      assert.equal(skipped.length, 4);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
  "a name that differs only by case can be renamed (Windows ignores case)"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-case-"));
    try {
      writeFileSync(join(dir, "ACME-quote-v0.1-draft.docx"), "x");
      const skipped = applyPlan([{ from: join(dir, "ACME-quote-v0.1-draft.docx"), to: "acme-quote-v0.1-draft.docx" }]);
      assert.deepEqual(skipped, []);
      assert.deepEqual(readdirSync(dir), ["acme-quote-v0.1-draft.docx"]);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed (right names ${GOOD.length}, wrong names ${BAD.length})`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("doc-name-check.test.mjs")) selfTest();
