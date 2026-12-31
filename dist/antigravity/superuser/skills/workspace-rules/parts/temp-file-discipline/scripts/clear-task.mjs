#!/usr/bin/env node
// Clear one finished task's temporary files (../guide.md step 10) · when unsure, nothing is deleted
//   node clear-task.mjs <project root> <task folder name>          list what would go and what stays · deletes nothing
//   node clear-task.mjs <project root> <task folder name> --closed --yes    delete the "delete" list, then check it is gone
//   --closed = you say an agent made this folder, its task is finished and nothing uses it (../guide.md steps 10-11) · always needed, because a tracker line is free text and cannot prove it
//   node clear-task.mjs --self-test
// The task folder: .workspace/<task>, or _to_delete/<task> for one made before 2026-12-31
// The task's paths: <task folder>/paths.txt · 1 per line · "temp <path>" = made for this task, goes at the end · "keep <path>" = work product, stays
//   a colon after the word and quotes around the path are fine · relative = from the project root · a line that cannot be read, or a keep path not found, stops the run
// Deletes only (1) this task's own folder, except its top-level keep/ and backup/, and (2) "temp" paths inside the system temp folder
// Printed under "by hand" and never touched: any other "temp" path, and anything that holds a git repository or worktree
// Programs the task started with processes.mjs and that still run are stopped first; one that will not stop → nothing is deleted
// Refuses: a folder without a date in its name (tools' folders) · a task with a tracker line that says it is open · a link in place of the folder · a folder of the same name in another worktree
import { readdirSync, readFileSync, lstatSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, relative, dirname, basename, isAbsolute, sep } from "node:path";
import { running, stop } from "./processes.mjs";
import { HOMES, TASK, TASK_PATH, bytesIn, mb, citingLines, mayRemain, openLine, readTracker, trackedTasks } from "./task-folders.mjs";

const WINDOWS = process.platform === "win32";
const STAY = ["keep", "backup"];
const real = realpathSync.native; // true letter case, long names, links resolved
// path.relative ignores letter case on Windows, so these do too
const within = (child, parent) => { const r = relative(parent, child); return r && r !== ".." && !r.startsWith(".." + sep) && !isAbsolute(r) ? r : ""; };
const overlap = (a, b) => !relative(a, b) || Boolean(within(a, b) || within(b, a));
const there = (p) => { try { return lstatSync(p); } catch { return null; } };
const sizeOf = (p) => { const s = there(p); return !s ? 0 : s.isDirectory() ? bytesIn(p) : s.size; };

// The one true spelling of a path that exists; a link stays the link, not its target · null = cannot tell
function trueName(p) {
  try {
    if (!lstatSync(p).isSymbolicLink()) return real(p);
    const parent = real(dirname(p)), same = readdirSync(parent).find((n) => !relative(join(parent, n), join(parent, basename(p))));
    return same ? join(parent, same) : null;
  } catch { return null; }
}

// These names in one folder make it a repository or worktree (.git) or a bare repository
const isRepo = (names) => { const low = names.map((n) => n.toLowerCase()); return low.includes(".git") || ["head", "objects", "refs"].every((n) => low.includes(n)); };

// .git or a bare repository at any depth, links not followed · a folder that cannot be read counts as yes
function holdsRepo(p) {
  if (basename(p).toLowerCase() === ".git") return true;
  if (!there(p)?.isDirectory()) return false;
  try {
    const entries = readdirSync(p, { withFileTypes: true });
    return isRepo(entries.map((e) => e.name)) || entries.some((e) => e.isDirectory() && holdsRepo(join(p, e.name)));
  } catch { return true; }
}

// Part of a repository or worktree that starts higher up, below the system temp folder
function insideRepo(p) {
  const system = real(tmpdir());
  for (let up = dirname(p); within(up, system); up = dirname(up)) if (isRepo(readdirSync(up))) return true;
  return false;
}

