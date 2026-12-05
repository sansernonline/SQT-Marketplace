#!/usr/bin/env node
// status line (แถบล่างของ Claude Code) ของ superuser
//   บรรทัด 1: model (effort) · โฟลเดอร์ · branch git · context % (token ที่ใช้/ขนาด)
//   บรรทัด 2: โควตา 5 ชม. / สัปดาห์ % (~token ที่ใช้/~ทั้งหมด + วันและเวลารีเซ็ต) · แยกบรรทัดเพราะรวมกันแล้วยาวเกินจอ ท้ายบรรทัดถูกตัด (ผู้ใช้แจ้ง 2026-12-05)
//   บรรทัด 3: งานเบื้องหลังที่ยังไม่ส่งผลกลับ (ชื่องาน · เวลาที่ผ่านไป) — มีเมื่อมีงานค้างเท่านั้น
// และทำ 2 อย่างเบื้องหลัง:
//   - จดโควตาลง ~/.claude/superuser/quota/<บัญชี>.json ให้ด่านโควตาของ hook และ plan.mjs (แทน quota.mjs record)
//   - จด snapshot ลง <ทีม>/log/<วันที่>/statusline.jsonl ไม่เกินนาทีละ 1 บรรทัดต่อแชต ให้ทำ dashboard ได้ (ปิดได้ด้วยโมดูล log)
// ช่องข้อมูลตาม code.claude.com/docs/en/statusline (ตรวจ 2026-11-28) · Claude Code ไม่ส่งข้อมูลงานเบื้องหลังมา จึงอ่าน runs.jsonl ที่ hook จด
// ตั้งใน settings.json: "statusLine": { "type": "command", "command": "node <ตัวเรียก>", "refreshInterval": 60 } · ดู docs/plugins/superuser/statusline.md
// ไม่มีวันล้ม: error ทุกจุดถูกจับ แถบล่างยังแสดงเท่าที่ได้
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { moduleOn, readJson } from "./lib/util.mjs";
import { windowTokens } from "./lib/window-tokens.mjs";
import { fromStatusLine, QUOTA_DIR } from "../skills/handoff/parts/parallel-split-and-merge/scripts/quota.mjs";

export const LOG_FILE = "statusline.jsonl";
export const LOG_EVERY_MS = 60000;           // จด log ไม่ถี่กว่านี้ต่อแชต
export const RUNNING_WINDOW_H = 6;           // ค่าเดียวกับ hook: งานที่เริ่มเกิน 6 ชม. แล้วไม่ส่งกลับ ถือว่าหลุด ไม่นับ
const TEAM_DIRS = [join(".claude", "superuser"), ".superuser"];

