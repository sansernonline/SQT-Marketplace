import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { collect, findTeamDir, markDone, weeklyNotice } from "./weekly-lessons.mjs";

const NOW = new Date(2026, 11, 29, 10), HOUR = 36e5;
const later = (hours) => new Date(NOW.getTime() + hours * HOUR);

function withProject(run) {
  const root = mkdtempSync(join(tmpdir(), "weekly lessons & "));
  const teamDir = join(root, ".claude", "superuser");
  const log = (day, file, rows) => {
    mkdirSync(join(teamDir, "log", day), { recursive: true });
    writeFileSync(join(teamDir, "log", day, file), rows.map((row) => (typeof row === "string" ? row : JSON.stringify(row))).join("\n"));
  };
  try { return run({ root, teamDir, log }); } finally { rmSync(root, { recursive: true, force: true }); }
}
const block = (text) => ({ ts: "2026-12-28T10:00:00", kind: "block", gate: "block", text });
const failure = (text) => ({ ts: "2026-12-28T10:00:00", kind: "tool-error", gate: "Bash", text });

test("counts the same cause once, drops one-offs, old days and broken lines", () => withProject(({ teamDir, log }) => {
  log("2026-12-28", "blocks-errors.jsonl", [block("Request ledger (SuperUser): a"), block("Request ledger (SuperUser): b"), "{broken",
    failure("npm a → exit 1 at line 20"), failure("npm b → exit 1 at line 31"), failure("ls → no such file"), failure("cd /long/path && cut off"), failure("cd /long/path && cut off")]);
  log("2026-12-01", "blocks-errors.jsonl", [failure("ls → no such file")]);
  log("2026-12-27", "main.jsonl", [{ ts: "2026-12-27T09:00:00", prompt: "ไม่ใช่ แก้ใหม่", correction: true }, { prompt: "ok" }]);
  const { repeated, corrections } = collect(teamDir, 7, NOW);
  assert.deepEqual(repeated.map(({ cause, times }) => [cause, times]), [["block · Request ledger", 2], ["tool-error · Bash · exit # at line #", 2]]);
  assert.equal(corrections.length, 1);
}));

test("offers once a day until shown, then stays quiet for a week", () => withProject(({ teamDir, log }) => {
  log("2026-12-28", "blocks-errors.jsonl", [block("Path gate (SuperUser): a"), block("Path gate (SuperUser): b")]);
  assert.match(weeklyNotice(teamDir, NOW), /1 repeated/);
  assert.equal(weeklyNotice(teamDir, later(2)), "");
  assert.match(weeklyNotice(teamDir, later(25)), /1 repeated/);
  markDone(teamDir, later(26));
  assert.equal(weeklyNotice(teamDir, later(26 + 24 * 3)), "");
}));

test("says nothing and writes nothing when the week was clean or the switch is off", () => withProject(({ teamDir, log }) => {
  log("2026-12-28", "blocks-errors.jsonl", [block("Path gate (SuperUser): a")]);
  assert.equal(weeklyNotice(teamDir, NOW), "");
  log("2026-12-28", "blocks-errors.jsonl", [block("Path gate (SuperUser): a"), block("Path gate (SuperUser): b")]);
  writeFileSync(join(teamDir, "config.json"), '{"modules":{"weekly_lessons":false}}');
  assert.equal(weeklyNotice(teamDir, NOW), "");
  assert.equal(existsSync(join(teamDir, "weekly-lessons.json")), false);
}));

test("finds the project from a subfolder, never the home folder", () => withProject(({ root, teamDir, log }) => {
  log("2026-12-28", "main.jsonl", []);
  mkdirSync(join(root, "src", "deep"), { recursive: true });
  assert.equal(findTeamDir(join(root, "src", "deep")), teamDir);
  assert.equal(findTeamDir(join(root, "src"), root), null);
}));

test("the hook command answers in hook JSON and survives bad input", () => withProject(({ root, log }) => {
  const today = new Date(), day = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  log(day, "blocks-errors.jsonl", [block("Path gate (SuperUser): a"), block("Path gate (SuperUser): b")]);
  const run = (input) => spawnSync(process.execPath, [fileURLToPath(new URL("./weekly-lessons.mjs", import.meta.url)), "--hook"], { input, cwd: root, encoding: "utf8" });
  const answer = run(JSON.stringify({ cwd: root }));
  assert.match(JSON.parse(answer.stdout).hookSpecificOutput.additionalContext, /weekly-lessons:weekly-lessons/);
  const bad = run("not json");
  assert.deepEqual([bad.status, bad.stdout], [0, ""]);
}));
