#!/usr/bin/env node
// Check the delete plan before rm (../SKILL.md "ตอนจบงาน", the end-of-work step) · every path in the plan must be under _to_delete/ · this script deletes nothing itself
//   node delete-plan-check.mjs _to_delete/delete-plan.txt
//   node delete-plan-check.mjs --self-test
// Plan: 1 path per line from the project root (for example _to_delete/render-check) · blank lines and # lines are skipped
// Pass → prints the delete list and the keep list to compare, then delete per the list · a path outside _to_delete/ on even 1 line → exit 1
import { readFileSync, existsSync, realpathSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, resolve, relative, isAbsolute } from "node:path";

const inside = (child, parent) => { const r = relative(parent, child); return r && !r.startsWith("..") && !isAbsolute(r); };

export function checkPlan(planFile) {
  const toDelete = dirname(resolve(planFile));
  if (basename(toDelete) !== "_to_delete") return { errors: [`the plan must sit directly in _to_delete/ · got ${toDelete} · move the plan file to <project root>/_to_delete/delete-plan.txt`], remove: [], keep: [] };
  const root = dirname(toDelete), base = realpathSync.native(toDelete);
  const lines = readFileSync(planFile, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  const errors = [], remove = [];
  for (const line of lines) {
    const full = resolve(root, line);
    // Also follow links (symlink · junction) to the real place, so a link in _to_delete/ cannot point outside
    if (!inside(full, toDelete) || (existsSync(full) && !inside(realpathSync.native(full), base))) errors.push(`${line}: outside _to_delete/ · move it into _to_delete/ first, or take it out of the plan`);
    else remove.push({ path: line, kind: !existsSync(full) ? "not found" : statSync(full).isDirectory() ? "folder" : "file", full });
  }
  // Keep list: top-level items in _to_delete/ that are not in the plan (the plan file itself is not counted)
  const keep = readdirSync(toDelete).filter((n) => n !== basename(planFile))
    .filter((n) => !remove.some((r) => r.full === resolve(toDelete, n)));
  return { errors, remove, keep };
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./delete-plan-check.test.mjs").then((t) => t.selfTest());
  const plan = argv.find((a) => !a.startsWith("--"));
  if (!plan || !existsSync(plan)) return fail("Usage: node delete-plan-check.mjs <project root>/_to_delete/delete-plan.txt · write the plan first, 1 path per line");
  const { errors, remove, keep } = checkPlan(plan);
  console.log(`delete ${remove.length} item(s)\n${remove.map((r) => `  ${r.path} (${r.kind})`).join("\n")}`);
  console.log(`keep in _to_delete/ ${keep.length} item(s)\n${keep.map((k) => `  ${k}`).join("\n")}`);
  if (errors.length) return fail(`FAIL ${errors.length} issue(s) · do not delete per this plan\n${errors.map((e) => `- ${e}`).join("\n")}`);
  console.log("pass · every path is under _to_delete/ · you may delete the items on the \"delete\" list (this script does not delete)");
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("delete-plan-check.mjs")) main(process.argv.slice(2));
