#!/usr/bin/env node
// Merge every .claude/superuser/log/<date>/<agent>.jsonl file, sorted by time, into a Markdown table for people to read back
//   node log-to-md.mjs                 → today's log of the project in the current folder
//   node log-to-md.mjs 2026-10-06      → the log of the given date
//   node log-to-md.mjs 2026-10-06 --agent=developer → one agent only
//   node log-to-md.mjs 2026-10-06 --out → write to .claude/superuser/log/2026-10-06.md instead of printing to the screen · if the file exists, add --force
//   node log-to-md.mjs --self-test
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const USAGE = "Usage: node log-to-md.mjs [YYYY-MM-DD] [--agent=<name>] [--out [--force]] | --self-test";

// an unknown argument must fail, not stay silent and give today's log (it happened: --bogus gave today's table with exit 0)
export function parseArgs(args, today = new Date().toLocaleDateString("sv-SE")) {
  const opts = { day: today, only: undefined, out: false, force: false };
  for (const a of args) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(a)) {
      const d = new Date(`${a}T00:00:00Z`);
      if (isNaN(d) || !d.toISOString().startsWith(a)) throw new Error(`date ${a} does not exist · use the form YYYY-MM-DD, e.g. 2026-10-06`);
      opts.day = a;
    } else if (a.startsWith("--agent=") && a.length > 8) opts.only = a.slice(8);
    else if (a === "--out") opts.out = true;
    else if (a === "--force") opts.force = true;
    else throw new Error(`unknown "${a}" · a date must be YYYY-MM-DD · ${USAGE}`);
  }
  if (opts.force && !opts.out) throw new Error(`--force is used only together with --out · ${USAGE}`);
  return opts;
}

// files of that day: 1 file per agent in <date>/ · the old combined file <date>.jsonl is read too
export function readRows(logDir, day, only) {
  const dayDir = join(logDir, day);
  const sources = [
    ...(existsSync(dayDir) ? readdirSync(dayDir).filter((n) => n.endsWith(".jsonl")).map((n) => join(dayDir, n)) : []),
    ...(existsSync(join(logDir, `${day}.jsonl`)) ? [join(logDir, `${day}.jsonl`)] : []),
  ];
  if (!sources.length) return null;
  return sources.flatMap((file) => readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean).map((line) => {
    try { return JSON.parse(line); } catch { return null; }
  }).filter(Boolean))
    .filter((r) => !only || r.agent === only)
    .sort((a, b) => String(a.ts).localeCompare(String(b.ts)));
}

const cell = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
const mark = (ok) => (ok === true ? "✓" : ok === false ? "✗" : "");

// agent with a short id · a spawn row says the role called · a review row says the verdict
const who = (r) => `${cell(r.agent)}${r.id ? ` · ${cell(r.id)}` : ""}`;
const what = (r) => {
  if (r.event === "review") return `ตรวจ ${cell(r.task)} รอบ ${cell(r.round)} โดย ${cell(r.by)}${r.by_id ? ` · ${cell(r.by_id)}` : ""} → ${cell(r.result)} · สูง ${cell(r.high)} กลาง ${cell(r.mid)} ต่ำ ${cell(r.low)}`;
  const spawn = r.role ? `→ ${cell(r.role)}${r.role_model ? ` (${cell(r.role_model)})` : ""}${r.spawned_id ? ` · ${cell(r.spawned_id)}` : ""} · ` : "";
  return `${r.correction ? "⚠ แก้ · " : ""}${spawn}${cell(r.target || r.prompt || r.source)}`;
};
const reviewOk = (r) => (r.event === "review" ? r.result === "ผ่าน" : r.ok);

export function toMarkdown(rows, day, only) {
  const reviews = rows.filter((r) => r.event === "review");
  return [
    `# SuperUser log · ${day}${only ? ` · ${only}` : ""}`,
    "",
    `${rows.length} รายการ · ล้มเหลว ${rows.filter((r) => r.ok === false).length} · ผู้ใช้แก้ ${rows.filter((r) => r.correction).length} · รอบตรวจ ${reviews.length} (ไม่ผ่าน ${reviews.filter((r) => r.result !== "ผ่าน").length})`,
    "",
    "| เวลา | session | agent | โมเดล | เหตุการณ์ | เครื่องมือ | เป้าหมาย | ผล |",
    "|---|---|---|---|---|---|---|---|",
    ...rows.map((r) => `| ${cell(r.ts?.slice(11, 19))} | ${cell(r.session)} | ${who(r)} | ${cell(r.model)} | ${cell(r.event)} | ${cell(r.tool)} | ${what(r)} | ${mark(reviewOk(r))} |`),
    "",
  ].join("\n");
}

function main(args) {
  if (args.includes("--self-test")) return import("./log-to-md.test.mjs").then((t) => t.selfTest());
  let opts;
  try { opts = parseArgs(args); } catch (e) { return fail(e.message); }
  // .claude/superuser/ is the new location · .superuser/ is the old location of old projects
  const teamDir = [join(".claude", "superuser"), ".superuser"].map((rel) => join(process.cwd(), rel)).find(existsSync) ?? join(process.cwd(), ".claude", "superuser");
  const logDir = join(teamDir, "log");
  const rows = readRows(logDir, opts.day, opts.only);
  if (!rows) return fail(`no log for ${opts.day} in ${logDir}`);
  const md = toMarkdown(rows, opts.day, opts.only);
  if (!opts.out) return process.stdout.write(md);
  const target = join(logDir, `${opts.day}.md`);
  if (existsSync(target) && !opts.force) return fail(`${target} already exists · add --force to overwrite, or view it on screen without --out`);
  writeFileSync(target, md);
  console.log(`wrote ${target}`);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("log-to-md.mjs")) main(process.argv.slice(2));
