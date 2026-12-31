#!/usr/bin/env node
// Clear a project's finished working space by itself (../guide.md step 16) · the superuser hook starts it in the background
//   node sweep.mjs "<project root>"             list what it would clear · deletes nothing
//   node sweep.mjs "<project root>" --yes       clear it, then write .claude/superuser/log/sweep.json
// Clears only: task folders the tracker calls done and nobody touched for a day · ones cited nowhere and quiet for 14 days · build leftovers free-space.mjs marks "delete"
// A folder that waits still gives back the build output inside it (node_modules with a lock file, Cargo parts) once it is quiet
// Low disk (under 20 GB free) shortens the waits, never the checks
// Stays, and is named for the agent to judge: an open task · one the tracker or another note names with no "done" · a line that may mean work remains · a patch, bundle or repository inside · a program still running
import { closeSync, existsSync, lstatSync, mkdirSync, openSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, statfsSync, writeFileSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path";
import { checkouts, clear, planClear } from "./clear-task.mjs";
import { NO_REPOSITORY, findLeftovers, gitDoubt, plan as planLeftovers, programPaths } from "./free-space.mjs";
import { running } from "./processes.mjs";
import { bytesIn, mayRemain, mb, readTracker, scan, statusOf } from "./task-folders.mjs";
import { isOurs } from "./work-folder.mjs";

const HOUR = 36e5, LOW_DISK_GB = 20;   // below this, finished work is cleared sooner
const WAITS = { normal: { doneHours: 24, unknownHours: 14 * 24, leftoverDays: 14 }, low: { doneHours: 2, unknownHours: 7 * 24, leftoverDays: 3 } };
const UNSAVED = /\.(patch|diff|bundle)$/i;   // work saved aside may exist nowhere else

const freeGb = (path) => { try { const s = statfsSync(path); return (s.bavail * s.bsize) / 1024 ** 3; } catch { return null; } };

function lookInside(paths) {
  let newest = 0, holdsUnsaved = false;
  const look = (path, isTop) => {
    holdsUnsaved ||= UNSAVED.test(path);
    let info;
    try { info = lstatSync(path); newest = Math.max(newest, info.mtimeMs); } catch (e) { if (isTop) throw e; return; }
    if (info.isDirectory()) for (const name of readdirSync(path)) look(join(path, name), false);
  };
  for (const path of paths) look(path, true);
  return { newest, holdsUnsaved };
}

// Plans, cards and documents of every checkout that name task folders · the tracker files are read by task-folders.mjs, logs name everything
const TRACKERS = /^(CONTEXT|CONTEXT-archive|HISTORY)\.md$/, SKIPPED = new Set(["log", "node_modules", ".git"]);
function otherNotes(root, others) {
  const notes = [], walk = (dir) => {
    for (const e of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : []) {
      const path = join(dir, e.name);
      if (e.isDirectory()) { if (!SKIPPED.has(e.name)) walk(path); }
      else if (/\.md$/i.test(e.name) && !TRACKERS.test(e.name)) notes.push({ file: relative(root, path), text: readFileSync(path, "utf8") });
    }
  };
  for (const at of [root, ...others]) for (const dir of [".claude/superuser", "docs"]) walk(join(at, dir));
  return notes;
}

// keep/ or backup/ further in: clear-task.mjs saves only the ones at the top of the task folder
const STAY = /^(keep|backup)$/i;
const hasDeepKeep = (dir, isTop = true) => readdirSync(dir, { withFileTypes: true }).some((e) => e.isDirectory() && e.name !== "node_modules"
  && (STAY.test(e.name) ? !isTop : hasDeepKeep(join(dir, e.name), false)));
const isOutside = (dir, path) => relative(dir, path).startsWith("..") || isAbsolute(relative(dir, path));
const isInUse = (dir, programs) => { const plain = dir.replaceAll("\\", "/").toLowerCase(); return programs().some((p) => p.includes(plain)); };

// Why this folder stays, or "" · young = its time has not come yet, nothing to judge
function reasonToKeep(root, folder, { waits, now, programs, notes, trackers }) {
  if (folder.status === "undated") return "young";
  if (folder.status === "open") return "the tracker says it is open";
  if (folder.tracked) return folder.tracked;
  if (folder.status === "none" && !isOurs(root, folder.home)) return `no tracker line names it, and ${folder.home}/ was there before the hook: is it the user's?`;
  const steps = planClear(root, folder.name, () => false), own = folder.path;   // git was asked once, by scan()
  if (steps.error) return steps.error.split("\n")[0];
  const { newest, holdsUnsaved } = lookInside([own, ...steps.remove]);
  if (holdsUnsaved) return "holds a patch or bundle: is that work merged?";
  const quietHours = (now - newest) / HOUR;
  if (folder.status === "done" && quietHours < waits.doneHours) return "young";
  if (folder.status === "cited") return "the tracker names it with no status word";
  if (folder.status === "none" && quietHours < waits.unknownHours) return "no tracker line says it is done";
  if (trackers.some((t) => ["open", "cited"].includes(statusOf(folder.name, t)))) return "the tracker of another checkout names it without saying done";
  const note = notes.find((n) => n.text.includes(folder.name));
  if (note) return `${note.file} names it`;
  if (steps.byHand.length) return "holds a repository or a path outside the temp folder";
  if (steps.cited.some(mayRemain)) return "its tracker line may mean work remains";
  if (hasDeepKeep(own) || steps.remove.some((path) => isOutside(own, path) && existsSync(path) && lstatSync(path).isDirectory() && hasDeepKeep(path, false))) return "a keep or backup folder is further in: move it to the top of the task folder";
  if (running(own).length || isInUse(own, programs)) return "a program there still runs";
  return "";
}

// A folder that waits for a decision keeps its files, yet gives back what its builds can make again: often most of its size
function rebuildable(root, { name, home, tracked, status, path: dir }, { waits, now, programs, trackers }) {
  if (tracked || (status === "none" && !isOurs(root, home))) return [];
  const steps = planClear(root, name, () => false);   // its error covers an open line in the main folder's tracker
  if (steps.error || trackers.some((t) => statusOf(name, t) === "open") || running(dir).length) return [];
  const isKept = (path) => steps.keep.some((k) => !relative(k, path) || !relative(k, path).startsWith("..") || !relative(path, k).startsWith(".."));
  if ((now - lookInside([dir]).newest) / HOUR < waits.doneHours) return [];
  if (isInUse(dir, programs)) return [];
  return findLeftovers(dir).map((item) => ({ ...item, path: realpathSync.native(item.path) }))
    .filter((item) => !item.doubt && !isKept(item.path) && ["", NO_REPOSITORY].includes(gitDoubt(item.path))).map((item) => item.path);
}

// Windows does not say which folder a program runs in, but it refuses to rename a folder that holds one or an open file
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
// It does rename one whose program files are loaded, but refuses to open those for writing
const isLoaded = (path, isDependency = basename(path) === "node_modules") => {
  const info = lstatSync(path);
  if (info.isDirectory()) return readdirSync(path).some((name) => isLoaded(join(path, name), isDependency || name === "node_modules"));
  if (process.platform !== "win32" || !info.isFile() || !(info.mode & 0o200)) return false;   // a read-only file refuses anyone, so it tells nothing
  if (isDependency && !/\.(exe|dll|node)$/i.test(path)) return false;                          // tens of thousands of small files
  try { closeSync(openSync(path, "r+")); return false; } catch { return true; }
};
// Each folder is written down before its first rename and struck out after the second: a sweep stopped between them is put right by the next one
const movingFile = (root) => join(root, ".claude", "superuser", "log", "sweep-moving.txt");
const readMoving = (root) => (existsSync(movingFile(root)) ? readFileSync(movingFile(root), "utf8").split("\n").filter(Boolean) : []);
function writeMoving(root, paths) {
  if (!paths.length) return rmSync(movingFile(root), { force: true });
  mkdirSync(join(movingFile(root), ".."), { recursive: true });
  writeFileSync(movingFile(root), paths.join("\n"));
}
/** The folders that still cannot get their name back stay on the list */
function putBack(root) {
  const stuck = readMoving(root).filter((path) => {
    const aside = `${path}.checking`;
    if (!existsSync(aside)) return false;
    if (existsSync(path)) return true;   // made again meanwhile: two folders now, for the agent to join
    try { renameSync(aside, path); return false; } catch { return true; }
  });
  writeMoving(root, stuck);
  return stuck;
}
function canMove(root, path) {
  if (isLoaded(path)) return false;
  const aside = `${path}.checking`, before = readMoving(root);
  writeMoving(root, [...before, path]);
  try { renameSync(path, aside); } catch { writeMoving(root, before); return false; }
  for (let tries = 0; ; tries++) {
    try { renameSync(aside, path); writeMoving(root, before); return true; } catch (e) { if (tries > 20) throw new Error(`${aside} could not be renamed back: ${e.code}`); pause(100); }
  }
}

export function sweep(rootGiven, { now = Date.now(), free = freeGb(rootGiven), isReal = false, leftovers = planLeftovers } = {}) {
  const root = resolve(rootGiven), isLow = free != null && free < LOW_DISK_GB, waits = isLow ? WAITS.low : WAITS.normal;
  const cleared = [], waiting = [], { others } = checkouts(realpathSync.native(root));
  if (isReal) for (const path of putBack(root)) waiting.push({ name: `${basename(path)}.checking`, bytes: 0, why: "an earlier clean-up stopped half way and it could not get its name back: a file there is open, or the folder was made again" });
  const notes = otherNotes(root, others), trackers = others.map(readTracker);
  let seen;
  const programs = () => (seen ??= programPaths());
  // whole = the task folder: all of it is tested first, so a file never goes while a program in the folder next to it still runs
  // The answer for it is kept: a waiting folder with 100 __pycache__ would else be opened file by file 100 times
  const wholeIsFree = new Map();
  const canGo = (path, whole) => {
    if (path !== whole) return canMove(root, path);
    if (!wholeIsFree.has(path)) wholeIsFree.set(path, canMove(root, path));
    return wholeIsFree.get(path);
  };
  const remove = (name, paths, bytes, whole = null) => {
    const tested = whole ? [whole, ...paths.filter((p) => isOutside(whole, p))] : paths;
    let isFree = true;
    try { isFree = !isReal || tested.filter(existsSync).every((path) => canGo(path, whole)); } catch (e) { waiting.push({ name, bytes, why: e.message }); return; }
    if (!isFree) waiting.push({ name, bytes, why: "a program there still runs, or a file is open" });
    else if (isReal && clear(paths).length) waiting.push({ name, bytes, why: "could not be deleted, open in a program?" });
    else cleared.push({ name, bytes });
  };
  for (const folder of scan(root, { now, days: 0 }) ?? []) {
    let why;
    try { why = reasonToKeep(root, folder, { waits, now, programs, notes, trackers }); } catch (e) { why = e.message; }
    if (!why) {
      const paths = planClear(root, folder.name).remove, keeps = ["keep", "backup"].map((n) => join(folder.path, n)).filter(existsSync);
      if (paths.length) remove(folder.name, paths, folder.bytes - keeps.reduce((sum, dir) => sum + bytesIn(dir), 0), folder.path);
    }
    else if (why !== "young") {
      let freed = 0;
      if (folder.status !== "open") try {
        for (const path of rebuildable(root, folder, { waits, now, programs, trackers })) {
          const bytes = bytesIn(path);
          freed += bytes;
          const whole = realpathSync.native(folder.path);
          remove(relative(dirname(whole), path), [path], bytes, whole);
        }
      } catch { /* cannot tell what uses it: leave it whole */ }
      waiting.push({ name: folder.name, bytes: folder.bytes - freed, why });
    }
  }
  try { for (const item of leftovers(root, { days: waits.leftoverDays, now })) if (!item.keep) remove(item.path, [item.path], item.bytes); }
  catch (e) { waiting.push({ name: "build leftovers", bytes: 0, why: e.message }); }
  return { at: new Date(now).toISOString(), freeGb: free, isLow, cleared, waiting: waiting.sort((a, b) => b.bytes - a.bytes) };
}

function main(argv) {
  const root = argv.find((a) => !a.startsWith("--")), isReal = argv.includes("--yes");
  if (!root || !existsSync(root)) throw new Error('use: sweep.mjs "<project root>" [--yes]');
  const result = sweep(root, { isReal }), total = (rows) => mb(rows.reduce((sum, r) => sum + r.bytes, 0));
  if (isReal) {
    const log = join(root, ".claude", "superuser", "log");
    mkdirSync(log, { recursive: true });
    writeFileSync(join(log, "sweep.json"), JSON.stringify(result));
  }
  console.log(`${isReal ? "cleared" : "would clear"} ${result.cleared.length} · ${total(result.cleared)} · disk ${result.freeGb?.toFixed(1) ?? "?"} GB free${result.isLow ? " (low)" : ""}`);
  for (const r of result.cleared) console.log(`  ${mb(r.bytes)} · ${r.name}`);
  if (result.waiting.length) console.log(`left for you to judge ${result.waiting.length} · ${total(result.waiting)}`);
  for (const r of result.waiting.slice(0, 15)) console.log(`  ${mb(r.bytes)} · ${r.name} · ${r.why}`);
}

if (process.argv[1]?.endsWith("sweep.mjs")) {
  try { main(process.argv.slice(2)); } catch (e) { console.error(`ERROR ${e.message}`); process.exitCode = 1; }
}
