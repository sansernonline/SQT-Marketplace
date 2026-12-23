// --self-test: fake projects in os.tmpdir(), removed at the end · runs as `node clear-task.test.mjs` and as `node clear-task.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { planClear, clear } from "./clear-task.mjs";

const NAME = "2026-12-01-demo";
const dirs = [];
const temp = (prefix) => { const d = mkdtempSync(join(tmpdir(), prefix)); dirs.push(d); return d; };
function project(files, { paths, context } = {}) {
  const root = join(temp("clear-task-"), "proj");
  const put = (rel, text = "x") => { mkdirSync(dirname(join(root, rel)), { recursive: true }); writeFileSync(join(root, rel), text); };
  files.forEach((f) => put(f));
  if (paths) put(`_to_delete/${NAME}/paths.txt`, paths.join("\n"));
  if (context) put(".claude/superuser/CONTEXT.md", context);
  return root;
}
const own = `_to_delete/${NAME}`;

const CASES = {
  "a closed task: its folder goes, other tasks and work files stay"() {
    const root = project([`${own}/logs/a.log`, "_to_delete/2026-12-02-other/b.log", "docs/report.md"], { context: `- 2026-12-02 · เสร็จ ${own}/` });
    assert.deepEqual(clear(planClear(root, NAME).remove), []);
    assert.deepEqual([own, "_to_delete/2026-12-02-other/b.log", "docs/report.md"].map((p) => existsSync(join(root, p))), [false, true, true]);
  },
  "planning alone deletes nothing"() {
    const root = project([`${own}/a.log`]);
    planClear(root, NAME);
    assert.ok(existsSync(join(root, own, "a.log")));
  },
  "an open task is refused"() {
    const r = planClear(project([`${own}/a.log`], { context: `- 2026-12-02 · ทำอยู่ ${own}/` }), NAME);
    assert.match(r.error, /open/);
    assert.deepEqual(r.remove, []);
  },
  "an undated name, .. and a missing folder are refused"() {
    const root = project(["_to_delete/superuser-lock/x", "docs/a.md"]);
    for (const n of ["superuser-lock", "../docs", "2026-12-09-none"]) assert.ok(planClear(root, n).error, n);
  },
  "keep/ and backup/ stay, the rest goes"() {
    const root = project([`${own}/keep/raw.json`, `${own}/backup/user.docx`, `${own}/logs/a.log`]);
    clear(planClear(root, NAME).remove);
    assert.deepEqual(["keep/raw.json", "backup/user.docx", "logs"].map((p) => existsSync(join(root, own, p))), [true, true, false]);
  },
  "a temp path in the system temp folder goes with the task"() {
    const out = temp("clear-task-out-");
    const root = project([`${own}/a.log`], { paths: [`temp ${out}`] });
    clear(planClear(root, NAME).remove);
    assert.equal(existsSync(out), false);
  },
  "a temp path in the project or elsewhere is only reported"() {
    // the fake project itself sits in the system temp folder, so use a path outside it
    const outside = process.cwd();
    const r = planClear(project([`${own}/a.log`], { paths: [`temp ${outside}`, "no-label.txt"] }), NAME);
    assert.equal(r.byHand.length, 2);
    assert.ok(!r.remove.includes(outside));
  },
  "the system temp folder itself, and a folder holding the project, are never deleted"() {
    const root = project([`${own}/a.log`]);
    writeFileSync(join(root, own, "paths.txt"), `temp ${tmpdir()}\ntemp ${dirname(root)}\ntemp ${root}`);
    assert.deepEqual(planClear(root, NAME).remove, [join(root, own)]);
  },
  "a keep line wins over a temp line that contains it"() {
    const out = temp("clear-task-out-");
    writeFileSync(join(out, "result.csv"), "x");
    const root = project([`${own}/a.log`, `${own}/figs/f.png`], { paths: [`temp ${out}`, `keep ${join(out, "result.csv")}`, `keep ${own}/figs/f.png`] });
    clear(planClear(root, NAME).remove);
    assert.deepEqual([join(out, "result.csv"), join(root, own, "figs/f.png"), join(root, own, "a.log")].map(existsSync), [true, true, false]);
  },
  "a link inside the folder is removed, its target stays"() {
    const root = project([`${own}/a.log`, "docs/report.md"]);
    try { symlinkSync(join(root, "docs"), join(root, own, "link"), "junction"); } catch { return console.log("  (skipped: this machine cannot create links)"); }
    clear(planClear(root, NAME).remove);
    assert.deepEqual([existsSync(join(root, own)), existsSync(join(root, "docs/report.md"))], [false, true]);
  },
  "a task folder that is itself a link is refused"() {
    const root = project(["_to_delete/x", "docs/report.md"]);
    try { symlinkSync(join(root, "docs"), join(root, own), "junction"); } catch { return console.log("  (skipped: this machine cannot create links)"); }
    assert.ok(planClear(root, NAME).error);
  },
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("clear-task.test.mjs")) selfTest();
