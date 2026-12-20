#!/usr/bin/env node
// node scorecard.mjs [--log <log folder>] [--out <file>]            report of this project (default .claude/superuser/log → log/MODEL-REPORT.md)
// node scorecard.mjs --rollup <project 1> <project 2> ... --out <file>  combine several projects (only when a person asks · read-only)
// node scorecard.mjs --pick <step> [--candidates haiku,sonnet] [--log <folder>]  pick a model for the next task of that step, once, with Thompson sampling
// node scorecard.mjs --self-test
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname, resolve, sep, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { readJson, collectProject } from "./collect.mjs";
import { buildReport, aggregate } from "./report.mjs";
import { contenders, pickOnce } from "./choose.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const TEAM_DIRS = [join(".claude", "superuser"), ".superuser"];

const logDirOf = (project) => join(project, TEAM_DIRS.find((d) => existsSync(join(project, d))) ?? TEAM_DIRS[0], "log");
// Windows ignores the case of paths · compare both in lower case, otherwise --out c:/… slips past the rule "never write into a project being read"
const norm = (p) => (process.platform === "win32" ? resolve(p).toLowerCase() : resolve(p));
export const isInside = (file, folder) => (norm(file) + sep).startsWith(norm(folder) + sep);

export function parseArgs(argv) {
  const args = { rollup: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--self-test") args.selfTest = true;
    else if (argv[i] === "--log") args.log = argv[++i];
    else if (argv[i] === "--out") args.out = argv[++i];
    else if (argv[i] === "--pick") args.pick = argv[++i] ?? "";
    else if (argv[i] === "--candidates") args.candidates = (argv[++i] ?? "").split(",").filter(Boolean);
    else if (argv[i] === "--rollup") { while (argv[i + 1] && !argv[i + 1].startsWith("--")) args.rollup.push(argv[++i]); args.isRollup = true; }
  }
  return args;
}

function run(args) {
  const prices = readJson(join(HERE, "..", "references", "prices.json"), null);
  if (args.isRollup) {
    if (!args.rollup.length || !args.out) return fail("--rollup needs at least 1 project folder and --out");
    const bad = args.rollup.find((p) => isInside(args.out, p));
    if (bad) return fail(`--out is inside a project being read (${bad}) · a multi-project rollup must not write into a project being read`);
    return write(args.out, buildReport(args.rollup.map((p) => [basename(resolve(p)), logDirOf(p)]), prices));
  }
  const log = resolve(args.log ?? logDirOf(process.cwd()));
  if (!existsSync(log)) return fail(`log folder not found: ${log} · no sub-agent work to summarise yet`);
  if (args.pick !== undefined) return pick(args, log, prices);
  write(args.out ?? join(log, "MODEL-REPORT.md"), buildReport([[basename(dirname(dirname(dirname(log)))) || "โปรเจกต์นี้", log]], prices));
}

// print one model name for the lead to put in the model of the next task · fewer than 2 challengers = nothing to choose from
function pick(args, log, prices) {
  if (!args.pick || args.pick.startsWith("--")) return fail("--pick must be followed by a step name, e.g. --pick review");
  const list = contenders(aggregate(collectProject(log, "here").runs, prices), args.pick, prices, args.candidates ?? []);
  if (list.length < 2) return fail(`step ${args.pick} has ${list.length} challenger(s) · add more with --candidates or follow the level table in superuser section 5`);
  console.log(pickOnce(list));
}

function write(file, text) {
  mkdirSync(dirname(resolve(file)), { recursive: true });
  writeFileSync(file, text);
  console.log(`wrote ${file}`);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const args = parseArgs(process.argv.slice(2));
if (args.selfTest) await (await import("./self-test.mjs")).selfTest();
else run(args);
