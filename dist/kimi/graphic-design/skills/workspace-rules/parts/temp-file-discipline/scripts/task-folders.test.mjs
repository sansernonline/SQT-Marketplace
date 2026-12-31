// --self-test: builds a fake project in os.tmpdir() and removes it at the end · runs as `node task-folders.test.mjs` and as `node task-folders.mjs --self-test`
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { statusOf, lineStatus, scan, trackedTasks, writePlan, report } from "./task-folders.mjs";

const NOW = Date.parse("2026-12-10T12:00:00");
const live = (...l) => ({ live: l, history: [] });

function project(folders, context = "", history = "") {
  const root = mkdtempSync(join(tmpdir(), "task-folders-"));
  for (const [name, bytes = 0] of folders) {
    mkdirSync(join(root, ".workspace", name), { recursive: true });
    if (bytes) writeFileSync(join(root, ".workspace", name, "x.bin"), Buffer.alloc(bytes));
  }
  mkdirSync(join(root, ".claude", "superuser"), { recursive: true });
  writeFileSync(join(root, ".claude", "superuser", "CONTEXT.md"), context);
  if (history) writeFileSync(join(root, ".claude", "superuser", "HISTORY.md"), history);
  dirs.push(root);
  return root;
}
const dirs = [];
const byName = (folders) => Object.fromEntries(folders.map((f) => [f.name, f]));

