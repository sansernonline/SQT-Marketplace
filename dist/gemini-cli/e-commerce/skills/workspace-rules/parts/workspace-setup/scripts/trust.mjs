// Add owner-approved lines to autoMode in ~/.claude/settings.json, so the auto mode classifier stops refusing that kind of action
// in every later session · the owner approves each kind once: an agent runs this command only when the owner asked for it, and the
// superuser hook answers "ask", so Claude Code shows the owner the exact command to approve (an agent may not widen its own permissions alone)
//   node setup.mjs --trust "<allow line>" [--trust "<line>"] [--trust-env "<environment line>"] [--check] [--project <dir>]
// Backs up settings.json into <project>/_to_delete/<YYYY-MM-DD>-trust/ before writing · a line already present is not added twice
// Owner 2026-12-01: "ให้ยืนยันแค่ครั้งเดียวพอ" · 38 classifier refusals in 3 days, half of them read-only checks, all gone after 1 allow line
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const MIN = 15, MAX = 800;
// A line must name one kind of action and where; a blanket grant is refused (reviewer 2026-12-02: "Any command is allowed everywhere" passed)
const BLANKET = /\b(any|all|every)\s+(commands?|actions?|tools?|things?|operations?)\b|\beverything\b|\banything\b|\bwhatever\b|\bunrestricted\b|\bno (limits?|restrictions?)\b|\bwithout (any )?(limits?|restrictions?)\b|ทุกคำสั่ง|ทุกอย่าง|อะไรก็ได้|ไม่จำกัด/i;
/** "" when the line is usable, else the reason it is refused */
export function badLine(line) {
  if (typeof line !== "string") return "not text";
  if (/[\r\n]/.test(line)) return "has a line break";
  if (line.trim().length < MIN) return `shorter than ${MIN} characters (say what is allowed and where)`;
  if (line.length > MAX) return `longer than ${MAX} characters`;
  if (BLANKET.test(line)) return "a blanket grant (name one kind of action and where it is allowed)";
  return "";
}

// Claude Code reads autoMode only from ~/.claude/settings.json (project files are ignored on purpose, docs "Configure auto mode", checked 2026-12-02),
// so a per-project limit has to live in the line's own words · the classifier reads lines as prose rules
// Owner 2026-12-02: "แยกงานใครงานมันใช่ไหม" → --trust lines are limited to the project by default, --all-projects keeps them machine-wide
export const SCOPE_HEAD = "Only in the project folder";
/** A remote like https://user:token@host/x keeps the user and token out of settings.json, even when the password holds a "/" (reviewer 2026-12-02) */
export function stripCreds(remote) {
  const s = String(remote ?? "");
  try { const u = new URL(s); if (u.username || u.password) { u.username = ""; u.password = ""; } return u.toString(); } catch { return s.replace(/\/\/\S*@/, "//"); }
}
/** "Only in the project folder <dir> and its worktrees (git remote <url>): <line>" · a line that already names this scope is left as it is */
export function scopeLine(line, project, remote = "") {
  if (String(line).startsWith(SCOPE_HEAD)) return line;
  remote = stripCreds(remote);
  return `${SCOPE_HEAD} ${project} and its git worktrees${remote ? ` (git remote ${remote})` : ""}: ${line}`;
}

/**
 * Add allow and environment lines to autoMode · returns { added: { allow, environment }, backup } or { error }
 * write = false → reports what would be added and changes nothing
 */
export function addTrust(settingsPath, { allow = [], environment = [] }, backupDir, write = true) {
  const bad = [...allow, ...environment].map((l) => [l, badLine(l)]).filter(([, e]) => e);
  if (bad.length) return { error: `line refused (${bad[0][1]}): ${String(bad[0][0]).slice(0, 80)}` };
  let j = {};
  if (existsSync(settingsPath)) {
    try { j = JSON.parse(readFileSync(settingsPath, "utf8")); } catch { return { error: `${settingsPath} is not readable JSON · fix it by hand first, nothing was changed` }; }
  }
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  if (!isObj(j) || (j.autoMode !== undefined && !isObj(j.autoMode))) return { error: `${settingsPath} or its autoMode is not a JSON object · nothing was changed` };
  const am = j.autoMode ?? {};
  for (const k of ["allow", "environment"]) if (am[k] !== undefined && !Array.isArray(am[k])) return { error: `autoMode.${k} in ${settingsPath} is not a list · nothing was changed` };
  // No environment list yet: writing one could replace Claude Code's own default context, so only an existing list is extended
  if (environment.length && !am.environment) return { error: "autoMode.environment does not exist yet · add the environment line by hand once, or use --trust only" };
  const addAllow = [...new Set(allow)].filter((l) => !(am.allow ?? []).includes(l));
  const addEnv = [...new Set(environment)].filter((l) => !am.environment.includes(l));
  const added = { allow: addAllow, environment: addEnv };
  if (!write || (!addAllow.length && !addEnv.length)) return { added, backup: null };
  if (addAllow.length) am.allow = [...(am.allow ?? ["$defaults"]), ...addAllow];
  if (addEnv.length) {
    // Before the "### User-specific" heading when it exists, else at the end (same order as the owner's own file)
    const at = am.environment.indexOf("### User-specific");
    if (at >= 0) am.environment.splice(at, 0, ...addEnv); else am.environment.push(...addEnv);
  }
  j.autoMode = am;
  let backup = null;
  if (existsSync(settingsPath)) {
    mkdirSync(backupDir, { recursive: true });
    backup = join(backupDir, `settings.before-trust-${new Date().toISOString().slice(11, 19).replace(/:/g, "")}.json`);   // 2 runs in a day keep both copies
    copyFileSync(settingsPath, backup);
  }
  writeFileSync(settingsPath, JSON.stringify(j, null, 2) + "\n");
  return { added, backup };
}
