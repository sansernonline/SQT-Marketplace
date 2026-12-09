#!/usr/bin/env node
// Check document file names against ../SKILL.md sections 2–4 and propose the right name · exit 1 on a wrong name
//   node doc-name-check.mjs <file...> [--project <Name>]       check · the project name comes from --project, else from the line "- **ชื่อโปรเจกต์:** <Name>"
//                                                              under "กติกา" in the nearest .claude/superuser/CONTEXT.md above each file
//   node doc-name-check.mjs <file...> --plan renames.json      write a rename plan [{from,to}] (to = the new name, same folder) without touching files (edit the plan before acting)
//   node doc-name-check.mjs --plan renames.json --apply        rename per the plan · never touches finished files (old `-APPROVED` names and any v1 or later version such as v1.0 or v1.3, which have been sent) · never overwrites an existing file
//   node doc-name-check.mjs --self-test
// Cannot check: a person's name in the file name · the language of the content · received files keep their original name (do not put files in ref/ into the plan)
import { existsSync, readFileSync, writeFileSync, renameSync, statSync } from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";

// <Project>-<type>[-<topic>]-v<M>.<m>[-YYYY-MM-DD] · lowercase except the project name, which keeps the case the owner agreed (owner 2026-12-10: Capit, not CAPIT)
// no status word: v0.x = draft, v1.0 on = finished, no approval step (owner 2026-12-09)
const EXPORT = /^([A-Za-z0-9]+)-([a-z0-9]+)((?:-[a-z0-9]+)*)-v(0|[1-9]\d*)\.(0|[1-9]\d*)(-\d{4}-\d{2}-\d{2})?$/; // no leading zeros: v01.0 and v1.00 do not pass
const STATUS_WORD = /-(draft|review|approved)(?=-\d{4}-\d{2}-\d{2}$|$)/i; // the old form (until 2026-12-09) put one of these after the version
const EXPORT_EXT = [".docx", ".pdf", ".pptx", ".xlsx"]; // export files per section 1 · md is checked another way
// Names that a tool or the repo expects (a skill's SKILL.md · superuser team files · BUILD-PLAN.md · index.md of a docs site)
const MD_KNOWN = ["README", "CHANGELOG", "LICENSE", "CONTRIBUTING", "SECURITY", "CODE_OF_CONDUCT", "THIRD-PARTY-NOTICES", "AGENTS", "CLAUDE", "GEMINI", "KIMI",
  "SKILL", "BUILD-PLAN", "CONTEXT", "TEAM", "TASK", "HISTORY", "IMPROVEMENTS", "index"];
const STATUSES = ["draft", "review", "approved"];
const DROP = /^(final\d*|new|copy|latest|edit(ed)?)$/i; // words that SKILL.md section 7 says do not tell the version

const NO_STATUS = "names carry no status word since 2026-12-09 · the number says it: v0.x is a draft, v1.0 on is finished";

const NAME_LINE = /^- \*\*ชื่อโปรเจกต์:\*\*\s*`?([A-Za-z0-9]+)`?/m;
const contextCache = new Map();

// The project name from the nearest .claude/superuser/CONTEXT.md at or above dir · null when no such line exists
export function readProjectName(dir) {
  const start = resolve(dir);
  if (contextCache.has(start)) return contextCache.get(start);
  const file = join(start, ".claude", "superuser", "CONTEXT.md");
  const up = dirname(start);
  const name = existsSync(file) ? (readFileSync(file, "utf8").match(NAME_LINE)?.[1] ?? null) : up === start ? null : readProjectName(up);
  contextCache.set(start, name);
  return name;
}

// The first piece of a name is the project name in the wrong case (CAPIT-mockup · capit-arch-er while the project is Capit)
const wrongCase = (stem, project) => { const first = stem.split("-")[0]; return project && first !== project && first.toLowerCase() === project.toLowerCase(); };
const caseProblem = (project) => `the project name is written "${project}", exactly as the line ชื่อโปรเจกต์ in .claude/superuser/CONTEXT.md`;
const CAPS_HINT = "capitals are kept only for the project name, and no project name is set: add \"- **ชื่อโปรเจกต์:** <Name>\" under กติกา in .claude/superuser/CONTEXT.md or pass --project <Name>";

const validDate = (s) => { const d = new Date(`${s}T00:00:00Z`); return !isNaN(d) && d.toISOString().startsWith(s); };

