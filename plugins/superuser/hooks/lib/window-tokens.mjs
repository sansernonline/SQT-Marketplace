// token ที่ใช้ในหน้าต่างโควตา 5 ชม. และสัปดาห์ ให้บรรทัดสถานะแสดง ~ใช้แล้ว/~ทั้งหมด (D74)
// นับ input + output + cache write จาก transcript ทุกไฟล์ใน <config>/projects · ไม่นับ cache read เพราะรวมแล้วพองราว 40 เท่า
//   และไม่ตรงกับขนาดถังที่วัดได้ (วัด 2026-12-04: สัปดาห์ ≈ 67M เมื่อไม่นับ · 2.6B เมื่อนับ)
// อ่านต่อจาก byte เดิมของแต่ละไฟล์ แล้วเก็บผลรวมเป็นช่องละ 5 นาที ย้อนหลัง 8 วัน ใน ~/.claude/superuser/window-tokens-<hash ของโฟลเดอร์ projects>.json
//   แยกไฟล์ต่อโฟลเดอร์ projects เพราะแต่ละบัญชี (CLAUDE_CONFIG_DIR) มีโควตาของตัวเอง
// ข้อจำกัด: eval ที่รันด้วย config ชั่วคราวไม่อยู่ใน projects จึงไม่ถูกนับ · น้ำหนักของแต่ละ model ไม่เท่ากัน → ตัวเลขเป็นค่าประมาณ แสดงด้วย ~
//   ไฟล์ที่ถูกตัดสั้นลงจะอ่านใหม่จาก 0 แล้วนับซ้ำ · ไฟล์ที่ถูกแทนด้วยไฟล์ใหม่ที่ยาวกว่าเดิมจะตรวจไม่เจอ · transcript เขียนต่อท้ายอย่างเดียว จึงแทบไม่เกิด
import { openSync, readSync, closeSync, readdirSync, statSync, writeFileSync, renameSync, mkdirSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { readJson } from "./util.mjs";

export const SLOT_MS = 5 * 60000;
export const KEEP_MS = 8 * 86400000;
export const MAX_READ_BYTES = 16 * 1024 * 1024;   // ต่อรอบ · ครั้งแรกมีไฟล์เยอะ ทยอยอ่านหลายรอบ บรรทัดสถานะจะได้ไม่ค้าง
export const SCAN_EVERY_MS = 30000;
export const stateFileFor = (projectsDir) =>
  join(homedir(), ".claude", "superuser", `window-tokens-${createHash("sha1").update(resolve(projectsDir).toLowerCase()).digest("hex").slice(0, 8)}.json`);
// ข้อความ assistant 1 ข้อความถูกเขียนหลายบรรทัดติดกัน ทุกบรรทัดมี usage เดียวกัน → นับครั้งเดียวต่อ message.id
// จำแค่ 5 id ต่อไฟล์ เพราะ state เก็บทุกไฟล์ 8 วัน (วัด 2026-12-05: จำ 50 id ไฟล์ state 584 KB)
const SEEN_KEEP = 5;
const WINDOWS = { five_hour: 5 * 3600000, seven_day: 7 * 86400000 };

export const usageTokens = (u) => (u.input_tokens ?? 0) + (u.output_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);

export function foldLines(slots, lines, seen) {
  for (const line of lines) {
    if (!line.includes('"usage"')) continue;
    let m; try { m = JSON.parse(line); } catch { continue; }
    const u = m.message?.usage, id = m.message?.id, t = Date.parse(m.timestamp ?? "");
    if (m.type !== "assistant" || !u || !id || Number.isNaN(t) || seen.includes(id)) continue;
    seen.push(id);
    if (seen.length > SEEN_KEEP) seen.shift();
    const slot = Math.floor(t / SLOT_MS) * SLOT_MS;
    slots[slot] = (slots[slot] ?? 0) + usageTokens(u);
  }
}

// อ่านไม่เกิน budget byte · คืนเฉพาะบรรทัดที่จบแล้ว · บรรทัดเดียวยาวเกิน budget → ข้ามไป (JSON ครึ่งบรรทัดจะ parse ไม่ผ่านเอง)
function readNew(file, size, from, budget) {
  const start = size < from ? 0 : from;
  const len = Math.min(size - start, budget);
  if (len <= 0) return { lines: [], offset: start, read: 0, isReset: start !== from, isCut: false };
  const buf = Buffer.alloc(len);
  const fd = openSync(file, "r");
  try { readSync(fd, buf, 0, len, start); } finally { closeSync(fd); }
  const end = buf.lastIndexOf(10) + 1;
  const isCut = len < size - start;
  const offset = end ? start + end : isCut ? start + len : start;
  return { lines: end ? buf.subarray(0, end - 1).toString("utf8").split("\n") : [], offset, read: len, isReset: start !== from, isCut };
}

function listTranscripts(dir, sinceMs, out = []) {
  let entries; try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) listTranscripts(p, sinceMs, out);
    else if (e.name.endsWith(".jsonl")) { try { const st = statSync(p); if (st.mtimeMs >= sinceMs) out.push([p, st.size]); } catch { /* ไฟล์หายระหว่างไล่ */ } }
  }
  return out;
}

