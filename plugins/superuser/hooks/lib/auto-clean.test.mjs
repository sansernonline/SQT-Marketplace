import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, realpathSync, rmSync, statSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { sweep } from "../../skills/workspace-rules/parts/temp-file-discipline/scripts/sweep.mjs";
import { start, stop } from "../../skills/workspace-rules/parts/temp-file-discipline/scripts/processes.mjs";
import { MARKER } from "../../skills/workspace-rules/parts/temp-file-discipline/scripts/work-folder.mjs";
import { sweepIsDue, sweepNotice } from "./auto-clean.mjs";

const HOUR = 36e5, NOW = Date.parse("2026-12-29T12:00:00Z");
const TASKS = {   // name → [hours since the last change, tracker line, file]
  "2026-12-27-done": [30, "- 2026-12-27 10:00 · เสร็จ · @", "a.log"],
  "2026-12-27-done-today": [5, "- 2026-12-27 10:00 · เสร็จ · @", "a.log"],
  "2026-12-20-open": [200, "- 2026-12-20 10:00 · ทำอยู่ · @", "a.log"],
  "2026-12-20-more": [200, "- 2026-12-20 10:00 · เสร็จ · @ เหลือทดสอบจริง", "a.log"],
  "2026-12-20-patch": [200, "- 2026-12-20 10:00 · เสร็จ · @", "work.patch"],
  "2026-12-19-unknown": [240, "", "a.log"],
  "2026-12-01-unknown": [600, "", "a.log"],
  "2026-11-01-cited": [600, "- 2026-11-01 10:00 · รายงานลูกค้าอยู่ใน @", "a.log"],
  "2026-11-02-plan": [600, "- 2026-11-02 10:00 · เสร็จ · @", "a.log"],   // docs/BUILD-PLAN.md still names it
  "2026-11-03-fresh-temp": [600, "- 2026-11-03 10:00 · เสร็จ · @", "a.log"],   // its folder in the temp folder was just written
  "2026-12-02-kept": [600, "- 2026-12-02 10:00 · เสร็จ · @", "keep/a.docx"],
};
const NAMED = ["2026-11-01-cited", "2026-11-02-plan", "2026-11-03-fresh-temp"];

function withProject(run) {
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "sqt-sweep-"))), team = join(root, ".claude", "superuser"), outside = realpathSync.native(mkdtempSync(join(tmpdir(), "sqt-sweep-temp-")));
  try {
    mkdirSync(join(team, "log"), { recursive: true });
    writeFileSync(join(team, "CONTEXT.md"), Object.entries(TASKS).map(([name, [, line]]) => line.replace("@", `.workspace/${name}/`)).filter(Boolean).join("\n"));
    for (const [name, [hours, , file]] of Object.entries(TASKS)) {
      const dir = join(root, ".workspace", name), path = join(dir, file), at = new Date(NOW - hours * HOUR);
      mkdirSync(join(path, ".."), { recursive: true });
      writeFileSync(path, "x".repeat(1000));
      if (name.endsWith("-kept")) { writeFileSync(join(dir, "b.log"), "x"); utimesSync(join(dir, "b.log"), at, at); }
      for (const p of [path, join(path, ".."), dir]) utimesSync(p, at, at);
    }
    writeFileSync(join(root, ".workspace", ".gitignore"), MARKER);   // made by the hook
    mkdirSync(join(root, "docs"));
    writeFileSync(join(root, "docs", "BUILD-PLAN.md"), "ค้างอยู่ 2026-11-02-plan");
    writeFileSync(join(outside, "new.txt"), "x");
    writeFileSync(join(root, ".workspace/2026-11-03-fresh-temp/paths.txt"), `temp ${outside}\n`);
    for (const p of ["2026-11-03-fresh-temp/paths.txt", "2026-11-03-fresh-temp"]) utimesSync(join(root, ".workspace", p), new Date(NOW - 600 * HOUR), new Date(NOW - 600 * HOUR));
    utimesSync(join(outside, "new.txt"), new Date(NOW), new Date(NOW));
    return run({ root, team, outside, left: () => readdirSync(join(root, ".workspace")).filter((name) => name !== ".gitignore").sort() });
  } finally { for (const dir of [root, outside]) rmSync(dir, { recursive: true, force: true }); }
}
const clean = (root, free) => sweep(root, { now: NOW, free, isReal: true, leftovers: () => [] });