export function checkName(file, project = null) {
  const ext = extname(file).toLowerCase(), stem = basename(file, extname(file));
  if (ext === ".md") {
    if (MD_KNOWN.includes(stem)) return { ok: true };
    const problems = [];
    if (wrongCase(stem, project)) problems.push(caseProblem(project));
    const own = project && stem.startsWith(`${project}-`) ? `x-${stem.slice(project.length + 1)}` : stem; // the project name may lead in its own case
    if (!/^[a-z0-9]+(-[a-z0-9]+)+$/.test(own)) problems.push("markdown uses <type>-<topic>.md in lowercase with hyphens, or YYYY-MM-DD-<topic>.md for meeting notes");
    if (/-v\d/.test(stem)) problems.push("a file whose history git keeps has no version in its name");
    const date = stem.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1];
    if (date && !validDate(date)) problems.push(`the date ${date} does not exist`);
    const fixed = keepProject(stem.toLowerCase().replace(/-v\d+(\.\d+)?/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), project);
    return { ok: !problems.length, problems, suggest: problems.length && fixed.includes("-") ? `${fixed}.md` : null };
  }
  if (!EXPORT_EXT.includes(ext)) {
    // a file that starts with the project name (mockup · figure · logo): the name in its own case, the rest lowercase
    const first = stem.split("-")[0], rest = stem.slice(first.length);
    if (!project || first.toLowerCase() !== project.toLowerCase() || !rest.startsWith("-")) return { ok: true, skipped: true };
    const problems = [...(first !== project ? [caseProblem(project)] : []), ...(rest !== rest.toLowerCase() ? ["after the project name the rest of the name is lowercase"] : [])];
    return problems.length ? { ok: false, problems, suggest: `${project}${rest.toLowerCase()}${ext}` } : { ok: true };
  }
  const m = stem.match(EXPORT);
  const date = m?.[6]?.slice(1);
  if (m) {
    const problems = [];
    if (wrongCase(stem, project)) problems.push(caseProblem(project));
    else if (/[A-Z]/.test(m[1]) && m[1] !== project) problems.push(project ? `only the project name "${project}" keeps capitals · other names are lowercase` : CAPS_HINT);
    if (date && !validDate(date)) problems.push(`the date ${date} does not exist`);
    if (extname(file) !== ext) problems.push(`the extension is lowercase too (${ext})`);
    if (!problems.length) return { ok: true, status: Number(m[4]) >= 1 ? "finished" : "draft" };
    return { ok: false, problems, suggest: suggest(stem, ext, project) };
  }
  const problems = STATUS_WORD.test(stem) && stem.replace(STATUS_WORD, "").toLowerCase().match(EXPORT)
    ? [NO_STATUS] // the old form, right in every other way, such as acme-quote-v0.3-draft or BLIP-TEST-cases-v1.3-DRAFT
    : ["must be <Project>-<type>[-<topic>]-v<M.m>[-YYYY-MM-DD], lowercase except the project name, for example acme-quote-v0.2.docx (draft) or Capit-brd-v1.0.docx (finished)"];
  const endDate = stem.match(/-(\d{4}-\d{2}-\d{2})$/)?.[1];
  if (endDate && !validDate(endDate)) problems.push(`the date ${endDate} does not exist`);
  return { ok: false, problems, suggest: suggest(stem, ext, project) };
}

// The first piece goes back to the project name's own case when it is the project name
const keepProject = (name, project) => project && name.split("-")[0] === project.toLowerCase() ? project + name.slice(project.length) : name;

// Guess the right name from the existing pieces · lowercase except the project name · no version → v0.1 · a status word (draft · review · approved) is dropped
// Thai text or too few pieces → null, a person names it
export function suggest(stem, ext, project = null) {
  let date = "", version = null;
  let rest = stem
    .replace(/(\d{4})-(\d{2})-(\d{2})/, (_, y, mo, d) => { date = `${y}-${mo}-${d}`; return " "; })
    .replace(/(\d{2})[-.](\d{2})[-.](\d{4})/, (_, d, mo, y) => { date = `${y}-${mo}-${d}`; return " "; });
  const parts = [];
  for (const t of rest.split(/[\s_-]+/).filter(Boolean)) {
    const v = t.match(/^v(\d+)(?:\.(\d+))?$/i) || t.match(/^(\d+)\.(\d+)$/);
    if (v) version = [Number(v[1]), v[2] === undefined ? 0 : Number(v[2])];
    else if (!STATUSES.includes(t.toLowerCase()) && !DROP.test(t)) parts.push(t.toLowerCase());
  }
  if (parts.length < 2 || parts.some((p) => /[^\x00-\x7F]/.test(p))) return null;
  const v = version ? `v${version[0]}.${version[1]}` : "v0.1";
  return keepProject([...parts, v, ...(date ? [date] : [])].join("-"), project) + ext;
}

const sameFile = (a, b) => { const x = statSync(a, { bigint: true }), y = statSync(b, { bigint: true }); return x.ino === y.ino && x.dev === y.dev; };

// finished = the old word approved, or any v1 or later version (v1.0 · v1.3 · v2.0): it has been sent, so the copy stays as the reader holds it
const isFinished = (name) => /(^|[-_ ])APPROVED([-_ .]|$)/i.test(name) || /(^|[-_ ])v[1-9]\d*\.\d+(?!\d)/i.test(name);

export function applyPlan(plan) {
  return plan.map(({ from, to }) => {
    if (isFinished(basename(from))) return `skip ${from}: a finished file (v1.0 on) has been sent and must not be renamed or edited · use the new form from the next number`;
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
  const p = argv.indexOf("--plan"), q = argv.indexOf("--project");
  const planFile = p >= 0 ? argv[p + 1] : null;
  const given = q >= 0 ? argv[q + 1] : null;
  if (q >= 0 && !/^[A-Za-z0-9]+$/.test(given ?? "")) return fail("--project takes the name used in file names: letters and digits only, such as --project Capit");
  const files = argv.filter((a, i) => !a.startsWith("--") && (p < 0 || i !== p + 1) && (q < 0 || i !== q + 1));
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
  const named = new Set();
  for (const f of files) {
    const project = given ?? readProjectName(dirname(f));
    if (!named.has(project)) { named.add(project); console.log(project ? `project name: ${project}` : "project name: not set (no ชื่อโปรเจกต์ line in .claude/superuser/CONTEXT.md) · names are checked as all lowercase"); }
    const r = checkName(f, project);
    if (r.ok) { console.log(`${r.skipped ? "skip" : "pass"}  ${f}`); continue; }
    bad++;
    console.log(`FAIL  ${f}\n      ${r.problems.join(" · ")}\n      suggest: ${r.suggest ?? "(name it yourself: put the project name and type in English)"}`);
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
