#!/usr/bin/env node
// Clear one finished task's temporary files (../guide.md step 10)
//   node clear-task.mjs <project root> <task folder name>          list what would go and what stays · deletes nothing
//   node clear-task.mjs <project root> <task folder name> --yes    delete the "delete" list, then check it is gone
//   node clear-task.mjs --self-test
// The task's paths: _to_delete/<task>/paths.txt · 1 per line · "temp <path>" = made for this task, goes at the end · "keep <path>" = work product, stays
// Deletes only (1) this task's own folder, except its top-level keep/ and backup/, and (2) "temp" paths inside the system temp folder
// Any other "temp" path (a worktree, a file in the project) is printed under "by hand" and never touched
// Refuses: a folder without a date in its name (tools' folders) · a task the tracker still shows as open · a link that leads outside
import { readdirSync, readFileSync, existsSync, lstatSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, relative, isAbsolute, sep } from "node:path";
import { TASK, bytesIn, mb, readTracker, statusOf } from "./task-folders.mjs";

const STAY = ["keep", "backup"];
const within = (child, parent) => { const r = relative(parent, child); return r && r !== ".." && !r.startsWith(".." + sep) && !isAbsolute(r) ? r : ""; };
const there = (p) => { try { return lstatSync(p); } catch { return null; } };
const sizeOf = (p) => { const s = there(p); return !s ? 0 : s.isDirectory() ? bytesIn(p) : s.size; };

// Inside the system temp folder, not the project (or a folder around or in it), and not a folder other programs or sessions share
function inSystemTemp(full, root) {
  const real = realpathSync.native(full), project = realpathSync.native(root);
  const rel = within(real, realpathSync.native(tmpdir()));
  if (!rel || real === project || within(project, real) || within(real, project)) return false;
  const parts = rel.split(sep);
  if (parts[0].toLowerCase() !== "claude") return true;
  const pad = parts.indexOf("scratchpad");
  return pad > 0 && parts.length > pad + 1; // Claude Code keeps every session under temp/claude: only items inside a scratchpad
}

export function planClear(root, name) {
  const base = join(root, "_to_delete"), dir = join(base, name);
  const refuse = (error) => ({ error, remove: [], keep: [], byHand: [] });
  if (!TASK.test(name)) return refuse(`${name}: not a task folder name (YYYY-MM-DD-topic) · a tool's folder is never cleared here`);
  if (!there(dir)?.isDirectory()) return refuse(`${dir} not found, or it is a link`);
  if (!within(realpathSync.native(dir), realpathSync.native(base))) return refuse(`${name}: leads outside _to_delete/`);
  if (statusOf(name, readTracker(root)) === "open") return refuse(`${name}: the tracker still shows this task as open · write its closing line in CONTEXT.md first, or leave the folder`);

  const remove = [], keep = [], byHand = [];
  const list = join(dir, "paths.txt");
  const rows = existsSync(list) ? readFileSync(list, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")) : [];
  for (const line of rows) {
    const m = line.match(/^(temp|keep)\s+(.+)$/i);
    if (!m) { byHand.push(`${line} (start the line with temp or keep)`); continue; }
    const full = resolve(root, m[2]);
    if (m[1].toLowerCase() === "keep") keep.push(full);
    else if (!there(full) || full === dir || within(full, dir)) continue; // gone already, or covered by the folder below
    else if (inSystemTemp(full, root)) remove.push(full);
    else byHand.push(full);
  }
  // "keep" always wins over a "temp" line or the task folder that contains it
  const kept = (p) => keep.some((k) => k === p || within(k, p) || within(p, k));
  const items = readdirSync(dir).map((n) => join(dir, n));
  const stays = items.filter((p) => p !== list && (STAY.includes(relative(dir, p)) || kept(p)));
  const own = stays.length ? items.filter((p) => p !== list && !stays.includes(p)) : [dir];
  return { remove: [...remove.filter((p) => !kept(p)), ...own], keep: [...new Set([...keep, ...stays])], byHand };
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
  if (!root || !name) return fail('Usage: node clear-task.mjs "<project root>" <YYYY-MM-DD-topic> [--yes]');
  const { error, remove, keep, byHand } = planClear(resolve(root), name);
  if (error) return fail(`nothing deleted · ${error}`);
  const total = remove.reduce((n, p) => n + sizeOf(p), 0);
  const show = (title, rows) => rows.length && console.log(`${title}\n${rows.map((r) => `  ${r}`).join("\n")}`);
  show(`delete ${remove.length} · ${mb(total)}`, remove);
  show(`keep ${keep.length}`, keep);
  show("by hand, not touched (a worktree → git worktree remove <path>, without --force)", byHand);
  if (!argv.includes("--yes")) return console.log("nothing deleted yet · read the list, then run again with --yes");
  const failed = clear(remove);
  if (failed.length) return fail(`not deleted (open in a program?):\n${failed.map((f) => `- ${f}`).join("\n")}`);
  console.log(`cleared · ${mb(total)} freed`);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("clear-task.mjs")) main(process.argv.slice(2));
