#!/usr/bin/env node
// save-state.mjs — write down where the work stands before the computer is shut down (the /save-state command)
//   node save-state.mjs [--root <dir>]     create handoff/<date>-<time>-save-state.md and print its path
//   node save-state.mjs --check <file>     READY when nothing is left to fill in, else lists what is missing and exits 1
// The script writes only what it can read: open requests and the state of every worktree. The agent fills in the rest.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { redact } from "../../../hooks/superuser-hook.mjs";

const MAX_FILES = 15;
const MAX_OUTPUT = 256 * 1024 * 1024; // a repo with thousands of new files lists more than the default 1 MB
const TEAM = join(".claude", "superuser");
const OPEN = /^(ทำอยู่|ติด|รออนุมัติ|ค้างอยู่)/;
const BLANK = /\(เติม:[^)]*\)/g;

// null = git said no (not a repo, no upstream, no commit yet, folder gone)
function git(root, ...args) {
  try { return execFileSync("git", ["-c", "core.quotepath=off", ...args], { cwd: root, encoding: "utf8", maxBuffer: MAX_OUTPUT, stdio: ["ignore", "pipe", "ignore"] }).trimEnd(); } catch { return null; }
}

// Every folder of this repo: { path, branch, files, ahead, unpushed } · [] = not a git repo
// files: null = git could not read the folder · ahead: null = the branch has no upstream, then unpushed = commits on no remote
export function worktrees(root) {
  const list = git(root, "worktree", "list", "--porcelain");
  if (list === null) return [];
  return list.split(/\r?\n\r?\n/).filter((block) => !/^(bare|prunable)/m.test(block)).map((block) => {
    const path = block.match(/^worktree (.+)$/m)[1];
    const ahead = git(path, "rev-list", "--count", "@{upstream}..HEAD"), status = git(path, "status", "--porcelain");
    return {
      path,
      branch: block.match(/^branch refs\/heads\/(.+)$/m)?.[1] ?? "(detached)",
      files: status === null ? null : status.split("\n").filter(Boolean).map((line) => line.slice(3)),
      ahead: ahead === null ? null : Number(ahead),
      unpushed: ahead === null ? Number(git(path, "rev-list", "--count", "HEAD", "--not", "--remotes") ?? 0) : 0,
    };
  });
}

// Branches with commits on no remote that no folder has checked out
function loneBranches(root, trees) {
  const tips = git(root, "log", "--branches", "--not", "--remotes", "--simplify-by-decoration", "--decorate-refs=refs/heads", "--format=%D") ?? "";
  const open = new Set(trees.map((tree) => tree.branch));
  return tips.split(/\n|, /).map((name) => name.replace(/^HEAD -> /, "")).filter((name) => name && name !== "HEAD" && !open.has(name));
}

// Rows of requests.md that are still open, in the user's own words
export function openRequests(text) {
  return text.split(/\r?\n/).flatMap((line) => {
    const cells = line.split(/(?<!\\)\|/).map((cell) => cell.trim());
    return /^R\d/.test(cells[1] ?? "") && OPEN.test(cells.at(-2)) ? [{ id: cells[1], text: cells.slice(3, -2).join("|"), status: cells.at(-2) }] : [];
  });
}

// The list keeps 300 characters of a request, and older rows were cut with no mark
const LIST_CHARS = 300;
const asWritten = (r) => `- ${r.id} (${r.status}): "${redact(r.text, LIST_CHARS * 2)}"${r.text.length >= LIST_CHARS - 1 ? " (เติม: ข้อความนี้ถูกตัดท้าย คัดลอกส่วนที่เหลือจากแชท)" : ""}`;

const describe = (tree) => {
  const files = tree.files === null ? "อ่านสถานะไม่ได้ ต้องเปิดดูเอง" : tree.files.length ? `ยังไม่ commit ${tree.files.length} ไฟล์: ${tree.files.slice(0, MAX_FILES).join(", ")}${tree.files.length > MAX_FILES ? ` และอีก ${tree.files.length - MAX_FILES}` : ""}` : "commit ครบ";
  const push = tree.ahead === null ? `branch นี้ยังไม่ผูกกับ remote มี ${tree.unpushed} commit ที่ไม่อยู่บน remote ใด` : tree.ahead ? `ยังไม่ push ${tree.ahead} commit` : "push ครบ";
  return `- \`${tree.path}\` · branch \`${tree.branch}\` · ${files} · ${push}`;
};