// Inside the system temp folder, not the project (or a folder around or in it), and not a folder other programs or sessions share
function inSystemTemp(path, root) {
  const system = real(tmpdir());
  if (![tmpdir(), system].every((d) => /^(tmp|temp|t)$/i.test(basename(d)))) return false; // TEMP set to some ordinary folder
  const rel = within(path, system);
  if (!rel || overlap(path, root)) return false;
  const parts = rel.split(sep);
  if (parts[0].toLowerCase() !== "claude") return true;
  const pad = parts.indexOf("scratchpad");
  return pad > 0 && parts.length > pad + 1; // Claude Code keeps every session under temp/claude: only items inside a scratchpad
}

// One line of paths.txt → { word, full } · null = cannot be read
function parseLine(line, root) {
  const m = line.match(/^(temp|keep)(?:\s*:\s*|\s+)(.+)$/i);
  let path = m?.[2].replace(/^(["'`])(.*)\1$/, "$2").trim();
  if (!path) return null;
  if (WINDOWS) { // Git Bash forms
    path = path.replace(/^\/tmp(?=\/|$)/, () => tmpdir()).replace(/^\/([a-z])(?:\/|$)/i, "$1:/");
    if (/^[a-z]:(?![\\/])/i.test(path)) return null; // C:x depends on the current folder of drive C
  }
  return { word: m[1].toLowerCase(), full: resolve(root, path) };
}

// paths.txt → { temp, keep } as full paths, or { error }
function readPaths(files, root) {
  const temp = [], keep = [], bad = [];
  let unread = false;
  for (const file of files) {
    const text = readFileSync(file, "utf8").replace(/^\uFEFF/, "");
    if (/[\0\uFFFD]/.test(text)) return { unread: true, error: `${file} is not UTF-8 (PowerShell 5.1 ">" writes UTF-16) · save it as UTF-8, then run again` };
    for (const line of text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))) {
      const row = parseLine(line, root);
      if (!row) { unread = true; bad.push(`${line} (write: temp <path> or keep <path>)`); }
      else if (row.word === "temp") temp.push(row.full);
      else {
        const link = trueName(row.full);
        try { keep.push({ link, all: [row.full, link ?? row.full, real(row.full)] }); } catch { bad.push(`${line} (not found: ${row.full})`); continue; }
        if (!link) bad.push(`${line} (cannot tell its real name: ${row.full})`);
      }
    }
  }
  return bad.length ? { temp, keep, unread, error: `fix these lines in paths.txt, then run again:\n${bad.map((b) => `- ${b}`).join("\n")}` } : { temp, keep };
}

// In a git worktree the team's tracker may live in the main folder: .git is a file, "gitdir: <main>/.git/worktrees/<name>"
function mainFolder(root) {
  if (!there(join(root, ".git"))?.isFile()) return null;
  const main = readFileSync(join(root, ".git"), "utf8").match(/^gitdir:\s*(.+?)[\\/]\.git[\\/]worktrees[\\/]/m)?.[1];
  return main ? resolve(root, main) : null;
}

// The repository's other checkouts: the main folder and every worktree it records · lost = a record whose folder cannot be found
export function checkouts(root, main = mainFolder(root)) {
  const all = [real(main ?? root)], lost = [], git = join(root, ".git");
  // the record folder is read from this worktree's own .git file, so a bare repository (repo.git/worktrees/<name>) counts too
  const own = there(git)?.isFile() ? readFileSync(git, "utf8").match(/^gitdir:\s*(.+?[\\/]worktrees)[\\/][^\\/\r\n]+\s*$/m)?.[1] : null;
  const records = own ? resolve(root, own) : join(all[0], ".git", "worktrees");
  for (const record of there(records)?.isDirectory() ? readdirSync(records).map((n) => join(records, n)) : []) {
    try { all.push(dirname(real(resolve(record, readFileSync(join(record, "gitdir"), "utf8").trim())))); } catch { lost.push(record); }
  }
  return { others: all.filter((r) => relative(root, r)), lost };
}

// A clear file name (known ending) or branch name (known first word, one slash, words joined by -) in a tracker line is not a status word
// Anything less certain is left as it is, so it still refuses: a wrong refusal costs a rename, a wrong pass costs the folder
const NAMES = /(?<![\p{L}\p{M}\w./\\-])(?:[\w./\\-]*\w\.(?:[cm]?js|jsx|tsx?|json|md|txt|log|csv|py|ps1|cmd|sh|html|css|ya?ml|toml|png|jpe?g|svg|pdf|docx|xlsx|pptx|zip)|(?:origin\/)?(?:claude|codex|gemini|feat|feature|fix|hotfix|chore)\/\w+(?:-\w+)+)(?![\p{L}\p{M}\w/\\-])/giu;
const STATUS_PART = /\.\.|(?:^|[\\/])(?:doing|blocked|pending|awaiting)(?:[\\/]|$)/i;
// A path inside a task folder keeps its .workspace/<task> part: the line must still cite the task
const withoutNames = (line) => line.replace(NAMES, (m, at) => STATUS_PART.test(m) || /\b(?:not|not yet|in)\s+$/i.test(line.slice(0, at)) ? m : m.slice(0, [...m.matchAll(TASK_PATH)].map((t) => t.index + t[0].length).at(-1) ?? 0) || "x");

export function planClear(rootGiven, name, isTracked = trackedTasks(rootGiven)) {
  const refuse = (error) => ({ error, remove: [], keep: [], byHand: [], notFound: [], cited: [], unreadLists: [] });
  if (!TASK.test(name)) return refuse(`${name}: not a task folder name (YYYY-MM-DD-topic) · a tool's folder is never cleared here`);
  const homes = HOMES.filter((home) => there(join(rootGiven, home, name)));
  if (homes.length > 1) return refuse(`${name}: in ${homes.join("/ and in ")}/, and a tracker line cannot say which one it means · rename the one in .workspace/ and its tracker lines`);
  const home = homes[0] ?? HOMES[0], given = join(rootGiven, home, name);
  if (!there(given)?.isDirectory()) return refuse(`${given} not found, or it is a link`);
  const tracked = isTracked(home, name);
  if (tracked) return refuse(`${name}: ${tracked} · leave it${/tracks files/.test(tracked) ? `; if an agent committed it by mistake, take it out of git first: git rm -r --cached "${home}/${name}"` : ""}`);
  const root = real(rootGiven), base = join(root, home), dir = real(given);
  if (relative(base, dirname(dir))) return refuse(`${name}: leads outside ${home}/`);
  if (basename(dir) !== name) return refuse(`${name}: the folder is really named ${basename(dir)} · letter case must match`);

  const tracker = readTracker(root), main = mainFolder(root);
  if (main) {
    if (!there(main)) return refuse(`${main} not found · this project is a git worktree and its main folder may hold the tracker`);
    const more = readTracker(main);
    tracker.live.push(...more.live);
    tracker.history.push(...more.history);
  }
  const masked = openLine(name, { live: tracker.live.map(withoutNames), history: tracker.history.map(withoutNames) });
  const open = masked && (citingLines(name, tracker).map((c) => [c.under, c.line].filter(Boolean).join(" > ")).find((l) => withoutNames(l) === masked) ?? masked); // shown as written
  if (open) return refuse(`${name}: the tracker still shows this task as open in this line:\n  ${open}\nfinished → correct that line in CONTEXT.md and run again · not finished → leave the folder`);

  const { others: elsewhere, lost } = checkouts(root, main);
  const twins = elsewhere.flatMap((r) => HOMES.map((h) => join(r, h, name))).filter(there);
  if (twins.length) return refuse(`${name}: another worktree has a task folder of the same name, and a tracker line cannot say which one it means:\n${twins.map((t) => `- ${t}`).join("\n")}\nrename one of them and its tracker lines, then run again`);

  const names = readdirSync(dir), items = names.map((n) => join(dir, n));
  const lists = items.filter((p) => basename(p).toLowerCase() === "paths.txt");
  if (lists.some((p) => !there(p)?.isFile())) return refuse("paths.txt is not an ordinary file");
  const paths = readPaths(lists, root);
  if (paths.error) return refuse(paths.error);

  const remove = [], byHand = [], notFound = [], keep = paths.keep.map((k) => k.link);
  // What another task lists, keep or temp, is not this task's to delete · its list cannot be read → every temp path outside this folder is by hand
  const unreadLists = [...lost];
  const others = [root, ...elsewhere].flatMap((r) => HOMES.map((h) => ({ r, at: join(r, h) }))).flatMap(({ r, at }) => { // tasks in the main folder and in every other worktree count too
    return there(at)?.isDirectory() ? readdirSync(at).map((d) => ({ r, dir: join(at, d), file: join(at, d, "paths.txt") })) : [];
  }).filter((o) => o.dir !== dir && there(o.file)?.isFile());
  for (const { r, file } of others) {
    const other = readPaths([file], r);
    if (other.unread) unreadLists.push(file);
    paths.keep.push(...(other.keep ?? []).map((k) => ({ ...k, theirs: true })), ...(other.temp ?? []).filter(there).map((p) => [p, trueName(p) ?? p]).map((all) => ({ all, theirs: true, around: main && all.some((q) => !relative(q, root) || within(root, q)) })));
  }
  // "keep" always wins over a "temp" line or a part of the task folder that overlaps it
  const kept = (p) => paths.keep.some((k) => k.all.some((q) => overlap(p, q)));
  // Another task's temp line around this whole worktree says nothing about this task's own folder
  const keptOwn = (p) => paths.keep.some((k) => !k.around && k.all.some((q) => overlap(p, q)));
  const held = []; // temp paths of this task that another line overlaps · shared = that line is another task's
  let shared = false;
  for (const full of paths.temp) {
    if (!there(full)) { notFound.push(full); continue; }
    const path = trueName(full);
    if (path && (path === dir || within(path, dir))) continue; // covered by the folder below
    if (path && kept(path)) {
      keep.push(path);
      held.push(path);
      shared ||= paths.keep.some((k) => k.theirs && k.all.some((q) => overlap(path, q)));
    }
    else if (path && !unreadLists.length && inSystemTemp(path, root) && !holdsRepo(path) && !insideRepo(path)) remove.push(path);
    else byHand.push(path ?? full);
  }
  // A temp path inside a by-hand or held one (a file in a worktree) is by hand too; one inside another temp path goes with it
  const goes = remove.filter((p) => ![...byHand, ...held].some((b) => overlap(p, b)));
  byHand.push(...remove.filter((p) => !goes.includes(p)));
  const temp = [...new Set(goes)].filter((p, _, all) => !all.some((q) => within(p, q)));

  const own = [], repo = isRepo(names); // the task folder itself may be a clone or worktree
  for (const p of items.filter((i) => !lists.includes(i))) {
    if (STAY.includes(basename(p).toLowerCase()) || keptOwn(p)) keep.push(p);
    else if (repo || holdsRepo(p)) byHand.push(p);
    else own.push(p);
  }
  // paths.txt stays as the record while anything is left in this folder, to do by hand, or shared with another task · a kept work product elsewhere does not hold the folder
  const left = byHand.length || shared || keptOwn(dir) || keep.some((p) => within(p, dir));
  return { dir, remove: [...temp, ...(left ? own : [dir])], keep: [...new Set(keep)], byHand: [...new Set(byHand)], notFound, cited: citingLines(name, tracker), unreadLists };
}

export function clear(paths) {
  const failed = [];
  for (const p of paths) {
    try { rmSync(p, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch (e) { failed.push(`${p}: ${e.code ?? e.message}`); continue; }
    if (there(p)) failed.push(`${p}: still there`);
  }
  return failed;
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./clear-task.test.mjs").then((t) => t.selfTest());
  const [root, name] = argv.filter((a) => !a.startsWith("--"));
  if (!root || !name) return fail('Usage: node clear-task.mjs "<project root>" <YYYY-MM-DD-topic> [--closed --yes]');
  const { error, dir, remove, keep, byHand, notFound, cited, unreadLists } = planClear(resolve(root), name);
  if (error) return fail(`nothing deleted · ${error}`);
  let live;
  try { live = running(dir); } catch (e) { return fail(`nothing deleted · ${e.message}`); }
  const total = remove.reduce((n, p) => n + sizeOf(p), 0);
  const show = (title, rows) => rows.length && console.log(`${title}\n${rows.map((r) => `  ${r}`).join("\n")}`);
  show("tracker lines that cite this task · read them, any work left → stop · (?) = has a word that may mean so", cited.map((c) => (mayRemain(c) ? "(?) " : "") + [c.under, c.line].filter(Boolean).join(" > ")));
  if (!cited.length) console.log("no tracker line cites this task · make sure an agent made it and nothing uses it");
  // Every item of a folder is named, so one nobody recognises is seen before it goes
  const files = (p) => readdirSync(p, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? files(join(p, e.name)) : 1), 0);
  const label = (p) => (there(p).isDirectory() ? `${basename(p)}/ · ${files(p)} files` : basename(p));
  const deep = (p) => readdirSync(p, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? deep(join(p, e.name)) : [join(p, e.name)]));
  const few = (p) => { // file names below a small folder; a big one shows its count, look inside it yourself
    const list = there(p).isDirectory() && files(p) <= 20 ? deep(p) : [];
    return list.map((f) => `    ${relative(p, f)}`);
  };
  const inside = (p) => {
    const names = there(p)?.isDirectory() ? readdirSync(p) : [];
    return [p, ...names.flatMap((n) => [`  ${label(join(p, n))} · ${mb(sizeOf(join(p, n)))}`, ...few(join(p, n))])];
  };
  show(`delete ${remove.length} · ${mb(total)}`, remove.flatMap(inside));
  show(`keep ${keep.length}`, keep);
  show("by hand, not touched (check for unsaved work first: ../guide.md step 10.4)", byHand);
  show("still running, stopped before the folder goes", live.map((r) => `${r.name} · ${r.command}`));
  show("not found (gone already, or a wrong path: check)", notFound);
  show("cannot read these lists of other tasks (.git/worktrees/<name> = a worktree that is gone: git worktree prune), so temp paths outside this folder are by hand", unreadLists);
  const missing = notFound.length ? ` · ${notFound.length} not found` : "";
  if (!argv.includes("--yes")) return console.log(`nothing deleted yet · read the lists · finished and unused → run again with --closed --yes${missing}`);
  if (!argv.includes("--closed")) return fail("nothing deleted · --yes also needs --closed: you read the tracker lines above, an agent made this folder, and its task is finished");
  if (live.length) {
    const { stopped, left } = stop(dir); // first, because the folder holds the only proof of which programs are this task's
    if (left.length) return fail(`nothing deleted · still running: ${left.map((r) => r.name).join(", ")}`);
    console.log(`stopped ${stopped.map((r) => r.name).join(", ")}`);
  }
  if (!remove.length) return console.log(`nothing to delete${missing}`);
  // The folder comes last and holds paths.txt: leave it if a temp path could not be deleted
  const failed = clear(remove.slice(0, -1));
  if (!failed.length) failed.push(...clear(remove.slice(-1)));
  if (failed.length) return fail(`not deleted (open in a program?):\n${failed.map((f) => `- ${f}`).join("\n")}`);
  console.log(`cleared · ${mb(total)} freed${missing}`);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("clear-task.mjs")) main(process.argv.slice(2));
