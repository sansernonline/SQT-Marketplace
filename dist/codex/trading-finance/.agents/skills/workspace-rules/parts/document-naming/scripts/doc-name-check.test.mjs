// --self-test: right names, wrong names, and renaming in a temporary folder (including names that differ only by case)
// runs as `node doc-name-check.test.mjs` and as `node doc-name-check.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkName, applyPlan, readProjectName } from "./doc-name-check.mjs";

const GOOD = [
  "acme-quote-v1.0.docx", "acme-quote-v2.0-2026-09-25.docx", "blip-test-cases-v0.3.docx", "acme-report-sales-v0.3.docx", "acme-quote-v0.3.docx",
  "iport-srs-v0.10.pdf", "x1-deck-q3-plan-v0.1.pptx", "acme-quote-v1.1-2026-09-25.docx", "acme-quote-v1.2.docx", "iport-srs-v2.10.pdf", "docs/guide-onboarding.md",
  "docs/meetings/2026-09-25-kickoff.md", "README.md", "skills/x/SKILL.md", "docs/BUILD-PLAN.md", "site/index.md", ".claude/superuser/CONTEXT.md",
];
// [wrong name, the name that should be proposed (null = a person names it: too few pieces, or Thai)]
// A status word from the old form (draft · review · approved) is dropped and the number kept (owner 2026-12-09)
const BAD = [
  ["final.docx", null],
  ["ใบเสนอราคา แก้แล้ว.docx", null],
  ["ACME-QUOTE-v1.0.docx", "acme-quote-v1.0.docx"],
  ["ACME-REPORT-sales-v0.3-draft.docx", "acme-report-sales-v0.3.docx"],
  ["acme-quote-v1.1-DRAFT.docx", "acme-quote-v1.1.docx"],
  ["BLIP-TEST-cases-v1.3-DRAFT.docx", "blip-test-cases-v1.3.docx"],
  ["acme-quote-v1.2-draft.docx", "acme-quote-v1.2.docx"],
  ["acme-quote-v0.3-draft.docx", "acme-quote-v0.3.docx"],
  ["acme-quote-v2.0-review.docx", "acme-quote-v2.0.docx"],
  ["acme-uat-v0.4-review.xlsx", "acme-uat-v0.4.xlsx"],
  ["acme-quote-v1.0-approved.docx", "acme-quote-v1.0.docx"],
  ["acme-quote-v0.3-approved.docx", "acme-quote-v0.3.docx"],
  ["acme-quote-v1.0.DOCX", "acme-quote-v1.0.docx"],
  ["acme-quote-v0.2.DOCX", "acme-quote-v0.2.docx"],
  ["acme-quote-v01.0.docx", "acme-quote-v1.0.docx"],
  ["acme-quote-v1.00.docx", "acme-quote-v1.0.docx"],
  ["ACME-QUOTE-v2.0-APPROVED-2026-09-25.docx", "acme-quote-v2.0-2026-09-25.docx"],
  ["ACME-QUOTE-v1.2-APPROVED.docx", "acme-quote-v1.2.docx"],
  ["acme-quote-v1.2-approved-2026-09-25.docx", "acme-quote-v1.2-2026-09-25.docx"],
  ["ACME_REPORT_sales_v1_final.docx", "acme-report-sales-v1.0.docx"],
  ["ACME-QUOTE-0.2-DRAFT-25-09-2026.docx", "acme-quote-v0.2-2026-09-25.docx"],
  ["acme-quote-v0.2-draft-2026-02-30.docx", "acme-quote-v0.2-2026-02-30.docx"],
  ["acme-quote-v0.2-2026-02-30.docx", "acme-quote-v0.2-2026-02-30.docx"],
  ["ACME QUOTE.pdf", "acme-quote-v0.1.pdf"],
  ["docs/Spec-v2.md", null],
];

