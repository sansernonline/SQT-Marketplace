#!/usr/bin/env node
// Quota of each LLM account for spreading work across accounts · read only from local sources, reads no credentials, calls no API itself
//   node quota.mjs record                 called by the Claude Code status line: reads JSON from stdin (the rate_limits field) and writes it to ~/.claude/superuser/quota/<account>.json
//   node quota.mjs snapshot [--out <file>] merge the quota of every account (files written by record + Codex sessions) into quota.json for plan.mjs --quota
// account name = the SQT_ACCOUNT variable, or the folder name of CLAUDE_CONFIG_DIR / CODEX_HOME, or "default"
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export const QUOTA_DIR = join(homedir(), ".claude", "superuser", "quota");

// last folder name · split by hand because basename on Linux does not split Windows paths that use \
const lastPart = (dir) => dir.replace(/[\\/]+$/, "").split(/[\\/]/).pop();

export function accountName(env = process.env, tool = "claude") {
  if (env.SQT_ACCOUNT) return env.SQT_ACCOUNT;
  const dir = tool === "codex" ? env.CODEX_HOME : env.CLAUDE_CONFIG_DIR;
  // variable not set = the tool's default folder (~/.claude or ~/.codex), so the name matches the hook and the accounts.json template
  return dir ? lastPart(dir) : tool === "codex" ? ".codex" : ".claude";
}

const iso = (sec) => (sec ? new Date(sec * 1000).toISOString() : null);

// status line data → quota record (fields per code.claude.com/docs/en/statusline · checked 2026-10-27) · field missing = a plan with no limit, or no first response yet
export function fromStatusLine(input, env = process.env, now = new Date()) {
  const rl = input?.rate_limits;
  if (!rl) return null;
  const win = (w) => (w ? { used: Number(w.used_percentage ?? 0), reset: iso(w.resets_at) } : null);
  const q = { account: accountName(env, "claude"), tool: "claude", at: now.toISOString(), five_hour: win(rl.five_hour), week: win(rl.seven_day) };
  const ctx = input?.context_window?.used_percentage;
  if (ctx != null) q.context = Number(ctx);
  return q;
}

// token_count event in a Codex session (rate_limits.primary/secondary · used_percent · window_minutes · resets_at) · checked against real local files 2026-10-27
export function fromCodexLine(line, account) {
  const d = JSON.parse(line), rl = d?.payload?.rate_limits ?? d?.payload?.info?.rate_limits;
  if (!rl) return null;
  const wins = [rl.primary, rl.secondary].filter(Boolean).map((w) => ({ used: Number(w.used_percent ?? 0), reset: iso(w.resets_at), minutes: w.window_minutes ?? null }));
  const short = wins.filter((w) => w.minutes && w.minutes <= 600).sort((a, b) => a.minutes - b.minutes)[0] ?? null;
  const long = wins.filter((w) => !w.minutes || w.minutes > 600).sort((a, b) => (b.minutes ?? 0) - (a.minutes ?? 0))[0] ?? null;
  return { account, tool: "codex", at: d.timestamp ?? null, five_hour: short, week: long, plan: rl.plan_type ?? null };
}

function newestCodex(home, account) {
  const root = join(home, "sessions");
  if (!existsSync(root)) return null;
  const files = readdirSync(root, { recursive: true }).filter((f) => String(f).endsWith(".jsonl")).map((f) => join(root, String(f)))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs).slice(0, 20);
  for (const f of files) {
    const lines = readFileSync(f, "utf8").split("\n").filter((l) => l.includes('"rate_limits"'));
    for (const l of lines.reverse()) { try { const q = fromCodexLine(l, account); if (q) return q; } catch { /* bad line, skip */ } }
  }
  return null;
}

export function snapshot({ quotaDir = QUOTA_DIR, codexHomes = [process.env.CODEX_HOME ?? join(homedir(), ".codex")] } = {}) {
  const accounts = [];
  if (existsSync(quotaDir)) for (const f of readdirSync(quotaDir).filter((x) => x.endsWith(".json"))) {
    try { accounts.push(JSON.parse(readFileSync(join(quotaDir, f), "utf8"))); } catch { /* bad file, skip */ }
  }
  for (const home of codexHomes) {
    const q = newestCodex(home, process.env.SQT_ACCOUNT && codexHomes.length === 1 ? process.env.SQT_ACCOUNT : lastPart(home));
    if (q && !accounts.some((a) => a.account === q.account)) accounts.push(q);
  }
  return { at: new Date().toISOString(), accounts };
}

