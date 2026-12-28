#!/usr/bin/env node
// Weekly look at the SuperUser log of one project · runs at session start only, no background process
// node weekly-lessons.mjs [--days 7] → report · --done → this week's summary was shown · --hook → SessionStart
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DAY_MS = 864e5, WEEK_DAYS = 7, REPEATED = 2, MAX_ROWS = 8, MAX_TEXT = 200;
const STATE_FILE = "weekly-lessons.json";

const readJson = (file, fallback) => { try { return JSON.parse(readFileSync(file, "utf8")); } catch { return fallback; } };
const oneLine = (text) => String(text ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_TEXT);
const localDay = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

// The nearest .claude/superuser that has a log · the one in the home folder belongs to the machine, not to a project
export function findTeamDir(start, home = homedir()) {
  for (let dir = resolve(start); dir !== resolve(home); dir = dirname(dir)) {
    const teamDir = join(dir, ".claude", "superuser");
    if (existsSync(join(teamDir, "log"))) return teamDir;
    if (dirname(dir) === dir) return null;
  }
  return null;
}

function readLines(file, wanted = () => true) {
  let text = ""; try { text = readFileSync(file, "utf8"); } catch { return []; }
  return text.split("\n").filter((line) => line && wanted(line)).flatMap((line) => { try { return [JSON.parse(line)]; } catch { return []; } });
}

// Same gate = same problem · same tool = same problem only when the error message matches too, numbers aside
// The log cuts long lines, so a long command may have lost its "→ error" part: the cause is unknown and it is not counted
function causeOf({ kind, gate, text }) {
  if (kind !== "tool-error") return `${kind} · ${String(text).match(/^\s*([^:]{3,40}?) \(SuperUser\)/)?.[1] ?? gate}`;
  const at = String(text).indexOf(" → ");
  if (at < 0) return null;
  const error = String(text).slice(at + 3);
  return `${kind} · ${gate} · ${oneLine(error).replace(/\d+/g, "#").slice(0, 60)}`;
}

export function collect(teamDir, days = WEEK_DAYS, now = new Date()) {
  const logDir = join(teamDir, "log"), from = localDay(new Date(now.getTime() - days * DAY_MS));
  const causes = new Map(), corrections = [];
  for (const day of readdirSync(logDir).filter((name) => /^\d{4}-\d{2}-\d{2}$/.test(name) && name >= from).sort()) {
    for (const entry of readLines(join(logDir, day, "blocks-errors.jsonl"))) {
      const cause = causeOf(entry), seen = causes.get(cause);
      if (!cause) continue;
      causes.set(cause, { cause, times: (seen?.times ?? 0) + 1, last: `${String(entry.ts).slice(0, 16)} ${oneLine(entry.text)}` });
    }
    for (const entry of readLines(join(logDir, day, "main.jsonl"), (line) => line.includes('"correction":true')))
      corrections.push(`${String(entry.ts).slice(0, 16)} ${oneLine(entry.prompt)}`);
  }
  const repeated = [...causes.values()].filter(({ times }) => times >= REPEATED).sort((a, b) => b.times - a.times);
  return { repeated: repeated.slice(0, MAX_ROWS), corrections: corrections.slice(-MAX_ROWS) };
}

export function report({ repeated, corrections }, days = WEEK_DAYS) {
  const list = (rows) => rows.map((row) => `- ${row}`).join("\n") || "- none";
  return `Last ${days} days\n\nRepeated blocks and errors:\n${list(repeated.map((r) => `${r.times}x ${r.cause} · last ${r.last}`))}\n\nMessages that sound like a correction (matched by words, so check each):\n${list(corrections)}`;
}

// Offered at most once a day until the summary is shown, then quiet for a week
export function weeklyNotice(teamDir, now = new Date()) {
  const config = readJson(join(teamDir, "config.json"), {});
  if (config.modules?.log === false || config.modules?.weekly_lessons === false) return "";
  const stateFile = join(teamDir, STATE_FILE), state = readJson(stateFile, {});
  const isWithin = (at, days) => now - Date.parse(at ?? 0) < days * DAY_MS;
  if (isWithin(state.done, WEEK_DAYS) || isWithin(state.offered, 1)) return "";
  const { repeated, corrections } = collect(teamDir, WEEK_DAYS, now);
  if (!repeated.length && corrections.length < REPEATED) return "";
  writeFileSync(stateFile, JSON.stringify({ ...state, offered: now.toISOString() }));
  return `Weekly lessons: this project has ${repeated.length} repeated block(s) or error(s) and ${corrections.length} possible correction(s) from the last ${WEEK_DAYS} days. Do the user's own request first. Then, before its final report, open skill \`weekly-lessons:weekly-lessons\` and add its short summary at the end of that report.`;
}

export function markDone(teamDir, now = new Date()) {
  writeFileSync(join(teamDir, STATE_FILE), JSON.stringify({ done: now.toISOString() }));
}

function main(args) {
  if (args.includes("--hook")) {
    const input = readJson(0, {}), teamDir = findTeamDir(input.cwd ?? process.cwd());
    const additionalContext = teamDir && weeklyNotice(teamDir);
    if (additionalContext) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext } }));
    return;
  }
  const teamDir = findTeamDir(process.cwd());
  if (!teamDir) { console.log("No .claude/superuser/log here: run it inside a project that uses SuperUser."); return; }
  if (args.includes("--done")) { markDone(teamDir); console.log("Marked: the next summary comes in 7 days."); return; }
  const days = Number(args[args.indexOf("--days") + 1]) || WEEK_DAYS;
  console.log(report(collect(teamDir, days), days));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // A broken log must not disturb the session
  try { main(process.argv.slice(2)); } catch (error) { console.error(`weekly-lessons: ${error.message}`); process.exitCode = process.argv.includes("--hook") ? 0 : 1; }
}
