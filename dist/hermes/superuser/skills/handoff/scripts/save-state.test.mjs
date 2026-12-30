import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { redact } from "./redact.mjs";
import { buildState, missing, openRequests, save, worktrees } from "./save-state.mjs";

const SCRIPT = fileURLToPath(new URL("./save-state.mjs", import.meta.url));
const LEDGER = `# คำขอของผู้ใช้

| id | เวลา | ข้อความ | สถานะ |
|---|---|---|---|
| R2.1 | 2026-12-29T13:55:22.251Z | ทำ a \\| b ต่อ | ทำอยู่ |
| R1 | 2026-12-29T13:00:00.000Z | งานเก่า | เสร็จ |
`;

function inFolder(run) {
  const dir = realpathSync.native(mkdtempSync(join(tmpdir(), "save-state-")));
  try { return run(dir); } finally { rmSync(dir, { recursive: true, force: true }); }
}
function repo(dir) {
  const main = join(dir, "main"), git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...args], { cwd: main, stdio: "pipe" });
  mkdirSync(join(main, ".claude", "superuser"), { recursive: true });
  git("init", "-b", "main");
  writeFileSync(join(main, ".gitignore"), ".claude/\n");
  git("add", ".");
  git("commit", "-m", "start");
  git("worktree", "add", join(dir, "task"), "-b", "claude/task");
  writeFileSync(join(main, ".claude", "superuser", "requests.md"), LEDGER);
  writeFileSync(join(dir, "task", "งานใหม่.txt"), "x");
  return { main, task: join(dir, "task") };
}

test("openRequests: only open rows, words kept, a | inside the text survives", () => {
  assert.deepEqual(openRequests(LEDGER), [{ id: "R2.1", text: "ทำ a \\| b ต่อ", status: "ทำอยู่" }]);
});

test("a password stays out, a cut request says so, and this chat's own request always has a place to fill in", () => {
  const long = "ก".repeat(300), text = buildState({ stamp: "x", trees: [], requests: [{ id: "R1", status: "ทำอยู่", text: "ใช้ password=Hunter2pass" }, { id: "R2", status: "ทำอยู่", text: long }] });
  assert.ok(!text.includes("Hunter2pass"));
  assert.match(text, /R2 .*ถูกตัดท้าย/);
  assert.match(text, /เติม: คำสั่งของแชทนี้/);
  assert.doesNotMatch(text, /R1 .*ถูกตัดท้าย/);
});

test("save from a worktree: file goes to the main folder with branch, Thai file name and request", () => inFolder((dir) => {
  const { main, task } = repo(dir);
  const { file, shared } = save(task, new Date(2026, 11, 29, 21, 5));
  assert.equal(basename(file), "2026-12-29-2105-save-state.md");
  assert.equal(realpathSync.native(dirname(file)), realpathSync.native(join(main, ".claude", "superuser", "handoff")));
  assert.equal(shared, false);
  const text = readFileSync(file, "utf8");
  for (const part of ["claude/task", "งานใหม่.txt", "ยังไม่ commit 1 ไฟล์", 'R2.1 (ทำอยู่): "ทำ a']) assert.ok(text.includes(part), part);
  assert.ok(!text.includes("งานเก่า"));
  assert.throws(() => save(task, new Date(2026, 11, 29, 21, 5)), /EEXIST/);
}));

test("team folder above the code repo: the file and the open requests come from there", () => inFolder((dir) => {
  const app = join(dir, "app", "src");
  mkdirSync(app, { recursive: true });
  mkdirSync(join(dir, ".claude", "superuser"), { recursive: true });
  writeFileSync(join(dir, ".claude", "superuser", "requests.md"), LEDGER);
  execFileSync("git", ["init"], { cwd: join(dir, "app"), stdio: "pipe" });
  const { file, shared } = save(app);
  assert.equal(shared, false);
  assert.equal(realpathSync.native(dirname(file)), realpathSync.native(join(dir, ".claude", "superuser", "handoff")));
  assert.ok(readFileSync(file, "utf8").includes("R2.1"));
}));

