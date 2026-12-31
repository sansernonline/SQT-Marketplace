#!/usr/bin/env node
// status line (แถบล่างของ Claude Code) ของ superuser
//   บรรทัด 1: model (effort) · ชื่อโปรเจกต์ · โฟลเดอร์ที่ทำงานอยู่ · branch git
//   บรรทัด 2: context % (token ที่ใช้/ขนาด) · โควตา 5 ชม. / สัปดาห์ % (token ที่ใช้/ทั้งหมด + วันและเวลารีเซ็ต) · แยกบรรทัดเพราะรวมกันแล้วยาวเกินจอ ท้ายบรรทัดถูกตัด (ผู้ใช้แจ้ง 2026-12-05)
//   บรรทัด 3: งานเบื้องหลังที่ยังไม่ส่งผลกลับ (ชื่องาน · เวลาที่ผ่านไป) — มีเมื่อมีงานค้างเท่านั้น
// และทำ 2 อย่างเบื้องหลัง:
//   - จดโควตาลง ~/.claude/superuser/quota/<บัญชี>.json ให้ด่านโควตาของ hook และ plan.mjs (แทน quota.mjs record)
//   - จด snapshot ลง <ทีม>/log/<วันที่>/statusline.jsonl ไม่เกินนาทีละ 1 บรรทัดต่อแชต ให้ทำ dashboard ได้ (ปิดได้ด้วยโมดูล log)
// ช่องข้อมูลตาม code.claude.com/docs/en/statusline (ตรวจ 2026-11-28) · Claude Code ไม่ส่งข้อมูลงานเบื้องหลังมา จึงอ่าน runs.jsonl ที่ hook จด
//   แล้วเช็กกับ transcript ว่างานจบ ล้ม หรือถูกหยุด (กด x ใน /tasks) ไปแล้วหรือยัง (lib/task-notices.mjs)
// ตั้งใน settings.json: "statusLine": { "type": "command", "command": "node <ตัวเรียก>", "refreshInterval": 60 } · ดู docs/plugins/superuser/statusline.md
// ไม่มีวันล้ม: error ทุกจุดถูกจับ แถบล่างยังแสดงเท่าที่ได้
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { moduleOn, readJson, writeAtomic } from "./lib/util.mjs";
import { windowTokens } from "./lib/window-tokens.mjs";
import { finishedIds } from "./lib/task-notices.mjs";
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

// โฟลเดอร์ที่ hook อาจจด runs.jsonl ไว้: hook หาโฟลเดอร์ทีมจาก cwd ขึ้นไปทีละชั้น ส่วนแถบล่างได้ project_dir มา
//   เปิดแชตที่โฟลเดอร์แม่แล้วทำงานในโปรเจกต์ลูก = จดคนละที่ แถบล่างไม่เห็นงานเลย (พบ 2026-12-14) → อ่านทุกที่ที่เป็นไปได้
//   ข้าม home และโฟลเดอร์ที่มี .claude/projects เหมือน teamDirOf ของ hook · หาไม่เจอ = โฟลเดอร์กลาง
export function runDirsFor(paths, home = homedir()) {
  const out = new Set();
  for (const start of paths.filter(Boolean)) {
    let dir = resolve(start), found = null;
    for (let i = 0; i < 25 && !found; i++) {
      if (dir !== resolve(home) && !existsSync(join(dir, ".claude", "projects"))) {
        const rel = TEAM_DIRS.find((r) => existsSync(join(dir, r)));
        if (rel) found = join(dir, rel);
      }
      const parent = dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
    out.add(found ?? join(home, ".claude", "superuser"));
  }
  return [...out];
}

const folderName = (path) => String(path ?? "").split(/[\\/]/).filter(Boolean).at(-1) ?? null;

// ชื่อโปรเจกต์: บรรทัด "ชื่อโปรเจกต์" ใน CONTEXT.md ที่ใกล้โฟลเดอร์ที่ทำงานที่สุด · ไม่ได้ตั้งไว้ = ชื่อโฟลเดอร์ที่เปิด Claude Code
const NAME_LINE = /^- \*\*ชื่อโปรเจกต์:\*\*[ \t]*`?([^`<(·\x00-\x1f\x7f]+)/m;   // หยุดก่อนหมายเหตุในวงเล็บ · <…> คือช่องที่ยังไม่ได้กรอก
export function projectName(cwd, projectDir, home = homedir()) {
  const shared = join(home, ".claude", "superuser");
  for (const teamDir of runDirsFor([cwd, projectDir], home)) {
    const file = join(teamDir, "CONTEXT.md");
    if (teamDir === shared || !existsSync(file)) continue;
    const name = NAME_LINE.exec(readFileSync(file, "utf8"))?.[1].trim();
    if (name) return name;
  }
  return folderName(projectDir);
}

