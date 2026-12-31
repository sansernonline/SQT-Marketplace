#!/usr/bin/env node
// Show every task folder in .workspace/ (and in _to_delete/, its name before 2026-12-31) with its status, age and size, so finished work is visible without moving folders (../guide.md step 9)
//   node task-folders.mjs [project root]              summary · folders still open · delete candidates
//   node task-folders.mjs [project root] --all        one line per folder
//   node task-folders.mjs [project root] --days 30    how old a candidate must be (default 14, counted from the date in the folder name)
//   node task-folders.mjs [project root] --plan       also write the candidates to .workspace/delete-plan.txt · deletes nothing · then run delete-plan-check.mjs
//   node task-folders.mjs --self-test
// Status comes from the tracker, never from the folder: the newest line in .claude/superuser/ CONTEXT.md · CONTEXT-archive.md · HISTORY.md
// that cites .workspace/<folder> ("newest" = the date and time the line starts with; a tie keeps the open reading)
// One line often covers several tasks, so the status word that counts is the last one before the citation, else the first after it
//   open    = an open word (ทำอยู่ · ค้างอยู่ · ติด · รออนุมัติ · รอยืนยัน · ต่อไป: · doing · blocked · pending · next:)
//   done    = เสร็จ or done, or the folder is cited only in HISTORY.md (closed work)
//   cited   = cited with no status word · none = cited nowhere
//   undated = no date at the start of the name (a tool's fixed folder such as bench/, or an old folder) · age from the folder's own time
// Candidate = done or none, at least --days old · undated, open, cited and any folder with files in git never are · the agent opens each one and clears it with clear-task.mjs when unused (../guide.md step 11)
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, existsSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { HOMES } from "./work-folder.mjs";

// The working folder, and its name before 2026-12-31: older tasks stay where they are until they are cleared, so both are read
export { HOMES };
const IN_HOME = "(?:(?<![a-z0-9][-_]?)\\.workspace|_to_delete)[\\\\/]+";
export const TASK_PATH = new RegExp(`${IN_HOME}[\\w.-]+`, "gi");
export const TASK = /^(\d{4}-\d{2}-\d{2})-[a-z0-9-]+$/;
// ติด only as a whole word: Thai has no spaces, and ติดตั้ง ติดต่อ ติดตาม are not status words
// A negated done word ("ยังไม่เสร็จ" · "not done") is open; listing it first lets it win over the bare done word
const OPEN = "ยังไม่เสร็จ|ไม่เสร็จ|\\bnot (?:yet )?done\\b|ทำอยู่|ค้างอยู่|ค้าง:|รออนุมัติ|รอผู้ใช้|รอยืนยัน|ต่อไป:|ติด(?=[\\s:·*)|]|$)|\\b(?:doing|in progress|blocked|pending|awaiting|next:)";
const DONE = "เสร็จ|\\bdone\\b";
const WORD = new RegExp(`(${OPEN})|(${DONE})`, "gi");
const STAMP = /^\s*(?:[-*]\s*)?\**(\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2})?)/;
const DAY = 86400000;

const lines = (f) => (existsSync(f) ? readFileSync(f, "utf8").split(/\r?\n/) : []);
// Either folder name, either slash and any letter case: Windows paths are often cited as .workspace\name
const citation = (name) => new RegExp(`${IN_HOME}${name}(?![a-z0-9-])`, "i");
const cites = (line, name) => citation(name).test(line);
const stampOf = (line) => (line.match(STAMP)?.[1] ?? "").replace("T", " ");

// The status word nearest the citation: the last one before it, else the first one after it
// Folder names are blanked first, so "2026-12-07-pending-check" or "cleanup-done" is not read as a status word
export function lineStatus(line, name) {
  const at = citation(name).exec(line)?.index ?? -1;
  const masked = line.replace(TASK_PATH, (m) => " ".repeat(m.length));
  const words = [...masked.matchAll(WORD)].map((m) => ({ at: m.index, open: Boolean(m[1]) }));
  const hit = words.filter((w) => w.at < at).at(-1) ?? words.find((w) => w.at > at);
  return hit ? (hit.open ? "open" : "done") : "cited";
}

export function bytesIn(dir) {
  let total = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) total += bytesIn(p);
    else if (e.isFile()) { try { total += statSync(p).size; } catch { /* removed while counting */ } }
  }
  return total;
}