const pad = (n) => String(n).padStart(2, "0");
export const localDay = (t) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const hhmm = (sec) => { const d = new Date(sec * 1000); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
// เวลารีเซ็ตคนละวันกับตอนนี้ใส่ชื่อวันนำหน้า (ผู้ใช้ขอ 2026-12-05) · วันเดียวกันแสดงแค่เวลา ให้แถบล่างไม่ยาวเกิน
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const resetLabel = (sec, now) => (localDay(sec * 1000) === localDay(now) ? hhmm(sec) : `${WEEKDAYS[new Date(sec * 1000).getDay()]}. ${hhmm(sec)}`);
export const fmtMin = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`; };
// สีตามระดับ: < 70 ปกติ · 70–89 เหลือง · ≥ 90 แดง
const tint = (pct, s) => (pct >= 90 ? `\x1b[31m${s}\x1b[0m` : pct >= 70 ? `\x1b[33m${s}\x1b[0m` : s);
const num = (x) => (x == null || Number.isNaN(Number(x)) ? null : Number(x));
// 68400 → "68k" · 1000000 → "1M"
export const fmtK = (n) => (n >= 1e6 ? `${Math.round(n / 1e5) / 10}M` : `${Math.round(n / 1000)}k`);
// token ที่แชตใช้อยู่ = % × ขนาดหน้าต่าง (ค่าเดียวกับที่ % มาจาก) · ไม่มีขนาด = null
export function contextTokens(input) {
  const pct = num(input.context_window?.used_percentage), size = num(input.context_window?.context_window_size);
  return pct != null && size ? { used: Math.round((pct / 100) * size), size } : { used: null, size: null };
}

// โฟลเดอร์ทีมของโปรเจกต์ (.claude/superuser) · ไม่มี → โฟลเดอร์กลาง ~/.claude/superuser (ที่เดียวกับ hook)
export function teamDirFor(project, home = homedir()) {
  if (project && resolve(project) !== resolve(home)) {
    const rel = TEAM_DIRS.find((r) => existsSync(join(project, r)));
    if (rel) return join(project, rel);
  }
  return join(home, ".claude", "superuser");
}

// งานเบื้องหลังของแชตนี้ที่ยังไม่ส่งผลกลับ · runs = บรรทัดจาก runs.jsonl
// event run (ลูกทีม async) · shell (คำสั่ง shell เบื้องหลัง · role "shell") · result (จบแล้ว)
export function runningWorkers(runs, session, now) {
  const done = new Set(runs.filter((r) => r.event === "result").flatMap((r) => [r.tool_use_id, r.spawned_id]).filter(Boolean));
  const seen = new Set();
  return runs.map((r) => (r.event === "shell" ? { ...r, role: "shell" } : r))
    .filter((r) => (r.event === "run" || r.event === "shell") && r.async && (!session || r.session === session)
    && now - Date.parse(r.ts) <= RUNNING_WINDOW_H * 3600000
    && !done.has(r.tool_use_id) && !done.has(r.spawned_id)
    && (!r.tool_use_id || (!seen.has(r.tool_use_id) && seen.add(r.tool_use_id))))
    .map((r) => ({ name: r.description || r.role || "task", role: r.role ?? null, model: r.resolved_model ?? r.model ?? null, minutes: Math.round((now - Date.parse(r.ts)) / 60000) }));
}

function readRuns(teamDir, now) {
  const out = [];
  for (const d of new Set([localDay(now - 86400000), localDay(now)])) {
    const f = join(teamDir, "log", d, "runs.jsonl");
    if (!existsSync(f)) continue;
    for (const l of readFileSync(f, "utf8").split("\n")) { try { if (l) out.push(JSON.parse(l)); } catch { /* บรรทัดเสีย ข้าม */ } }
  }
  return out;
}

// repo ที่เปิดอาจไม่น่าไว้ใจ: ปิด fsmonitor (ค่าใน .git/config สั่งรันโปรแกรมได้) และไม่จับ lock ของ index
const GIT_SAFE = ["-c", "core.fsmonitor=false", "-c", "core.untrackedCache=false"];
const GIT_OPTS = { encoding: "utf8", timeout: 1000, windowsHide: true, env: { ...process.env, GIT_OPTIONAL_LOCKS: "0" } };
function gitBranch(cwd) {
  if (!cwd) return null;
  const b = spawnSync("git", [...GIT_SAFE, "-C", cwd, "branch", "--show-current"], GIT_OPTS);
  const name = b.status === 0 ? b.stdout.trim() : "";
  if (!name) return null;
  const s = spawnSync("git", [...GIT_SAFE, "-C", cwd, "status", "--porcelain", "-uno"], GIT_OPTS);
  return { name, dirty: s.status === 0 && s.stdout.trim() !== "" };
}

// ข้อความ 1–2 บรรทัดของแถบล่าง
// tokens = { five_hour, seven_day } จาก lib/window-tokens.mjs · มีค่าแล้วแสดง ~ใช้แล้ว/~ทั้งหมด (ทั้งหมด = ใช้แล้ว ÷ % สด)
//   % ต่ำกว่า MIN_PCT_FOR_TOTAL ไม่หารเอง เพราะ % มาเป็นจำนวนเต็ม หารด้วย % เล็ก ๆ แล้วตัวเลขทั้งหมดแกว่งมาก
//   ยอดทั้งหมดที่แสดง = ค่าที่สูงกว่าระหว่างผลหารสดกับยอดสูงสุดที่จำไว้ (savedTotals · ดู rememberTotals) · ยังไม่เคยจำ แสดงแค่ ~ใช้แล้ว
export const MIN_PCT_FOR_TOTAL = 10;
const WINDOWS = [["5h", "five_hour"], ["week", "seven_day"]];

// ยอดทั้งหมดของแต่ละหน้าต่างที่คำนวณได้น่าเชื่อในรอบนี้ (% ถึงเกณฑ์) · ไว้จำลงไฟล์ให้รอบที่ % ยังต่ำ
export function reliableTotals(input, tokens) {
  const out = {};
  for (const [, key] of WINDOWS) {
    const used = num(input.rate_limits?.[key]?.used_percentage), spent = tokens?.[key];
    if (used != null && used >= MIN_PCT_FOR_TOTAL && spent > 0) out[key] = Math.round(spent / (used / 100));
  }
  return out;
}

export function render(input, { now = Date.now(), workers = [], branch = null, tokens = null, savedTotals = {} } = {}) {
  const parts = [], usage = [];
  const model = input.model?.display_name;
  if (model) parts.push(input.effort?.level ? `${model} (${input.effort.level})` : model);
  const dir = String(input.workspace?.current_dir ?? input.cwd ?? "").split(/[\\/]/).filter(Boolean).at(-1);
  // /<โฟลเดอร์> :<branch> · / บอกว่าเป็นรากของงาน · ไม่มี git แสดงแค่ /<โฟลเดอร์>
  const where = `${dir ? `/${dir}` : ""}${branch ? ` :${branch.name}${branch.dirty ? "*" : ""}` : ""}`;
  if (where) parts.push(where);
  const ctx = num(input.context_window?.used_percentage);
  if (ctx != null) {
    const { used, size } = contextTokens(input);
    parts.push(tint(ctx, `context ${Math.round(ctx)}%${used != null ? ` (${fmtK(used)}/${fmtK(size)})` : ""}`));
  }
  const fresh = reliableTotals(input, tokens);
  for (const [label, key] of WINDOWS) {
    const w = input.rate_limits?.[key];
    const used = num(w?.used_percentage);
    if (used == null) continue;
    const notes = [];
    const spent = tokens?.[key], total = Math.max(fresh[key] ?? 0, num(savedTotals?.[key]) ?? 0) || null;
    if (spent != null) notes.push(total ? `~${fmtK(spent)}/~${fmtK(total)}` : `~${fmtK(spent)}`);
    if (w.resets_at && w.resets_at * 1000 > now) notes.push(`reset ${resetLabel(w.resets_at, now)}`);
    usage.push(tint(used, `${label} ${Math.round(used)}%${notes.length ? ` (${notes.join(", ")})` : ""}`));
  }
  const lines = [parts.join(" · "), usage.join(" · ")];
  if (workers.length) {
    // $ นำหน้า = คำสั่ง shell · ไม่มี = ลูกทีม (subagent)
    const shown = workers.slice(0, 3).map((w) => `${w.role === "shell" ? "$ " : ""}${w.name} (${fmtMin(w.minutes * 60000)})`).join(" · ");
    lines.push(`background ${workers.length}: ${shown}${workers.length > 3 ? ` +${workers.length - 3}` : ""}`);
  }
  return lines.filter(Boolean).join("\n");
}

// 1 บรรทัดของ statusline.jsonl · ชื่อช่องคงที่ ให้ dashboard อ่านได้ · ค่าที่ Claude Code ไม่ส่งมาเป็น null
export function snapshot(input, { now = Date.now(), workers = [], branch = null } = {}) {
  const win = (w) => (w && num(w.used_percentage) != null ? { used: num(w.used_percentage), reset: w.resets_at ? new Date(w.resets_at * 1000).toISOString() : null } : null);
  return {
    ts: new Date(now).toISOString(),
    session: String(input.session_id ?? "").slice(0, 8) || null,
    // ชื่อโฟลเดอร์อย่างเดียว ไม่เก็บ path เต็มที่มีชื่อผู้ใช้ของเครื่อง
    project: String(input.workspace?.project_dir ?? input.workspace?.current_dir ?? input.cwd ?? "").split(/[\\/]/).filter(Boolean).at(-1) ?? null,
    branch: branch?.name ?? null,
    model: input.model?.id ?? null,
    effort: input.effort?.level ?? null,
    context_pct: num(input.context_window?.used_percentage),
    context_tokens: contextTokens(input).used,
    context_size: contextTokens(input).size,
    five_hour: win(input.rate_limits?.five_hour),
    week: win(input.rate_limits?.seven_day),
    cost_usd: num(input.cost?.total_cost_usd),            // ราคาตามรายการที่ Claude Code คิดเอง ไม่ใช่ยอดเรียกเก็บของแผนรายเดือน
    duration_min: input.cost?.total_duration_ms != null ? Math.round(input.cost.total_duration_ms / 60000) : null,
    lines_added: num(input.cost?.total_lines_added),
    lines_removed: num(input.cost?.total_lines_removed),
    workers,
  };
}

// จด log เมื่อห่างจากครั้งก่อนของแชตนี้ ≥ LOG_EVERY_MS · คืน true เมื่อจด
export function writeLog(teamDir, snap, now = Date.now()) {
  if (!moduleOn(teamDir, "log")) return false;
  const dir = join(teamDir, "log", localDay(now));
  const stateFile = join(dir, ".statusline-last.json");
  const state = readJson(stateFile, {});
  const key = snap.session ?? "none";
  if (state[key] && now - state[key] < LOG_EVERY_MS) return false;
  mkdirSync(dir, { recursive: true });
  appendFileSync(join(dir, LOG_FILE), JSON.stringify(snap) + "\n");
  writeFileSync(stateFile, JSON.stringify({ ...state, [key]: now }));
  return true;
}

// ยอด token ทั้งหมดของหน้าต่าง 5 ชม. / สัปดาห์ ที่จำไว้ต่อบัญชี (reliableTotals)
const TOTALS_FILE = join(homedir(), ".claude", "superuser", "window-totals.json");

// เขียนไฟล์ชั่วคราวแล้ว rename: หลายแชตเขียนพร้อมกัน ผู้อ่านจะไม่เจอ JSON ครึ่งไฟล์
function writeJsonAtomic(file, value) {
  mkdirSync(dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(value));
  renameSync(tmp, file);
}

// จำยอดทั้งหมดที่ "สูงสุด" ของบัญชีนี้ไว้ TOTALS_KEEP_MS · คืน { five_hour, seven_day } เป็นตัวเลข
// ใช้ค่าสูงสุด ไม่ใช่ค่าล่าสุด: token ที่นับได้มาจากแชตบนเครื่องนี้เท่านั้น งานที่ใช้โควตาเดียวกันแต่นับไม่ได้ (eval ที่รันใน
// โฟลเดอร์ชั่วคราว · เครื่องอื่น · claude.ai) ทำให้ % ขึ้นแต่ token ไม่ขึ้น ผลหารจึงต่ำกว่าจริงได้อย่างเดียว (เจอ 2026-12-05:
// eval ดัน 5 ชม. จาก 10% เป็น 40% ยอดทั้งหมดตกจาก ~14.6M เหลือ ~4.1M) · หมดอายุ 7 วัน ให้ตามทันเมื่อแผนเปลี่ยน
// ไฟล์ที่ไม่ใช่ object (null · array · เสีย) หรือรูปแบบเก่า (ตัวเลขล้วน) ถือว่ายังไม่เคยจำ · หลายแชตเขียนพร้อมกันอาจทับกันได้ ค่าที่หายจะจำใหม่รอบถัดไป
export const TOTALS_KEEP_MS = 7 * 86400000;
const isPlainObject = (x) => x != null && typeof x === "object" && !Array.isArray(x);
export function rememberTotals(file, account, fresh, now = Date.now()) {
  const raw = readJson(file, {}), all = isPlainObject(raw) ? raw : {};
  const mine = isPlainObject(all[account]) ? all[account] : {};
  const kept = Object.fromEntries(Object.entries(mine).filter(([, v]) => isPlainObject(v) && num(v.total) > 0 && num(v.at) <= now && now - num(v.at) < TOTALS_KEEP_MS));
  let changed = Object.keys(kept).length !== Object.keys(mine).length;
  for (const [key, total] of Object.entries(fresh)) {
    if (kept[key] && total <= kept[key].total) continue;
    kept[key] = { total, at: now };
    changed = true;
  }
  if (changed) writeJsonAtomic(file, { ...all, [account]: kept });
  return Object.fromEntries(Object.entries(kept).map(([key, v]) => [key, v.total]));
}

// ตัวเรียกใน ~/.claude/superuser/statusline.mjs อ่าน stdin เองแล้วส่ง text มา · รันไฟล์นี้ตรง ๆ จะอ่าน stdin ที่นี่
export async function main(text) {
  if (text == null) { text = ""; for await (const chunk of process.stdin) text += chunk; }
  let input = {};
  try { input = JSON.parse(text) ?? {}; } catch { /* ข้อมูลเสีย แสดงเท่าที่ได้ */ }
  const now = Date.now();
  const cwd = input.workspace?.current_dir ?? input.cwd ?? null;
  const teamDir = teamDirFor(input.workspace?.project_dir ?? cwd);
  let workers = [], branch = null, tokens = null;
  try { workers = runningWorkers(readRuns(teamDir, now), String(input.session_id ?? "").slice(0, 8), now); } catch { /* อ่าน log ไม่ได้ */ }
  try { branch = gitBranch(cwd); } catch { /* ไม่มี git */ }
  try { tokens = windowTokens(input, { now }); } catch { /* อ่าน transcript ไม่ได้ แสดงแค่ % */ }
  let q = null;
  try { q = fromStatusLine(input); } catch { /* ไม่มีข้อมูลโควตา */ }
  let savedTotals = {};
  try { savedTotals = rememberTotals(TOTALS_FILE, q?.account ?? "default", reliableTotals(input, tokens)); } catch { /* จำยอดทั้งหมดไม่ได้ แสดงแค่ ~ใช้แล้ว */ }
  try {
    if (q) writeJsonAtomic(join(QUOTA_DIR, `${q.account.replace(/[^\w.-]/g, "_")}.json`), q);
  } catch { /* จดโควตาไม่ได้ ไม่กระทบแถบล่าง */ }
  try { writeLog(teamDir, snapshot(input, { now, workers, branch }), now); } catch { /* จด log ไม่ได้ */ }
  let out = "";
  try { out = render(input, { now, workers, branch, tokens, savedTotals }); } catch { /* แสดงว่างดีกว่าล้ม */ }
  console.log(out);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("hooks/statusline.mjs")) main().catch(() => console.log(""));
