#!/usr/bin/env node
// Check document file names against ../SKILL.md sections 2–4 and propose the right name · exit 1 on a wrong name
//   node doc-name-check.mjs <file...>                          check
//   node doc-name-check.mjs <file...> --plan renames.json      write a rename plan [{from,to}] (to = the new name, same folder) without touching files (edit the plan before acting)
//   node doc-name-check.mjs --plan renames.json --apply        rename per the plan · never touches APPROVED files · never overwrites an existing file
//   node doc-name-check.mjs --self-test
// Cannot check: a person's name in the file name · the language of the content · received files keep their original name (do not put files in ref/ into the plan)
import { existsSync, readFileSync, writeFileSync, renameSync, statSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";

const EXPORT = /^([A-Z0-9]+)-([A-Z0-9]+)((?:-[a-z0-9]+)*)-v(\d+)\.(\d+)-(DRAFT|REVIEW|APPROVED)(-\d{4}-\d{2}-\d{2})?$/;
const EXPORT_EXT = [".docx", ".pdf", ".pptx", ".xlsx"]; // export files per section 1 · md is checked another way
// Names that a tool or the repo expects (a skill's SKILL.md · superuser team files · BUILD-PLAN.md · index.md of a docs site)
const MD_KNOWN = ["README", "CHANGELOG", "LICENSE", "CONTRIBUTING", "SECURITY", "CODE_OF_CONDUCT", "THIRD-PARTY-NOTICES", "AGENTS", "CLAUDE", "GEMINI", "KIMI",
  "SKILL", "BUILD-PLAN", "CONTEXT", "TEAM", "TASK", "HISTORY", "IMPROVEMENTS", "index"];
const STATUSES = ["DRAFT", "REVIEW", "APPROVED"];
const DROP = /^(final\d*|new|copy|latest|edit(ed)?)$/i; // words that SKILL.md section 7 says do not tell the version

const validDate = (s) => { const d = new Date(`${s}T00:00:00Z`); return !isNaN(d) && d.toISOString().startsWith(s); };

export function checkName(file) {
  const ext = extname(file).toLowerCase(), stem = basename(file, extname(file));
  if (ext === ".md") {
    if (MD_KNOWN.includes(stem)) return { ok: true };
    const problems = [];
    if (!/^[a-z0-9]+(-[a-z0-9]+)+$/.test(stem)) problems.push("markdown uses <type>-<topic>.md in lowercase with hyphens, or YYYY-MM-DD-<topic>.md for meeting notes");
    if (/-v\d/.test(stem)) problems.push("a file whose history git keeps has no version in its name");
    const date = stem.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1];
    if (date && !validDate(date)) problems.push(`the date ${date} does not exist`);
    const fixed = stem.toLowerCase().replace(/-v\d+(\.\d+)?/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return { ok: !problems.length, problems, suggest: problems.length && fixed.includes("-") ? `${fixed}.md` : null };
  }
  if (!EXPORT_EXT.includes(ext)) return { ok: true, skipped: true };
  const m = stem.match(EXPORT);
  const date = m?.[7]?.slice(1);
  if (m && (!date || validDate(date))) return { ok: true, status: m[6] };
  const problems = [m ? `the date ${date} does not exist` : "must be <project>-<type>[-<topic>]-v<M.m>-<DRAFT|REVIEW|APPROVED>[-YYYY-MM-DD], for example ACME-QUOTE-v1.2-APPROVED.docx"];
  return { ok: false, problems, suggest: suggest(stem, ext) };
}

// Guess the right name from the existing pieces · no version → v0.1 · no status → DRAFT (never guess APPROVED) · Thai text or too few pieces → null, a person names it
export function suggest(stem, ext) {
  let date = "", version = "", status = "";
  let rest = stem
    .replace(/(\d{4})-(\d{2})-(\d{2})/, (_, y, mo, d) => { date = `${y}-${mo}-${d}`; return " "; })
    .replace(/(\d{2})[-.](\d{2})[-.](\d{4})/, (_, d, mo, y) => { date = `${y}-${mo}-${d}`; return " "; });
  const parts = [];
  for (const t of rest.split(/[\s_-]+/).filter(Boolean)) {
    const v = t.match(/^v(\d+)(?:\.(\d+))?$/i) || t.match(/^(\d+)\.(\d+)$/);
    if (v) version = `v${v[1]}.${v[2] ?? 0}`;
    else if (STATUSES.includes(t.toUpperCase())) status = t.toUpperCase();
    else if (!DROP.test(t)) parts.push(t);
  }
  if (parts.length < 2 || parts.some((p) => /[^\x00-\x7F]/.test(p))) return null;
  const [proj, type, ...topic] = parts;
  return [proj.toUpperCase(), type.toUpperCase(), ...topic.map((t) => t.toLowerCase()), version || "v0.1", status || "DRAFT", ...(date ? [date] : [])].join("-") + ext;
}

const sameFile = (a, b) => { const x = statSync(a, { bigint: true }), y = statSync(b, { bigint: true }); return x.ino === y.ino && x.dev === y.dev; };

export function applyPlan(plan) {
  return plan.map(({ from, to }) => {
    if (/(^|[-_ ])APPROVED([-_ .]|$)/i.test(basename(from))) return `skip ${from}: an APPROVED file must not be edited · make a new DRAFT version instead`;
    if (!existsSync(from)) return `skip ${from}: file not found`;
    const target = join(dirname(from), basename(to));
    if (from === target) return null;
    if (existsSync(target) && !sameFile(from, target)) return `skip ${from}: ${target} already exists · pick another name in the plan`;
    if (existsSync(target)) { // differs only by case on a case-insensitive file system (Windows · macOS) → go through a temporary name
      const tmp = `${from}.rename-${process.pid}`;
      renameSync(from, tmp); renameSync(tmp, target);
    } else renameSync(from, target);
    return null;
  }).filter(Boolean);
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./doc-name-check.test.mjs").then((t) => t.selfTest());
  const p = argv.indexOf("--plan");
  const planFile = p >= 0 ? argv[p + 1] : null;
  const files = argv.filter((a, i) => !a.startsWith("--") && (p < 0 || i !== p + 1));
  if (argv.includes("--apply")) {
    if (!planFile || !existsSync(planFile)) return fail("Usage: node doc-name-check.mjs --plan renames.json --apply · create the plan first with <file...> --plan renames.json");
    const plan = JSON.parse(readFileSync(planFile, "utf8"));
    const skipped = applyPlan(plan);
    skipped.forEach((s) => console.error(s));
    if (skipped.length) process.exitCode = 1;
    const done = plan.length - skipped.length;
    return console.log(done ? `Renamed ${done} of ${plan.length} files${skipped.length ? " · skipped ones are listed above" : ""}` : `No file renamed (skipped ${skipped.length} of ${plan.length})`);
  }
  if (!files.length) return fail("Usage: node doc-name-check.mjs <file...> [--plan renames.json] | --plan renames.json --apply | --self-test");
  const plan = [];
  let bad = 0;
  for (const f of files) {
    const r = checkName(f);
    if (r.ok) { console.log(`${r.skipped ? "skip" : "pass"}  ${f}`); continue; }
    bad++;
    console.log(`FAIL  ${f}\n      ${r.problems.join(" · ")}\n      suggest: ${r.suggest ?? "(name it yourself: put the project code and type in English)"}`);
    if (r.suggest && r.suggest !== basename(f)) plan.push({ from: f, to: r.suggest }); // to = the new name only, the file stays in its folder
  }
  if (planFile) {
    writeFileSync(planFile, JSON.stringify(plan, null, 2) + "\n");
    return console.log(`Wrote a plan of ${plan.length} item(s) to ${planFile} · nothing renamed yet, check the plan and run again with --apply`);
  }
  if (bad) process.exitCode = 1;
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("doc-name-check.mjs")) main(process.argv.slice(2));