const CASES = {
  "the project name keeps the case the owner agreed, in every kind of file (owner 2026-12-10: Capit, not CAPIT)"() {
    for (const n of ["docs/Capit-brd-v0.2.docx", "qa/Capit-test-cases-v0.1.xlsx", "mockup/Capit-mockup.html", "Capit-arch-er.png", "docs/Capit-guide-setup.md", "acme-quote-v1.0.docx", "logo.png"])
      assert.ok(checkName(n, "Capit").ok, `should pass with project Capit: ${n} → ${checkName(n, "Capit").problems}`);
    for (const [n, want] of [
      ["CAPIT-BRD-v0.2-DRAFT.docx", "Capit-brd-v0.2.docx"], ["capit-srs-v0.1.docx", "Capit-srs-v0.1.docx"], ["mockup/CAPIT-mockup.html", "Capit-mockup.html"],
      ["capit-arch-er.png", "Capit-arch-er.png"], ["CAPIT-design-directions.html", "Capit-design-directions.html"], ["docs/capit-guide-setup.md", "Capit-guide-setup.md"],
      ["ACME-quote-v1.0.docx", "acme-quote-v1.0.docx"], ["Capit-Mockup.html", "Capit-mockup.html"], ["CAPIT-Logo-1200.PNG", "Capit-logo-1200.png"],
    ]) {
      const r = checkName(n, "Capit");
      assert.ok(!r.ok, `should fail with project Capit: ${n}`);
      assert.equal(r.suggest, want, `proposed name for ${n}`);
    }
    assert.match(checkName("CAPIT-mockup.html", "Capit").problems[0], /"Capit"/);
  },
  "without a project name, capitals in the first piece fail and say where to set the name"() {
    const r = checkName("Capit-brd-v0.2.docx");
    assert.ok(!r.ok);
    assert.match(r.problems[0], /ชื่อโปรเจกต์/);
    assert.equal(r.suggest, "capit-brd-v0.2.docx");
    assert.ok(checkName("CAPIT-mockup.html").skipped, "a non-document file is not judged without a project name");
  },
  "the project name comes from the nearest .claude/superuser/CONTEXT.md above the file"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-project-"));
    try {
      mkdirSync(join(dir, ".claude", "superuser"), { recursive: true });
      mkdirSync(join(dir, "docs", "figures"), { recursive: true });
      mkdirSync(join(dir, "other", ".claude", "superuser"), { recursive: true });
      writeFileSync(join(dir, ".claude", "superuser", "CONTEXT.md"), "# x\r\n\r\n## กติกา\r\n\r\n- **git อัตโนมัติ:** manual\r\n- **ชื่อโปรเจกต์:** `Capit`\r\n");
      writeFileSync(join(dir, "other", ".claude", "superuser", "CONTEXT.md"), "## กติกา\n\n- **git อัตโนมัติ:** manual\n");
      assert.equal(readProjectName(join(dir, "docs", "figures")), "Capit");
      assert.equal(readProjectName(join(dir, "other")), null, "the nearest CONTEXT.md decides, even without the line");
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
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
  "an old status word is reported with the reason (owner 2026-12-09: no draft or approve in names)"() {
    for (const n of ["acme-quote-v0.3-draft.docx", "acme-quote-v0.3-approved.docx", "BLIP-TEST-cases-v1.3-DRAFT.docx"])
      assert.match(checkName(n).problems[0], /no status word/, n);
  },
  "the number alone tells draft from finished"() {
    assert.equal(checkName("acme-quote-v0.2.docx").status, "draft");
    assert.equal(checkName("acme-quote-v1.3.docx").status, "finished");
  },
  "apply renames drafts, but does not touch finished files (old word approved or any v1 or later version) and does not overwrite an existing file"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-"));
    try {
      for (const n of ["acme quote.docx", "acme-quote-v0.2-draft.docx", "ACME-QUOTE-v1.2-APPROVED copy.docx", "acme-quote v2.0 copy.docx", "acme-quote v1.3 copy.docx", "acme-quote-v1.4-draft.docx", "acme-report.docx", "acme-report-v0.1.docx"]) writeFileSync(join(dir, n), "");
      const skipped = applyPlan([
        { from: join(dir, "acme quote.docx"), to: "acme-quote-v0.1.docx" },
        { from: join(dir, "acme-quote-v0.2-draft.docx"), to: "acme-quote-v0.2.docx" },
        { from: join(dir, "ACME-QUOTE-v1.2-APPROVED copy.docx"), to: "acme-quote-v1.2.docx" },
        { from: join(dir, "acme-quote v2.0 copy.docx"), to: "acme-quote-v2.0.docx" },
        { from: join(dir, "acme-quote v1.3 copy.docx"), to: "acme-quote-v1.3.docx" },
        { from: join(dir, "acme-quote-v1.4-draft.docx"), to: "acme-quote-v1.4.docx" },
        { from: join(dir, "acme-report.docx"), to: "acme-report-v0.1.docx" },
      ]);
      assert.ok(existsSync(join(dir, "acme-quote-v0.1.docx")), "the first file must be renamed");
      assert.ok(existsSync(join(dir, "acme-quote-v0.2.docx")), "an old-form draft loses its status word");
      assert.ok(existsSync(join(dir, "ACME-QUOTE-v1.2-APPROVED copy.docx")), "an old approved file must not be touched");
      assert.ok(existsSync(join(dir, "acme-quote v2.0 copy.docx")), "a v2.0 file is finished, must not be touched");
      assert.ok(existsSync(join(dir, "acme-quote v1.3 copy.docx")), "v1.3 is finished too, must not be touched");
      assert.ok(existsSync(join(dir, "acme-quote-v1.4-draft.docx")), "v1.4 with an old word was sent, must not be touched");
      assert.ok(existsSync(join(dir, "acme-report.docx")), "the target name already exists, must not overwrite");
      assert.equal(skipped.length, 5);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
  "a name that differs only by case can be renamed (Windows ignores case)"() {
    const dir = mkdtempSync(join(tmpdir(), "doc-name-case-"));
    try {
      writeFileSync(join(dir, "ACME-quote-v0.1.docx"), "x");
      const skipped = applyPlan([{ from: join(dir, "ACME-quote-v0.1.docx"), to: "acme-quote-v0.1.docx" }]);
      assert.deepEqual(skipped, []);
      assert.deepEqual(readdirSync(dir), ["acme-quote-v0.1.docx"]);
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
