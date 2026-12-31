#!/usr/bin/env node
// Check the delete plan before rm (../SKILL.md "ตอนจบงาน", the end-of-work step) · every path in the plan must be under .workspace/ (or _to_delete/, its name before 2026-12-31) · this script deletes nothing itself
//   node delete-plan-check.mjs .workspace/delete-plan.txt
//   node delete-plan-check.mjs --self-test
// Plan: 1 path per line from the project root (for example .workspace/render-check) · blank lines and # lines are skipped
// Pass → prints the delete list and the keep list to compare, then delete per the list · a path outside them on even 1 line → exit 1
import { readFileSync, existsSync, realpathSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, resolve, relative, isAbsolute } from "node:path";
import { HOMES } from "./task-folders.mjs";

const inside = (child, parent) => { const r = relative(parent, child); return r && !r.startsWith("..") && !isAbsolute(r); };

export function checkPlan(planFile) {
  const at = dirname(resolve(planFile));
  if (!HOMES.includes(basename(at))) return { errors: [`the plan must sit directly in .workspace/ · got ${at} · move the plan file to <project root>/.workspace/delete-plan.txt`], remove: [], keep: [] };
  const root = dirname(at), realRoot = realpathSync.native(root);
  // A working folder that is itself a link to another place does not count
  const homes = HOMES.map((h) => join(root, h)).filter((h) => existsSync(h) && !relative(join(realRoot, basename(h)), realpathSync.native(h)));
  const lines = readFileSync(planFile, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  const errors = [], remove = [];
  for (const line of lines) {
    const full = resolve(root, line);
    // Also follow links (symlink · junction) to the real place, so a link in .workspace/ cannot point outside
    const home = homes.find((h) => inside(full, h));
    if (!home || (existsSync(full) && !inside(realpathSync.native(full), realpathSync.native(home)))) errors.push(`${line}: outside .workspace/ · move it into .workspace/ first, or take it out of the plan`);
    else remove.push({ path: line, kind: !existsSync(full) ? "not found" : statSync(full).isDirectory() ? "folder" : "file", full });
  }
  // Keep list: top-level items of the working folders that are not in the plan (the plan file itself is not counted)
  const keep = homes.flatMap((h) => readdirSync(h).map((n) => join(h, n))).filter((p) => p !== resolve(planFile) && !remove.some((r) => r.full === p))
    .map((p) => relative(root, p).replaceAll("\\", "/"));
  return { errors, remove, keep };
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./delete-plan-check.test.mjs").then((t) => t.selfTest());
  const plan = argv.find((a) => !a.startsWith("--"));
  if (!plan || !existsSync(plan)) return fail("Usage: node delete-plan-check.mjs <project root>/.workspace/delete-plan.txt · write the plan first, 1 path per line");
  const { errors, remove, keep } = checkPlan(plan);
  console.log(`delete ${remove.length} item(s)\n${remove.map((r) => `  ${r.path} (${r.kind})`).join("\n")}`);
  console.log(`keep ${keep.length} item(s)\n${keep.map((k) => `  ${k}`).join("\n")}`);
  if (errors.length) return fail(`FAIL ${errors.length} issue(s) · do not delete per this plan\n${errors.map((e) => `- ${e}`).join("\n")}`);
  console.log("pass · every path is under the working folder · you may delete the items on the \"delete\" list (this script does not delete)");
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("delete-plan-check.mjs")) main(process.argv.slice(2));