test("finished and quiet folders go · open, unmerged, unclear and fresh ones stay with a reason", () => withProject(({ root, left, outside }) => {
  const result = clean(root, 100);
  assert.deepEqual(result.cleared.map((r) => r.name).sort(), ["2026-12-01-unknown", "2026-12-02-kept", "2026-12-27-done"]);
  assert.deepEqual(left(), [...NAMED, "2026-12-02-kept", "2026-12-19-unknown", "2026-12-20-more", "2026-12-20-open", "2026-12-20-patch", "2026-12-27-done-today"]);
  assert.ok(existsSync(join(root, ".workspace/2026-12-02-kept/keep/a.docx")) && existsSync(join(outside, "new.txt")));
  assert.equal(clean(root, 100).cleared.length, 0, "a folder that only holds keep/ is not cleared again");
  assert.deepEqual(result.waiting.map((r) => r.name).sort(), ["2026-11-01-cited", "2026-11-02-plan", "2026-12-19-unknown", "2026-12-20-more", "2026-12-20-open", "2026-12-20-patch"]);
}));

test("a folder still in _to_delete, the name before 2026-12-31, follows the same rules", () => withProject(({ root, left }) => {
  const old = (name) => join(root, "_to_delete", name);
  mkdirSync(join(root, "_to_delete"));
  for (const name of ["2026-12-27-done", "2026-12-20-open"]) renameSync(join(root, ".workspace", name), old(name));
  const result = clean(root, 100);
  assert.ok(result.cleared.some((r) => r.name === "2026-12-27-done") && !existsSync(old("2026-12-27-done")));
  assert.ok(existsSync(old("2026-12-20-open")) && left().includes("2026-12-20-patch"));
}));

test("a .workspace/ the user had before the hook: a folder no tracker names stays, a finished task still goes", () => withProject(({ root, left }) => {
  writeFileSync(join(root, ".workspace", ".gitignore"), "*\n");
  const result = clean(root, 100);
  assert.ok(left().includes("2026-12-01-unknown") && !left().includes("2026-12-27-done"));
  assert.match(result.waiting.find((r) => r.name === "2026-12-01-unknown").why, /was there before the hook/);
}));

test("a folder with files in git stays, under both names", () => withProject(({ root, left }) => {
  mkdirSync(join(root, "_to_delete"));
  renameSync(join(root, ".workspace/2026-12-01-unknown"), join(root, "_to_delete/2026-12-01-unknown"));
  const git = (...args) => execFileSync("git", ["-C", root, ...args], { stdio: "ignore" });
  git("init"); git("add", "-f", ".workspace/2026-12-27-done/a.log", "_to_delete/2026-12-01-unknown/a.log");
  const result = clean(root, 100);
  assert.ok(left().includes("2026-12-27-done") && existsSync(join(root, "_to_delete/2026-12-01-unknown/a.log")));
  assert.equal(result.waiting.filter((r) => /git tracks files/.test(r.why)).length, 2);
}));

test("a folder with keep/ or backup/ further in, or a program running there, stays", () => withProject(({ root, left }) => {
  const names = ["2026-12-27-done", "2026-12-01-unknown"], [done, unknown] = names.map((name) => join(root, ".workspace", name));
  mkdirSync(join(done, "round1", "keep"), { recursive: true });
  writeFileSync(join(done, "round1", "keep", "final.png"), "x");
  writeFileSync(join(unknown, "wait.mjs"), "setTimeout(() => {}, 60000)");
  const old = new Date(NOW - 600 * HOUR);
  for (const p of ["round1/keep/final.png", "round1/keep", "round1", "."]) utimesSync(join(done, p), old, old);
  for (const p of ["wait.mjs", "."]) utimesSync(join(unknown, p), old, old);
  const program = spawn(process.execPath, [join(unknown, "wait.mjs")], { stdio: "ignore" });
  try {
    const { waiting } = clean(root, 100);
    assert.ok(names.every((name) => left().includes(name)));
    assert.match(waiting.find((r) => r.name === names[0]).why, /further in/);
    assert.match(waiting.find((r) => r.name === names[1]).why, /still runs/);
  } finally { program.kill(); }
}));