// งานเบื้องหลังของแชตนี้ที่ยังไม่ส่งผลกลับ · runs = บรรทัดจาก runs.jsonl
// event run (ลูกทีม async) · shell (คำสั่ง shell เบื้องหลัง · role "shell") · result (จบแล้ว)
// finished = id ที่บันทึกแชตมีข้อความแจ้งจบ ล้ม หรือถูกหยุดแล้ว (lib/task-notices.mjs) · spawned_id เก็บแค่ 8 ตัวแรกของ agent id
export function runningWorkers(runs, session, now, finished = new Set()) {
  const done = new Set(runs.filter((r) => r.event === "result").flatMap((r) => [r.tool_use_id, r.spawned_id, r.task_id]).filter(Boolean));
  for (const id of finished) done.add(id).add(String(id).slice(0, 8));
  const seen = new Set();
  return runs.map((r) => (r.event === "shell" ? { ...r, role: "shell" } : r))
    .filter((r) => (r.event === "run" || r.event === "shell") && r.async && (!session || r.session === session)
    && now - Date.parse(r.ts) <= RUNNING_WINDOW_H * 3600000
    && !done.has(r.tool_use_id) && !done.has(r.spawned_id) && !done.has(r.task_id)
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
// tokens = { five_hour, seven_day } จาก lib/window-tokens.mjs · มีค่าแล้วแสดง ใช้แล้ว/ทั้งหมด (ทั้งหมด = ใช้แล้ว ÷ %)
//   % มาเป็นจำนวนเต็ม ผลหารที่ 10% คลาดได้ ±5% ที่ 30% เหลือ ±2% · ต่ำกว่า MIN_PCT_FOR_TOTAL ไม่หารเลย
//   ยอดทั้งหมดที่แสดงมาจาก pickTotal: % ถึง SURE_PCT ใช้ผลหารสด · ยังไม่ถึง ใช้ค่าที่จำไว้จากหน้าต่างล่าสุดที่ถึง (rememberTotals)
export const MIN_PCT_FOR_TOTAL = 10;
export const SURE_PCT = 30;
const WINDOWS = [["5h", "five_hour"], ["week", "seven_day"]];

// ผลหารของรอบนี้ { five_hour: { total, pct, reset } } · reset = resets_at เป็นวินาที
export function liveTotals(input, tokens) {
  const out = {};
  for (const [, key] of WINDOWS) {
    const w = input.rate_limits?.[key], pct = num(w?.used_percentage), spent = tokens?.[key];
    if (pct != null && pct >= MIN_PCT_FOR_TOTAL && spent > 0) out[key] = { total: Math.round(spent / (pct / 100)), pct, reset: num(w.resets_at) };
  }
  return out;
}

// resets_at ของหน้าต่างเดียวกันขยับได้ไม่กี่นาที (เจอ 19:57:57 กับ 20:00:00 ของหน้าต่างเดียวกัน 2026-12-05)
const sameWindow = (a, b) => a != null && b != null && Math.abs(a - b) < 3600;

// ยอดทั้งหมดที่จะแสดง · saved = { total, pct, reset } จาก rememberTotals
export function pickTotal(live, saved) {
  // % ลดลงในหน้าต่างเดิม = โควตาถูกรีเซ็ตกลางหน้าต่างหรือเปลี่ยนแผน token ตั้งแต่ต้นหน้าต่างจึงไม่ตรงกับ % แล้ว
  // (2026-12-05 สัปดาห์ลดจาก 98% เป็น 12% ทั้งที่เวลารีเซ็ตเดิม ผลหารพุ่งเป็น ~610M)
  if (live && saved && sameWindow(live.reset, saved.reset) && live.pct < saved.pct) return saved.total;
  if (live && live.pct >= SURE_PCT) return live.total;
  return saved?.total ?? live?.total ?? null;
}

// แชตที่นั่งรอข้ามเวลารีเซ็ต Claude Code จะเลิกส่ง five_hour จนกว่าจะมีข้อความใหม่ ช่อง 5h จึงหาย
//   (เจอ 2026-12-09: หน้าต่างรีเซ็ต 09:20Z แชตนั้นได้ five_hour เป็น null ถึง 10:52Z ทั้งที่แชตอื่นใช้หน้าต่างใหม่ไปแล้ว 10%)
// ไม่มีค่าสด → ใช้ค่าในไฟล์โควตาของบัญชีที่แชตอื่นจดไว้ ถ้ายังไม่ถึงเวลารีเซ็ต · quota = record จาก quota.mjs (key five_hour · week)
const QUOTA_KEY = { five_hour: "five_hour", seven_day: "week" };
export function keepLiveWindows(q, prev, now = Date.now()) {
  if (!q || !isPlainObject(prev)) return q;
  const out = { ...q };
  for (const k of Object.values(QUOTA_KEY)) {
    const p = prev[k];
    if (!out[k] && isPlainObject(p) && num(p.used) != null && Date.parse(p.reset ?? "") > now) out[k] = p;
  }
  return out;
}
function windowOf(input, key, quota) {
  const w = input.rate_limits?.[key];
  if (num(w?.used_percentage) != null) return w;
  const q = quota?.[QUOTA_KEY[key]];
  return isPlainObject(q) && num(q.used) != null ? { used_percentage: q.used, resets_at: q.reset ? Date.parse(q.reset) / 1000 : null } : null;
}

export function render(input, { now = Date.now(), workers = [], branch = null, tokens = null, savedTotals = {}, quota = null, project = null } = {}) {
  const parts = [], usage = [];
  const model = input.model?.display_name;
  if (model) parts.push(input.effort?.level ? `${model} (${input.effort.level})` : model);
  const dir = folderName(input.workspace?.current_dir ?? input.cwd);
  // ชื่อโปรเจกต์นำหน้าโฟลเดอร์ (ผู้ใช้ขอ 2026-12-31) · ชื่อเดียวกับโฟลเดอร์ไม่แสดงซ้ำ
  if (project && project.toLowerCase() !== dir?.toLowerCase()) parts.push(project);
  // /<โฟลเดอร์> :<branch> · ไม่มี git แสดงแค่ /<โฟลเดอร์>
  const where = `${dir ? `/${dir}` : ""}${branch ? ` :${branch.name}${branch.dirty ? "*" : ""}` : ""}`;
  if (where) parts.push(where);
  const ctx = num(input.context_window?.used_percentage);
  if (ctx != null) {
    const { used, size } = contextTokens(input);
    usage.push(tint(ctx, `context ${Math.round(ctx)}%${used != null ? ` (${fmtK(used)}/${fmtK(size)})` : ""}`));
  }
  const fresh = liveTotals(input, tokens);
  for (const [label, key] of WINDOWS) {
    const w = windowOf(input, key, quota);
    const used = num(w?.used_percentage);
    if (used == null) {
      // บัญชีที่เคยมีหน้าต่าง 5 ชม. (จำยอดไว้) แต่ไม่มีใครใช้หน้าต่างใหม่ = หน้าต่างใหม่เริ่มเมื่อส่งข้อความถัดไป · บอกไว้แทนการหายเงียบ
      if (key === "five_hour" && input.rate_limits?.seven_day && isPlainObject(savedTotals?.five_hour)) usage.push(`${label} — (new window)`);
      continue;
    }
    const notes = [];
    const spent = tokens?.[key], total = pickTotal(fresh[key], isPlainObject(savedTotals?.[key]) ? savedTotals[key] : null);
    if (spent != null) notes.push(total ? `${fmtK(spent)}/${fmtK(total)}` : fmtK(spent));
    // 5h รีเซ็ตภายใน 5 ชม. เสมอ จึงบอกแค่เวลา แม้ข้ามเที่ยงคืน (ผู้ใช้ขอ 2026-12-09) · week ยังบอกวัน
    if (w.resets_at && w.resets_at * 1000 > now) notes.push(`reset ${key === "five_hour" ? hhmm(w.resets_at) : resetLabel(w.resets_at, now)}`);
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
    project: folderName(input.workspace?.project_dir ?? input.workspace?.current_dir ?? input.cwd),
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

// ยอด token ทั้งหมดของหน้าต่าง 5 ชม. / สัปดาห์ ที่จำไว้ต่อบัญชี (rememberTotals)
const TOTALS_FILE = join(homedir(), ".claude", "superuser", "window-totals.json");

const writeJsonAtomic = (file, value) => writeAtomic(file, JSON.stringify(value));

// จำผลหารที่ % สูงสุดของหน้าต่างล่าสุดที่ถึง SURE_PCT ต่อบัญชี · คืน { five_hour: { total, pct, reset, at } }
// เดิมจำค่าสูงสุดใน 7 วัน กันงานที่นับ token ไม่ได้ (eval ใน config ชั่วคราว · เครื่องอื่น · claude.ai) ดัน % ขึ้นแต่ token ไม่ขึ้น
//   วัดจาก snapshot 1–6 ธ.ค. 2026 แล้วค่าสูงสุดเป็นค่าโดด: 5 ชม. กลาง 10.1M แต่แสดง 20.9M ทั้งวัน · สัปดาห์ 29 พ.ย.–5 ธ.ค. นิ่งที่ 57–71M (กลาง 68M)
//   ค่าที่ % สูงกว่าแม่นกว่า และหน้าต่างใหม่ที่ถึง SURE_PCT ทับค่าของหน้าต่างเก่า ตามทันเมื่อแผนหรือลิมิตเปลี่ยน · หมดอายุ 14 วัน
// ไฟล์ที่ไม่ใช่ object (null · array · เสีย) หรือรูปแบบเก่า (ไม่มี pct) ถือว่ายังไม่เคยจำ · หลายแชตเขียนพร้อมกันอาจทับกันได้ ค่าที่หายจะจำใหม่รอบถัดไป
export const TOTALS_KEEP_MS = 14 * 86400000;
const isPlainObject = (x) => x != null && typeof x === "object" && !Array.isArray(x);
export function rememberTotals(file, account, live, now = Date.now()) {
  const raw = readJson(file, {}), all = isPlainObject(raw) ? raw : {};
  const mine = isPlainObject(all[account]) ? all[account] : {};
  const isValid = (v) => isPlainObject(v) && num(v.total) > 0 && num(v.pct) > 0 && num(v.at) <= now && now - num(v.at) < TOTALS_KEEP_MS;
  const kept = Object.fromEntries(Object.entries(mine).filter(([, v]) => isValid(v)));
  let changed = Object.keys(kept).length !== Object.keys(mine).length;
  for (const [key, v] of Object.entries(live)) {
    const k = kept[key];
    if (v.pct < SURE_PCT || (k && sameWindow(v.reset, k.reset) && v.pct < k.pct)) continue;
    if (k && k.total === v.total && k.pct === v.pct && k.reset === v.reset) continue;
    kept[key] = { ...v, at: now };
    changed = true;
  }
  if (changed) writeJsonAtomic(file, { ...all, [account]: kept });
  return kept;
}

// ตัวเรียกใน ~/.claude/superuser/statusline.mjs อ่าน stdin เองแล้วส่ง text มา · รันไฟล์นี้ตรง ๆ จะอ่าน stdin ที่นี่
export async function main(text) {
  if (text == null) { text = ""; for await (const chunk of process.stdin) text += chunk; }
  let input = {};
  try { input = JSON.parse(text) ?? {}; } catch { /* ข้อมูลเสีย แสดงเท่าที่ได้ */ }
  const now = Date.now();
  const cwd = input.workspace?.current_dir ?? input.cwd ?? null;
  const teamDir = teamDirFor(input.workspace?.project_dir ?? cwd);
  let workers = [], branch = null, tokens = null, project = null;
  try {
    const runs = runDirsFor([input.workspace?.project_dir, cwd]).flatMap((d) => readRuns(d, now));
    const session = String(input.session_id ?? "").slice(0, 8);
    workers = runningWorkers(runs, session, now);
    // มีงานค้างตาม runs.jsonl → เช็กกับบันทึกแชตจริงว่าจบหรือถูกหยุดไปแล้วหรือยัง (อ่านเฉพาะตอนมีงานค้าง)
    if (workers.length) workers = runningWorkers(runs, session, now, finishedIds(input.transcript_path));
  } catch { /* อ่าน log ไม่ได้ */ }
  try { project = projectName(cwd, input.workspace?.project_dir); } catch { /* อ่าน CONTEXT.md ไม่ได้ แสดงแค่โฟลเดอร์ */ }
  try { branch = gitBranch(cwd); } catch { /* ไม่มี git */ }
  try { tokens = windowTokens(input, { now }); } catch { /* อ่าน transcript ไม่ได้ แสดงแค่ % */ }
  let q = null;
  try { q = fromStatusLine(input); } catch { /* ไม่มีข้อมูลโควตา */ }
  let savedTotals = {};
  try { savedTotals = rememberTotals(TOTALS_FILE, q?.account ?? "default", liveTotals(input, tokens)); } catch { /* จำยอดทั้งหมดไม่ได้ แสดงแค่ใช้แล้ว */ }
  try {
    // แชตที่ไม่ได้ค่า 5h ไม่เขียนทับค่าที่แชตอื่นเพิ่งจด (ด่านโควตาของ hook อ่านไฟล์นี้)
    const file = q ? join(QUOTA_DIR, `${q.account.replace(/[^\w.-]/g, "_")}.json`) : null;
    if (q) { q = keepLiveWindows(q, readJson(file, null), now); writeJsonAtomic(file, q); }
  } catch { /* จดโควตาไม่ได้ ไม่กระทบแถบล่าง */ }
  try { writeLog(teamDir, snapshot(input, { now, workers, branch }), now); } catch { /* จด log ไม่ได้ */ }
  let out = "";
  try { out = render(input, { now, workers, branch, tokens, savedTotals, quota: q, project }); } catch { /* แสดงว่างดีกว่าล้ม */ }
  console.log(out);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("hooks/statusline.mjs")) main().catch(() => console.log(""));
