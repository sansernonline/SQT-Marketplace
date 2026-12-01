// --self-test: a fake project in os.tmpdir() · checks that a path outside _to_delete/ is rejected and nothing is deleted
// runs as `node delete-plan-check.test.mjs` and as `node delete-plan-check.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkPlan } from "./delete-plan-check.mjs";

const root = mkdtempSync(join(tmpdir(), "delete-plan-"));
const td = join(root, "_to_delete");
mkdirSync(join(td, "render-check"), { recursive: true });
mkdirSync(join(td, "keep-me"));
mkdirSync(join(root, "docs"));
writeFileSync(join(td, "out.log"), "");
writeFileSync(join(root, "docs", "report.docx"), "");

const plan = (text, name = "delete-plan.txt", dir = td) => { const f = join(dir, name); writeFileSync(f, text); return checkPlan(f); };

const CASES = {
  "a plan within bounds passes and lists what is kept"() {
    const r = plan("# delete\n_to_delete/render-check\n_to_delete/out.log\n\n");
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.remove.map((x) => x.kind), ["folder", "file"]);
    assert.deepEqual(r.keep, ["keep-me"]);
  },
  "a path outside _to_delete/ is rejected": () => assert.equal(plan("docs/report.docx").errors.length, 1),
  "escaping with .. is rejected": () => assert.equal(plan("_to_delete/../docs").errors.length, 1),
  "a full path outside the project is rejected": () => assert.equal(plan(tmpdir()).errors.length, 1),
  "deleting all of _to_delete/ is rejected (list items one by one)": () => assert.equal(plan("_to_delete").errors.length, 1),
  "a plan not inside _to_delete/ is rejected": () => assert.equal(plan("_to_delete/out.log", "plan.txt", root).errors.length, 1),
  "a link in _to_delete/ that points outside is rejected"() {
    try { symlinkSync(join(root, "docs"), join(td, "link"), "junction"); } catch { return console.log("  (skipped: this machine cannot create links)"); }
    assert.equal(plan("_to_delete/link").errors.length, 1);
  },
  "the script deletes nothing itself": () => assert.ok(existsSync(join(td, "render-check")) && existsSync(join(root, "docs", "report.docx"))),
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  rmSync(root, { recursive: true, force: true });
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("delete-plan-check.test.mjs")) selfTest();