// tracker = { live: lines of CONTEXT.md and CONTEXT-archive.md, history: lines of HISTORY.md }
export function statusOf(name, tracker) {
  const live = tracker.live.filter((l) => cites(l, name));
  if (!live.length) return tracker.history.some((l) => cites(l, name)) ? "done" : "none";
  const newest = live.map(stampOf).sort().at(-1);
  const top = live.filter((l) => stampOf(l) === newest);
  const found = top.map((l) => lineStatus(l, name));
  return ["open", "done", "cited"].find((s) => found.includes(s));
}

// For clear-task.mjs: every tracker line that cites the task, with the heading and the parent bullet it stands under
// HISTORY.md counts when no other file cites the task
export function citingLines(name, tracker) {
  const from = (all) => all.flatMap((line, i) => {
    if (!cites(line, name)) return [];
    const indent = (l) => l.match(/^\s*/)[0].length, above = all.slice(0, i).reverse();
    const heading = above.find((l) => /^#+\s/.test(l)) ?? "";
    const parent = indent(line) ? above.find((l) => l.trim() && indent(l) < indent(line)) ?? "" : "";
    return [{ line: line.trim(), under: [heading, parent].map((l) => l.trim()).filter(Boolean).join(" > ") }];
  });
  const live = from(tracker.live);
  return live.length ? live : from(tracker.history);
}

// Wider words that may mean work remains: marked for the reader, never a refusal, because a finished task's line often holds them too
const HINT = /ค้าง|เหลือ|ต่อไป|กำลังทำ|ทำต่อ|ยังเปิด|ยังไม่|(?<![ก-ฮะ-ูเ-์])รอ(?![บดงย])|รับโดย|\b(?:todo|in[- ]progress|next step|waiting|remaining)\b/i;
const bare = (r) => `${r.under} ${r.line}`.replace(TASK_PATH, " ");
export const mayRemain = (r) => HINT.test(bare(r));

// The first citing line with an open word, or null · a line older than the newest line with a status does not count (a date with no time counts as that whole day)
export function openLine(name, tracker) {
  const rows = citingLines(name, tracker).map((r) => ({ ...r, stamp: stampOf(r.line), open: new RegExp(OPEN, "i").test(bare(r)), done: new RegExp(DONE, "i").test(bare(r)) }));
  const newest = rows.filter((r) => r.open || r.done).map((r) => r.stamp).sort().at(-1) ?? "";
  const hit = rows.find((r) => r.open && (!r.stamp || r.stamp >= newest || (r.stamp.length === 10 && newest.startsWith(r.stamp))));
  return hit ? [hit.under, hit.line].filter(Boolean).join(" > ") : null;
}

export function readTracker(root) {
  const team = join(root, ".claude", "superuser");
  return { live: [...lines(join(team, "CONTEXT.md")), ...lines(join(team, "CONTEXT-archive.md"))], history: lines(join(team, "HISTORY.md")) };
}

const nearestGit = (dir) => existsSync(join(dir, ".git")) ? dir : dirname(dir) === dir ? null : nearestGit(dirname(dir));
const TRACKED = "git tracks files in it: committed work, not temporary", OWN = "its working folder is a git repository of its own";
const UNREADABLE = "git cannot read this repository, so it may hold committed work · git status in the project says why";
/** Why a task folder is someone's work and not temporary, or "" · where a .git is there but git gives no answer (not installed, damaged), nothing goes on a guess */
export function trackedTasks(root) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^GIT_/i.test(name)));   // GIT_DIR and the like point at another repository
  const git = (...args) => spawnSync("git", ["-C", root, ...args], { encoding: "utf8", windowsHide: true, maxBuffer: 2 ** 28, env });
  const why = (rest) => (home, name) => (existsSync(join(root, home, ".git")) ? OWN : rest(home, name));
  const repository = nearestGit(realpathSync.native(root));
  if (!repository) return why(() => "");
  const [top, prefix = ""] = (git("rev-parse", "--show-toplevel", "--show-prefix").stdout ?? "").split(/\r?\n/);
  // A damaged .git makes git answer for a repository further up
  if (!top || realpathSync.native(top) !== repository) return why(() => UNREADABLE);
  // icase: git may have recorded another letter case than the disk, for the working folder or a folder above it
  const { status, stdout } = git("ls-files", "-z", "--full-name", "--", ...HOMES.map((home) => `:(top,icase,literal)${prefix}${home}`));
  if (status !== 0) return why(() => UNREADABLE);
  const depth = prefix.split("/").length - 1;
  const tasks = new Set(stdout.toLowerCase().split("\0").map((path) => path.split("/").slice(depth, depth + 2).join("/")));
  return why((home, name) => (tasks.has(`${home}/${name}`.toLowerCase()) ? TRACKED : ""));
}