test("a folder another checkout still works on stays", () => withProject(({ root, outside, left }) => {
  const git = (...args) => execFileSync("git", ["-C", root, "-c", "user.name=t", "-c", "user.email=t@example.com", ...args], { stdio: "ignore" });
  git("init"); git("commit", "--allow-empty", "-m", "x"); git("worktree", "add", join(outside, "b"), "-b", "b");
  mkdirSync(join(outside, "b/.claude/superuser"), { recursive: true });
  writeFileSync(join(outside, "b/.claude/superuser/CONTEXT.md"), "- 2026-12-28 10:00 · ทำอยู่ · .workspace/2026-12-27-done/\n- รายงานอยู่ใน .workspace/2026-12-01-unknown/");
  assert.deepEqual(clean(root, 100).cleared.map((r) => r.name), ["2026-12-02-kept"]);
  assert.ok(left().includes("2026-12-27-done") && left().includes("2026-12-01-unknown"));
}));

test("a waiting folder keeps its files but not what a build makes again · an open one keeps all", () => withProject(({ root }) => {
  const parts = ["2026-12-20-patch", "2026-12-20-open"].map((name) => join(root, ".workspace", name, "crate"));
  const at = new Date(NOW - 200 * HOUR);
  for (const crate of parts) {
    mkdirSync(join(crate, "target/debug/deps"), { recursive: true });
    for (const file of ["Cargo.toml", "target/debug/app.exe", "target/debug/deps/a.rlib"]) writeFileSync(join(crate, file), "x");
    for (const p of [...readdirSync(crate, { recursive: true }).map((f) => join(crate, f)), crate, join(crate, "..")]) utimesSync(p, at, at);
  }
  clean(root, 100);
  assert.deepEqual(parts.map((crate) => existsSync(join(crate, "target/debug/deps"))), [false, true]);
  assert.ok(existsSync(join(parts[0], "target/debug/app.exe")) && existsSync(join(parts[0], "Cargo.toml")));
}));

test("a waiting folder keeps build output that is tracked, listed as keep, in use, or open elsewhere", () => withProject(({ root }) => {
  const app = join(root, ".workspace/2026-12-20-patch/app"), modules = join(app, "node_modules"), at = new Date(NOW - 200 * HOUR);
  mkdirSync(join(modules, "a"), { recursive: true });
  for (const file of ["package-lock.json", "node_modules/a/index.js"]) writeFileSync(join(app, file), "x");
  const age = () => { for (const p of [...readdirSync(join(app, ".."), { recursive: true }).map((f) => join(app, "..", f)), join(app, "..")]) utimesSync(p, at, at); };
  const stays = (message) => { age(); clean(root, 100); assert.ok(existsSync(modules), message); };

  writeFileSync(join(app, "../paths.txt"), "keep .workspace/2026-12-20-patch/app/node_modules\n");
  stays("listed as keep");
  rmSync(join(app, "../paths.txt"));

  execFileSync("git", ["init", "-q", app]);
  execFileSync("git", ["-C", app, "add", "-A"], { stdio: "ignore" });
  stays("tracked by git");
  rmSync(join(app, ".git"), { recursive: true, force: true });

  writeFileSync(join(app, ".git"), "gitdir: /gone/.git/worktrees/app\n");
  stays("its repository cannot be read");
  rmSync(join(app, ".git"));

  mkdirSync(join(modules, "dep/.git"), { recursive: true });
  stays("another repository inside");
  rmSync(join(modules, "dep"), { recursive: true });

  const tracker = join(root, ".claude/superuser/CONTEXT.md"), before = readFileSync(tracker, "utf8");
  writeFileSync(tracker, `${before}\n- 2026-12-28 10:00 · ทำอยู่ · .workspace/2026-12-20-patch/`);
  stays("open");
  writeFileSync(tracker, before);

  start(join(app, ".."), "server", `"${process.execPath}" -e "setInterval(() => {}, 1000)"`);
  try { stays("a program started for it still runs"); } finally { stop(join(app, "..")); }

  age();
  clean(root, 100);
  assert.ok(!existsSync(modules) && existsSync(join(app, "package-lock.json")), "nothing holds it: it goes");
}));

test("a program that runs in a folder further in, and does not name it, keeps the whole task folder", () => withProject(({ root }) => {
  const dir = join(root, ".workspace", "2026-12-27-done"), at = new Date(NOW - 30 * HOUR);
  mkdirSync(join(dir, "app"));
  writeFileSync(join(dir, "app", "server.mjs"), "setInterval(() => {}, 1000)");
  for (const path of [join(dir, "app", "server.mjs"), join(dir, "app"), dir]) utimesSync(path, at, at);
  const server = spawn(process.execPath, ["server.mjs"], { cwd: join(dir, "app"), stdio: "ignore" });
  try {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500);
    if (process.platform === "darwin") return;   // ps shows no folder there, and a folder in use can be renamed
    assert.ok(!clean(root, 100).cleared.some((r) => r.name === "2026-12-27-done"));
    assert.ok(existsSync(join(dir, "a.log")) && existsSync(join(dir, "app", "server.mjs")));
  } finally { server.kill(); }
}));