// merge quota into the plan's account list (linked by name = account) · a window past its reset time counts as full again · at the weekly limit the quota is 0 until it resets
export function applyQuota(accounts, snap, now = new Date()) {
  const hours = (isoTime) => (isoTime ? (Date.parse(isoTime) - now.getTime()) / 3600000 : null);
  return accounts.map((a) => {
    const q = snap?.accounts?.find((x) => x.account === a.name);
    if (!q) return a;
    const five = q.five_hour && hours(q.five_hour.reset) > 0 ? q.five_hour : null;
    const week = q.week && hours(q.week.reset) > 0 ? q.week : null;
    if (week && week.used >= 100) return { ...a, remaining_k: 0, week_left_k: 0, reset_in_hours: hours(week.reset), week_reset_in_hours: hours(week.reset), limited_by: "week", quota_at: q.at };
    // weekly bucket size known (week_cap_k) → compute both buckets in tokens and take the smaller · plan-assign also deducts the weekly bucket and refills the 5-hour bucket by no more than the week has left
    if (a.week_cap_k) {
      const weekLeft = a.week_cap_k * (week ? 1 - week.used / 100 : 1);
      const fiveLeft = five ? a.cap_k * (1 - five.used / 100) : a.cap_k;
      return { ...a, remaining_k: Math.max(0, Math.min(fiveLeft, weekLeft)), week_left_k: weekLeft,
        reset_in_hours: five ? hours(five.reset) : a.reset_in_hours, week_reset_in_hours: week ? hours(week.reset) : null,
        limited_by: weekLeft < fiveLeft ? "week" : "five_hour", quota_at: q.at };
    }
    if (!five) return { ...a, quota_at: q.at };
    // use the smaller remainder of the 5-hour window and the long window · when the long window is nearly full, the free 5-hour window cannot be used fully
    const fiveShare = 1 - five.used / 100, weekShare = week ? 1 - week.used / 100 : 1;
    // limited_by says which bucket holds it back, so the dispatcher waits once until that bucket resets (set 3 2026-11-20: the weekly bucket held it back, but checks were scheduled every 5 h)
    return { ...a, remaining_k: a.cap_k * Math.max(0, Math.min(fiveShare, weekShare)), reset_in_hours: hours(five.reset),
      week_reset_in_hours: week ? hours(week.reset) : null, limited_by: weekShare < fiveShare ? "week" : "five_hour", quota_at: q.at };
  });
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === "record") {
    let text = "";
    for await (const chunk of process.stdin) text += chunk;
    let input = null;
    try { input = JSON.parse(text); } catch { /* status line sent bad data, record nothing */ }
    const q = fromStatusLine(input);
    if (q) { mkdirSync(QUOTA_DIR, { recursive: true }); writeFileSync(join(QUOTA_DIR, `${q.account.replace(/[^\w.-]/g, "_")}.json`), JSON.stringify(q)); }
    // print a short line for the status line to show
    console.log(q?.five_hour ? `${q.account} · 5 ชม. ${Math.round(q.five_hour.used)}%${q.week ? ` · สัปดาห์ ${Math.round(q.week.used)}%` : ""}` : "");
    return;
  }
  if (cmd === "snapshot") {
    const out = rest[rest.indexOf("--out") + 1];
    const snap = snapshot();
    if (rest.includes("--out") && out) { writeFileSync(out, JSON.stringify(snap, null, 2)); console.log(`wrote ${out} · ${snap.accounts.length} accounts`); }
    else console.log(JSON.stringify(snap, null, 2));
    return;
  }
  console.error("Usage: node quota.mjs record (called by the status line) · node quota.mjs snapshot [--out quota.json]");
  process.exit(1);
}

if (process.argv[1]?.endsWith("quota.mjs")) main().catch((e) => { console.error(e.message); process.exit(1); });