export function buildState({ stamp, trees, requests, stashes = [], branches = [], gitBroken = false }) {
  return `# งานที่พักไว้ ${stamp}

## คำสั่งของผู้ใช้ (คำต่อคำ)
${requests.map((r) => `${asWritten(r)}\n`).join("")}(เติม: คำสั่งของแชทนี้ที่ยังไม่เสร็จและไม่อยู่ในรายการข้างบน คัดลอกคำต่อคำจากแชท หรือเขียนว่าครบแล้ว)

## อยู่ตรงไหน
(เติม: ทำอะไรเสร็จแล้ว อะไรทำค้างอยู่ และไฟล์ไหน)

## สภาพของโฟลเดอร์
${trees.map(describe).join("\n") || (gitBroken ? "- อ่าน git ไม่ได้ ต้องเปิดดูเอง" : "- ไม่ใช่ git")}${stashes.map((line) => `\n- งานที่พักใน git stash: ${line}`).join("")}${branches.length ? `\n- branch อื่นที่มี commit ไม่อยู่บน remote: ${branches.join(", ")}` : ""}

## ตัดสินใจและรู้แล้ว
(เติม: สิ่งที่เลือกพร้อมเหตุผล สิ่งที่ลองแล้วไม่ได้ผล และข้อมูลที่หาใหม่จะเสียเวลา)

## งานเบื้องหลังที่หยุดไป
(เติม: คำสั่งหรือ agent ที่หยุด ทำถึงไหน เริ่มใหม่อย่างไร หรือเขียนว่าไม่มี)

## ขั้นถัดไป
(เติม: ขั้นแรกที่เริ่มทำได้ทันที แล้วขั้นต่อไปตามลำดับ)
`;
}

const inGitFolder = (start) => existsSync(join(start, ".git")) || (dirname(start) !== start && inGitFolder(dirname(start)));

// The nearest folder at or above start that holds the team files · the home folder keeps the machine's own queue, not a project
function teamHome(start) {
  for (let dir = resolve(start); ; dir = dirname(dir)) {
    if (dir !== resolve(homedir()) && existsSync(join(dir, TEAM)) && !existsSync(join(dir, ".claude", "projects"))) return dir;
    if (dirname(dir) === dir) return null;
  }
}

export function save(root, now = new Date()) {
  const trees = worktrees(root);
  // A worktree usually has no .claude/superuser of its own: the team files live in or above the main folder, which git lists first
  const home = teamHome(root) ?? (trees.length ? teamHome(trees[0].path) : null) ?? trees[0]?.path ?? root;
  const ledger = join(home, TEAM, "requests.md");
  const stamp = now.toLocaleString("sv-SE").slice(0, 16);
  const folder = join(home, TEAM, "handoff");
  const file = join(folder, `${stamp.replace(" ", "-").replace(":", "")}-save-state.md`);
  mkdirSync(folder, { recursive: true });
  // wx: a second save in the same minute stops here and never replaces the first
  const stashes = (git(root, "stash", "list") ?? "").split("\n").filter(Boolean);
  writeFileSync(file, buildState({ stamp, trees, stashes, branches: loneBranches(root, trees), gitBroken: !trees.length && inGitFolder(resolve(root)), requests: existsSync(ledger) ? openRequests(readFileSync(ledger, "utf8")) : [] }), { flag: "wx" });
  return { file, shared: git(home, "rev-parse", "--is-inside-work-tree") === "true" && git(home, "check-ignore", file) === null };
}

export const missing = (text) => text.match(BLANK) ?? [];

function main(argv) {
  const value = (name) => argv[argv.indexOf(name) + 1];
  if (argv.includes("--check")) {
    const file = value("--check");
    if (!file || !existsSync(file)) { console.error(`file not found: ${file ?? "(none given)"} · use the path that save-state.mjs printed`); return 1; }
    const left = missing(readFileSync(file, "utf8"));
    console.log(left.length ? `NOT READY · fill in ${left.length} place(s):\n${left.join("\n")}` : `READY · ${basename(file)}`);
    return left.length ? 1 : 0;
  }
  const { file, shared } = save(resolve(argv.includes("--root") ? value("--root") : "."));
  console.log(file);
  if (shared) console.log("WARNING git does not ignore this file: do not commit it, or add .claude/superuser/handoff/ to .gitignore");
  console.log("next: fill in every (เติม: ...) then run --check on this file");
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.exitCode = main(process.argv.slice(2)); } catch (e) { console.error(`ERROR ${e.message}`); process.exitCode = 1; }
}