export function scan(root, { now = Date.now(), days = 14 } = {}) {
  const homes = HOMES.filter((home) => statSync(join(root, home), { throwIfNoEntry: false })?.isDirectory());
  if (!homes.length) return null;
  const tracker = readTracker(root), isTracked = trackedTasks(root);
  const inside = (home) => readdirSync(join(root, home), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => ({ home, name: e.name }));
  return homes.flatMap(inside).map((e) => {
    const full = join(root, e.home, e.name), date = e.name.match(TASK)?.[1];
    const since = date ? Date.parse(`${date}T00:00:00`) : statSync(full).mtimeMs;
    const status = date ? statusOf(e.name, tracker) : "undated";
    const ageDays = Number.isNaN(since) ? null : Math.max(0, Math.floor((now - since) / DAY));
    const tracked = isTracked(e.home, e.name);
    const candidate = !tracked && (status === "done" || status === "none") && ageDays != null && ageDays >= days;
    return { name: e.name, home: e.home, path: full, status, tracked, ageDays, bytes: bytesIn(full), candidate };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

export const mb = (n) => `${(n / 1048576).toFixed(n < 10485760 ? 1 : 0)} MB`;
const row = (f) => `  ${f.status.padEnd(7)} ${String(f.ageDays ?? "-").padStart(3)}d ${mb(f.bytes).padStart(8)}  ${f.home}/${f.name}`;

export function writePlan(root, folders, days, today) {
  const plan = join(root, HOMES.find((home) => existsSync(join(root, home))), "delete-plan.txt");
  if (existsSync(plan)) return `not written: ${plan} already exists · read it, then delete or rename it and run again`;
  const picked = folders.filter((f) => f.candidate).map((f) => `${f.home}/${f.name}`);
  writeFileSync(plan, [`# task-folders.mjs ${today} · done or cited nowhere, at least ${days} days old · the owner reviews before anything is deleted`, ...picked, ""].join("\n"));
  return `wrote ${picked.length} folder(s) to ${plan} · nothing deleted · next: node delete-plan-check.mjs "${plan}"`;
}

export function report(folders, { all = false, days = 14 } = {}) {
  const count = (s) => folders.filter((f) => f.status === s).length;
  const out = [`task folders: ${folders.length} folders · ${mb(folders.reduce((n, f) => n + f.bytes, 0))} · open ${count("open")} · done ${count("done")} · cited ${count("cited")} · none ${count("none")} · undated ${count("undated")}`];
  if (all) return [...out, ...folders.map(row)];
  const open = folders.filter((f) => f.status === "open");
  if (open.length) out.push("open, keep:", ...open.map(row));
  const cand = folders.filter((f) => f.candidate);
  out.push(`delete candidates (done or none, at least ${days} days): ${cand.length} · ${mb(cand.reduce((n, f) => n + f.bytes, 0))}`, ...cand.slice(0, 15).map(row));
  if (cand.length > 15) out.push(`  … ${cand.length - 15} more · --all lists every folder`);
  return out;
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./task-folders.test.mjs").then((t) => t.selfTest());
  const d = argv.indexOf("--days"), days = d >= 0 ? Number(argv[d + 1]) : 14;
  if (d >= 0 && !(days >= 0)) return fail("--days needs a number of days, such as --days 30");
  const root = resolve(argv.find((a, i) => !a.startsWith("--") && (d < 0 || i !== d + 1)) ?? ".");
  const folders = scan(root, { days });
  if (!folders) return fail(`no ${HOMES.join("/ or ")}/ in ${root} · pass the project root, such as node task-folders.mjs "<project root>"`);
  console.log(report(folders, { all: argv.includes("--all"), days }).join("\n"));
  if (argv.includes("--plan")) console.log(writePlan(root, folders, days, new Date().toISOString().slice(0, 10)));
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("task-folders.mjs")) main(process.argv.slice(2));