test("a folder git cannot read is never called clean; stash and unpushed commits are listed", () => inFolder((dir) => {
  const { main, task } = repo(dir);
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...args], { cwd: main, stdio: "pipe" });
  writeFileSync(join(main, ".gitignore"), ".claude/\nx\n");
  git("branch", "ค้างไว้");
  git("stash", "push", "-m", "งานพัก");
  git("worktree", "lock", task);
  rmSync(task, { recursive: true, force: true });
  assert.equal(worktrees(main).find((tree) => tree.branch === "claude/task").files, null);
  const text = readFileSync(save(main).file, "utf8");
  for (const part of ["อ่านสถานะไม่ได้", "งานพัก", "1 commit ที่ไม่อยู่บน remote ใด", "ไม่อยู่บน remote: ค้างไว้"]) assert.ok(text.includes(part), part);
  assert.ok(buildState({ stamp: "x", trees: [], requests: [] }).includes("ไม่ใช่ git"));
}));

test("a password without a colon and a long key are taken out, wherever the text is cut", () => {
  assert.equal(redact("รหัสผ่าน hunter2abc นะ"), "รหัสผ่าน [ตัด] นะ");
  for (const text of ["password hunter2abc", "รหัสผ่านใหม่ hunter2abc", "รหัสผ่านของ db คือ hunter2abc", "รหัสผ่าน HunterTwo!", "password คือ hunter2abc", "รหัสผ่าน wifi: hunter2abc", "password for admin: hunter2abc", "รหัสผ่านของ admin: hunter2abc", "รหัสผ่านฐานข้อมูลลูกค้า: hunter2abc", "รหัสผ่าน admin = hunter2abc", "password ใหม่ hunter2abc", 'password "hunter2abc"', "password HunterTwo!"]) assert.ok(!/hunter/i.test(redact(text)), text);
  for (const text of ["password reset ใช้ไม่ได้", "แก้หน้าลืมรหัสผ่าน C:/app/web/login2.ts ให้หน่อย", "แก้หน้ารหัสผ่าน ดู https://example.com/docs/reset", "แก้หน้ารหัสผ่านใน src/auth2/reset.ts", "tests pass c6cba47a1", "แก้หน้าลืมรหัสผ่าน ไฟล์: src/login.ts", "หน้าเปลี่ยนรหัสผ่าน ขึ้น error: TypeError ตอนกด", "หน้ารหัสผ่าน ขนาดตัวอักษร: 16px", "password for login page: src/auth2.ts", "รหัสผ่านลืมบ่อย เวลา 10:30 น.", "pass --fetch-depth=1"]) assert.equal(redact(text), text);
  assert.equal(redact("ลืมรหัสผ่าน login ไม่ได้"), "ลืมรหัสผ่าน login ไม่ได้");
  assert.ok(!redact(`${"a ".repeat(140)}ghp_${"x".repeat(36)}`, 300).includes("ghp_"));
});

test("no skill script needs the hooks folder, which other tools do not get", () => {
  for (const file of ["save-state.mjs", "pickup.mjs", "log-to-md.mjs", "redact.mjs"]) assert.ok(!/from "[^"]*hooks\//.test(readFileSync(join(dirname(SCRIPT), file), "utf8")), file);
});

test("a broken repo is not called \"not git\"", () => inFolder((dir) => {
  mkdirSync(join(dir, ".git"));
  assert.ok(readFileSync(save(dir).file, "utf8").includes("อ่าน git ไม่ได้"));
}));

test("no git and no ledger: still saves, and asks for the requests", () => inFolder((dir) => {
  const text = readFileSync(save(dir).file, "utf8");
  assert.ok(text.includes("ไม่ใช่ git"));
  assert.equal(missing(text).length, 5);
}));

test("--check: NOT READY with blanks, READY once filled, clear error for a wrong path", () => inFolder((dir) => {
  const { file } = save(dir);
  const check = (path) => spawnSync("node", [SCRIPT, "--check", path], { encoding: "utf8" });
  assert.equal(check(file).status, 1);
  writeFileSync(file, readFileSync(file, "utf8").replace(/\(เติม:[^)]*\)/g, "ครบแล้ว"));
  assert.match(check(file).stdout, /^READY/);
  assert.equal(check(join(dir, "none.md")).status, 1);
  assert.ok(existsSync(file));
}));
