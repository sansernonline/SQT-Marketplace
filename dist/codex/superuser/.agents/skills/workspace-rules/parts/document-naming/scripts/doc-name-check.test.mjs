// --self-test: right names, wrong names, and renaming in a temporary folder (including names that differ only by case)
// runs as `node doc-name-check.test.mjs` and as `node doc-name-check.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkName, applyPlan } from "./doc-name-check.mjs";

const GOOD = [
  "ACME-QUOTE-v1.2-APPROVED.docx", "ACME-REPORT-sales-v0.3-DRAFT.docx", "ACME-QUOTE-v1.2-APPROVED-2026-09-25.docx",
  "IPORT-SRS-v2.10-REVIEW.pdf", "X1-DECK-q3-plan-v1.0-DRAFT.pptx", "docs/guide-onboarding.md",
  "docs/meetings/2026-09-25-kickoff.md", "README.md", "skills/x/SKILL.md", "docs/BUILD-PLAN.md", "site/index.md", ".claude/superuser/CONTEXT.md",
];
// [wrong name, the name that should be proposed (null = name it yourself because the pieces are too few or Thai)]
const BAD = [
  ["final.docx", null],
  ["ใบเสนอราคา แก้แล้ว.docx", null],
  ["acme-quote-v1.2-approved.docx", "ACME-QUOTE-v1.2-APPROVED.docx"],
  ["ACME_REPORT_sales_v1_final.docx", "ACME-REPORT-sales-v1.0-DRAFT.docx"],
  ["ACME-QUOTE-1.2-DRAFT-25-09-2026.docx", "ACME-QUOTE-v1.2-DRAFT-2026-09-25.docx"],
  ["ACME-QUOTE-v1.2-DRAFT-2026-02-30.docx", "ACME-QUOTE-v1.2-DRAFT-2026-02-30.docx"],
  ["ACME QUOTE.pdf", "ACME-QUOTE-v0.1-DRAFT.pdf"],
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
  "apply renames, but does not touch APPROVED and does not overwrite an existing file"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-"));
    try {
      for (const n of ["acme quote.docx", "ACME-QUOTE-v1.0-APPROVED copy.docx", "acme-report.docx", "ACME-REPORT-v0.1-DRAFT.docx"]) writeFileSync(join(dir, n), "");
      const skipped = applyPlan([
        { from: join(dir, "acme quote.docx"), to: "ACME-QUOTE-v0.1-DRAFT.docx" },
        { from: join(dir, "ACME-QUOTE-v1.0-APPROVED copy.docx"), to: "ACME-QUOTE-v1.0-APPROVED.docx" },
        { from: join(dir, "acme-report.docx"), to: "ACME-REPORT-v0.1-DRAFT.docx" },
      ]);
      assert.ok(existsSync(join(dir, "ACME-QUOTE-v0.1-DRAFT.docx")), "the first file must be renamed");
      assert.ok(existsSync(join(dir, "ACME-QUOTE-v1.0-APPROVED copy.docx")), "APPROVED must not be touched");
      assert.ok(existsSync(join(dir, "acme-report.docx")), "the target name already exists, must not overwrite");
      assert.equal(skipped.length, 2);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
  "a name that differs only by case can be renamed (Windows ignores case)"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-case-"));
    try {
      writeFileSync(join(dir, "acme-QUOTE-v0.1-DRAFT.docx"), "x");
      const skipped = applyPlan([{ from: join(dir, "acme-QUOTE-v0.1-DRAFT.docx"), to: "ACME-QUOTE-v0.1-DRAFT.docx" }]);
      assert.deepEqual(skipped, []);
      assert.deepEqual(readdirSync(dir), ["ACME-QUOTE-v0.1-DRAFT.docx"]);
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