// อัปเดต state ตามไฟล์ที่เพิ่มขึ้น · isComplete = อ่านครบทุกไฟล์แล้ว (รอบแรกที่ไฟล์เยอะจะยัง false)
export function scan(state, projectsDir, { now = Date.now(), budget = MAX_READ_BYTES } = {}) {
  const slots = state.slots ?? {}, files = {};
  let isComplete = true;
  for (const [file, size] of listTranscripts(projectsDir, now - KEEP_MS)) {
    const saved = state.files?.[file] ?? { offset: 0, seen: [] };
    files[file] = saved;
    if (size === saved.offset) continue;
    if (budget <= 0) { isComplete = false; continue; }
    const r = readNew(file, size, saved.offset, budget);
    if (r.isReset) saved.seen = [];
    foldLines(slots, r.lines, saved.seen);
    saved.offset = r.offset;
    budget -= r.read;
    if (r.isCut) isComplete = false;
  }
  for (const k of Object.keys(slots)) if (Number(k) < now - KEEP_MS) delete slots[k];
  return { files, slots, isComplete, scannedAt: now };
}

export function tokensSince(slots, fromMs) {
  const first = Math.floor(fromMs / SLOT_MS) * SLOT_MS;
  return Object.entries(slots).reduce((sum, [k, n]) => (Number(k) >= first ? sum + n : sum), 0);
}

// เขียนไฟล์ชั่วคราวแล้ว rename: หลายแชตเขียนพร้อมกัน ตัวที่เขียนทีหลังชนะทั้งก้อน ไม่มีการนับซ้ำ
// Windows rename ไม่ได้ระหว่างที่อีกแชตเปิดไฟล์อยู่ → ลบไฟล์ชั่วคราวทิ้ง รอบนี้ยังแสดงผลที่คำนวณแล้ว รอบหน้าบันทึกใหม่
function saveState(file, state) {
  const tmp = `${file}.${process.pid}.tmp`;
  try {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(tmp, JSON.stringify(state));
    renameSync(tmp, file);
  } catch {
    try { unlinkSync(tmp); } catch { /* ไม่มีไฟล์ชั่วคราว */ }
  }
}

// { five_hour, seven_day } เป็นจำนวน token ในหน้าต่างปัจจุบัน · ยังอ่านไม่ครบหรือไม่มีเวลารีเซ็ต = null
export function windowTokens(input, { now = Date.now(), stateFile = null } = {}) {
  const projectsDir = input.transcript_path ? dirname(dirname(input.transcript_path)) : join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"), "projects");
  const file = stateFile ?? stateFileFor(projectsDir);
  let state = readJson(file, {});
  if (!state.isComplete || now - (state.scannedAt ?? 0) >= SCAN_EVERY_MS) {
    state = scan(state, projectsDir, { now });
    saveState(file, state);
  }
  const out = {};
  for (const [key, spanMs] of Object.entries(WINDOWS)) {
    const resetsAt = input.rate_limits?.[key]?.resets_at;
    out[key] = state.isComplete && resetsAt ? tokensSince(state.slots, resetsAt * 1000 - spanMs) : null;
  }
  return out;
}