test("a sweep that was stopped half way: the folder gets its name back", () => withProject(({ root, left }) => {
  const dir = join(root, ".workspace", "2026-12-20-open");
  renameSync(dir, `${dir}.checking`);
  writeFileSync(join(root, ".claude/superuser/log/sweep-moving.txt"), dir);
  mkdirSync(join(root, ".workspace", "mine.checking"));
  clean(root, 100);
  assert.ok(left().includes("2026-12-20-open") && left().includes("mine.checking"), "a folder of the person keeps its name");
  assert.deepEqual(left().filter((name) => name.endsWith(".checking")), ["mine.checking"]);
}));

test("low disk shortens the waits but keeps every check", () => withProject(({ root, left }) => {
  clean(root, 5);
  assert.deepEqual(left(), [...NAMED, "2026-12-02-kept", "2026-12-20-more", "2026-12-20-open", "2026-12-20-patch"]);
}));

test("without --yes nothing is deleted", () => withProject(({ root, left }) => {
  assert.equal(sweep(root, { now: NOW, free: 100, leftovers: () => [] }).cleared.length, 3);
  assert.equal(left().length, Object.keys(TASKS).length);
}));

test("starts at most every 6 hours, hourly on a low disk · tells the agent once", () => withProject(({ root, team }) => {
  assert.ok(sweepIsDue(root, team, { free: 100 }));
  writeFileSync(join(team, "log", "sweep-started"), "");
  const at = (hours) => ({ now: statSync(join(team, "log", "sweep-started")).mtimeMs + hours * HOUR });
  assert.deepEqual([[2, 100], [2, 5], [7, 100]].map(([hours, free]) => sweepIsDue(root, team, { ...at(hours), free })), [false, true, true]);
  writeFileSync(join(team, "log", "sweep.json"), JSON.stringify(clean(root, 5)));
  assert.match(sweepNotice(team), /5\.0 GB free \(low\) · cleared \d+ .*2026-12-20-patch/);
  assert.equal(sweepNotice(team), "");
  assert.ok(JSON.parse(readFileSync(join(team, "log", "sweep.json"), "utf8")).told);
}));

test("a waiting folder is tested once for all its build leftovers, and each of them goes", () => withProject(({ root }) => {
  const dir = join(root, ".workspace", "2026-12-20-patch"), at = new Date(NOW - 200 * HOUR);
  for (let i = 0; i < 30; i++) { mkdirSync(join(dir, `p${i}`, "__pycache__"), { recursive: true }); writeFileSync(join(dir, `p${i}`, "__pycache__", "a.pyc"), "x"); }
  for (const p of [...readdirSync(dir, { recursive: true }).map((f) => join(dir, f)), dir]) utimesSync(p, at, at);
  clean(root, 100);
  assert.deepEqual(readdirSync(dir, { recursive: true }).filter((f) => f.includes("__pycache__")), []);
  assert.ok(existsSync(join(dir, "work.patch")));
}));

test("a folder made again while its old one waits for its name: both stay, and the agent is told each time", () => withProject(({ root, left }) => {
  const dir = join(root, ".workspace", "2026-12-20-open");
  mkdirSync(`${dir}.checking`);
  writeFileSync(join(root, ".claude/superuser/log/sweep-moving.txt"), dir);
  for (let round = 0; round < 2; round++) assert.match(clean(root, 100).waiting.find((r) => r.name === "2026-12-20-open.checking")?.why ?? "", /made again/);
  assert.ok(left().includes("2026-12-20-open") && left().includes("2026-12-20-open.checking"));
}));

test("keep/ further in a temp folder that paths.txt names keeps the task folder", () => withProject(({ root, outside }) => {
  mkdirSync(join(outside, "round1", "keep"), { recursive: true });
  const old = new Date(NOW - 600 * HOUR);
  for (const p of ["new.txt", "round1/keep", "round1", "."]) utimesSync(join(outside, p), old, old);
  assert.match(clean(root, 100).waiting.find((r) => r.name === "2026-11-03-fresh-temp")?.why ?? "", /further in/);
  assert.ok(existsSync(join(outside, "round1", "keep")));
}));