const CASES = {
  "an open word marks the folder open": () => assert.equal(statusOf("2026-12-09-a", live("- 2026-12-09 10:00 · ทำอยู่ · `.workspace/2026-12-09-a/run.ps1`")), "open"),
  "the newest line wins: done after open": () => assert.equal(statusOf("2026-12-09-a", live(
    "- 2026-12-09 10:00 · ทำอยู่ .workspace/2026-12-09-a", "- 2026-12-10 01:00 · **เสร็จ** .workspace/2026-12-09-a")), "done"),
  "the newest line wins in any order": () => assert.equal(statusOf("2026-12-09-a", live(
    "- 2026-12-10 01:00 · ค้างอยู่ .workspace/2026-12-09-a", "- 2026-12-09 10:00 · เสร็จ .workspace/2026-12-09-a")), "open"),
  "a tie keeps the open reading": () => assert.equal(statusOf("2026-12-09-a", live(
    "- 2026-12-09 10:00 · เสร็จ .workspace/2026-12-09-a", "- 2026-12-09 10:00 · รออนุมัติ .workspace/2026-12-09-a")), "open"),
  "ติดตั้ง is not the status ติด": () => assert.equal(statusOf("2026-12-09-a", live("- 2026-12-09 · ติดตั้งแล้ว เสร็จ .workspace/2026-12-09-a")), "done"),
  "ติด as a word is open": () => assert.equal(statusOf("2026-12-09-a", live("- 2026-12-09 · ติด: รอ key .workspace/2026-12-09-a")), "open"),
  "one line, two tasks: the word before the citation counts": () => {
    const line = "- 2026-12-05 19:50 · (1) เสร็จ: รัน eval ใน `.workspace/2026-12-05-evals/` · (2) ทำอยู่: แก้ตัวตรวจ ใน `.workspace/2026-12-05-graders/`";
    assert.equal(lineStatus(line, "2026-12-05-evals"), "done");
    assert.equal(lineStatus(line, "2026-12-05-graders"), "open");
  },
  "no word before the citation: the first word after it counts": () => assert.equal(lineStatus("- 2026-12-09 · `.workspace/2026-12-09-a/` ค้างอยู่ · R1 เสร็จ", "2026-12-09-a"), "open"),
  "a negated done word is open": () => {
    assert.equal(lineStatus("- 2026-12-10 · ยังไม่เสร็จ .workspace/2026-12-01-x", "2026-12-01-x"), "open");
    assert.equal(lineStatus("- 2026-12-10 · not done yet .workspace/2026-12-01-x", "2026-12-01-x"), "open");
  },
  "a status word inside a folder name does not count": () => {
    assert.equal(lineStatus("- 2026-12-07 · ดู .workspace/2026-12-07-pending-check/", "2026-12-07-pending-check"), "cited");
    assert.equal(lineStatus("- 2026-12-07 · ทำอยู่ .workspace/2026-12-01-cleanup-done", "2026-12-01-cleanup-done"), "open");
  },
  "a shorter name is found at its own citation": () => assert.equal(lineStatus("- 2026-12-01 · เสร็จ .workspace/2026-12-01-foo-bar · ทำอยู่ .workspace/2026-12-01-foo", "2026-12-01-foo"), "open"),
  "ต่อไป: means work remains": () => assert.equal(lineStatus("- 2026-12-09 · ต่อไป: ผู้ใช้รัน .workspace/2026-12-09-a/run.ps1", "2026-12-09-a"), "open"),
  "a longer name is a different folder": () => assert.equal(statusOf("2026-12-09-a", live("- 2026-12-09 · ทำอยู่ .workspace/2026-12-09-a-b")), "none"),
  "a citation with backslashes or other letter case counts": () => {
    for (const c of [".workspace\\2026-12-09-a\\", "C:\\proj\\.workspace\\2026-12-09-a", "_To_Delete/2026-12-09-A/"]) assert.equal(statusOf("2026-12-09-a", live(`- 2026-12-09 · ทำอยู่ ${c}`)), "open", c);
    assert.equal(statusOf("2026-12-09-a", live("- 2026-12-09 · ทำอยู่ .workspace\\2026-12-09-A-B")), "none");
    assert.equal(lineStatus("- 2026-12-07 · ดู .workspace\\2026-12-07-pending-check", "2026-12-07-pending-check"), "cited");
  },
  "cited with no status word": () => assert.equal(statusOf("2026-12-09-a", live("ผลอยู่ที่ .workspace/2026-12-09-a/out.txt")), "cited"),
  "only in HISTORY.md means done": () => assert.equal(statusOf("2026-12-09-a", { live: [], history: ["- .workspace/2026-12-09-a"] }), "done"),
  "scan: age, size, undated and candidates": () => {
    const root = project([["2026-11-01-old"], ["2026-11-02-busy", 2048], ["2026-12-08-new"], ["bench"]],
      "- 2026-12-09 22:00 · ทำอยู่ ดู .workspace/2026-11-02-busy\n");
    const f = byName(scan(root, { now: NOW, days: 14 }));
    assert.deepEqual([f["2026-11-01-old"].status, f["2026-11-01-old"].ageDays, f["2026-11-01-old"].candidate], ["none", 39, true]);
    assert.deepEqual([f["2026-11-02-busy"].status, f["2026-11-02-busy"].bytes, f["2026-11-02-busy"].candidate], ["open", 2048, false], "open work is never a candidate");
    assert.equal(f["2026-12-08-new"].candidate, false, "younger than --days");
    assert.deepEqual([f.bench.status, f.bench.candidate], ["undated", false], "a tool's fixed folder is never a candidate");
  },
  "a folder from before 2026-12-31 is read, whichever name the tracker uses": () => {
    const root = project([["2026-11-01-new"]], "- 2026-12-09 22:00 · ทำอยู่ _to_delete/2026-11-01-new · foo.workspace/2026-11-03-alike\n- 2026-12-09 · ทำอยู่ .workspace/2026-11-02-old\n");
    for (const d of ["2026-11-02-old", "2026-11-03-alike"]) mkdirSync(join(root, "_to_delete", d), { recursive: true });
    assert.deepEqual(scan(root, { now: NOW }).map((f) => [f.home, f.name, f.status]), [[".workspace", "2026-11-01-new", "open"], ["_to_delete", "2026-11-02-old", "open"], ["_to_delete", "2026-11-03-alike", "none"]]);
  },
  "a citation right after a list dash or in italics is read, a longer folder name is not": () => {
    for (const line of ["- 2026-12-09 · ทำอยู่ _.workspace/2026-12-09-a_", "-.workspace/2026-12-09-a ทำอยู่"]) assert.equal(statusOf("2026-12-09-a", live(line)), "open");
    for (const other of ["my.workspace", "my-.workspace", "my_.workspace"]) assert.equal(statusOf("2026-12-09-a", live(`- 2026-12-09 · ทำอยู่ ${other}/2026-12-09-a`)), "none");
  },
  "files in git: any letter case, a project in a subfolder, a repository of its own, and git that gives no answer": () => {
    const make = (sub = "") => { const root = project([["2026-11-01-a", 1], ["2026-11-02-b", 1]]); if (sub) { mkdirSync(join(root, sub)); renameSync(join(root, ".workspace"), join(root, sub, ".workspace")); } return root; };
    const why = (root, name = "2026-11-01-a") => trackedTasks(root)(".workspace", name);
    const git = (root, ...args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    assert.equal(why(make()), "", "no repository");
    for (const [sub, recorded] of [["", ".Workspace/2026-11-01-A/x.bin"], ["app[1]", "App[1]/.workspace/2026-11-01-a/x.bin"]]) {
      const top = make(sub), root = join(top, sub);
      git(top, "init");
      const blob = git(top, "hash-object", "-w", join(root, ".workspace/2026-11-01-a/x.bin")).trim();
      git(top, "-c", "core.ignorecase=false", "update-index", "--add", "--cacheinfo", `100644,${blob},${recorded}`);
      assert.deepEqual([/tracks files/.test(why(root)), why(root, "2026-11-02-b")], [true, ""], recorded);
      process.env.GIT_LITERAL_PATHSPECS = "1";
      try { assert.match(why(root), /tracks files/, "git settings left in the environment"); } finally { delete process.env.GIT_LITERAL_PATHSPECS; }
      writeFileSync(join(top, ".git", "index"), "damaged");
      assert.match(why(root, "2026-11-02-b"), /cannot read/, "a damaged index");
      if (sub) { mkdirSync(join(root, ".git")); assert.match(why(root, "2026-11-02-b"), /cannot read/, "a damaged .git below a good one"); }
      const before = process.env.PATH;
      try { process.env.PATH = ""; assert.match(why(root, "2026-11-02-b"), /cannot read/, "no git program"); } finally { process.env.PATH = before; }
    }
    const own = make(); mkdirSync(join(own, ".workspace", ".git"));
    assert.match(why(own), /of its own/);
    const damaged = make(); mkdirSync(join(damaged, ".git"));
    assert.match(why(damaged), /cannot read/);
  },
  "scan: a file named .workspace is not a working folder": () => { const d = mkdtempSync(join(tmpdir(), "task-folders-file-")); dirs.push(d); writeFileSync(join(d, ".workspace"), "x"); assert.equal(scan(d), null); },
  "scan: no .workspace gives null": () => { const d = mkdtempSync(join(tmpdir(), "task-folders-none-")); dirs.push(d); assert.equal(scan(d), null); },
  "report: summary line counts every status": () => {
    const out = report([{ name: "2026-11-01-a", status: "none", ageDays: 39, bytes: 0, candidate: true }, { name: "bench", status: "undated", ageDays: 1, bytes: 0, candidate: false }]);
    assert.match(out[0], /2 folders .* none 1 · undated 1$/);
    assert.match(out.join("\n"), /delete candidates .*: 1[\s\S]*2026-11-01-a/);
  },
  "writePlan: lists candidates and never overwrites": () => {
    const root = project([["2026-11-01-old"], ["2026-12-08-new"]]);
    const folders = scan(root, { now: NOW, days: 14 });
    assert.match(writePlan(root, folders, 14, "2026-12-10"), /wrote 1 folder/);
    const plan = join(root, ".workspace", "delete-plan.txt");
    assert.deepEqual(readFileSync(plan, "utf8").split("\n").filter((l) => l && !l.startsWith("#")), [".workspace/2026-11-01-old"]);
    assert.match(writePlan(root, folders, 14, "2026-12-10"), /already exists/);
    assert.ok(existsSync(join(root, ".workspace", "2026-11-01-old")), "writing the plan deletes nothing");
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

if (process.argv[1]?.endsWith("task-folders.test.mjs")) selfTest();
