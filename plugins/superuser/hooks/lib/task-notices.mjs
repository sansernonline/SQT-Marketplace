// งานเบื้องหลังจบแล้วหรือยัง: ดูจากบันทึกแชตจริง (transcript) ด้วย ไม่ใช่จาก runs.jsonl อย่างเดียว
// Claude Code เขียน <task-notification> ทุกครั้งที่งานเบื้องหลังจบ ล้ม หรือถูกหยุด (completed · failed · killed)
//   รวมกด x ใน /tasks ซึ่งขึ้นว่า "was stopped by the user" (ตรวจจาก transcript 2026-12-14)
// hook จด event result ได้เฉพาะข้อความแจ้งที่มาเป็นข้อความผู้ใช้ (UserPromptSubmit) · ข้อความที่มาระหว่างรอบ
//   (บรรทัด queue-operation · attachment) จึงหลุด แถบล่างเลยค้าง "background" ได้ถึง 6 ชม.
//   (พบ 2026-12-14: งาน 6 ชิ้นที่จบไปแล้วยังนับว่ารันอยู่ 190 นาที · ผู้ใช้กด x ใน /tasks แล้วยังเห็น background)
// อ่านต่อจาก byte เดิม แล้วจำ id ล่าสุดไว้ที่ ~/.claude/superuser/task-notices-<hash ของ transcript>.json
// ข้อจำกัด: ข้อความที่โมเดลยกข้อความแจ้งมาพิมพ์ซ้ำทั้งก้อนก็นับว่าจบ · เกิดได้น้อยมาก และผลเสียแค่แถบล่างซ่อนงานเร็วไป
import { openSync, readSync, closeSync, statSync, existsSync, writeFileSync, renameSync, readdirSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { readJson } from "./util.mjs";

export const KEEP_IDS = 400;
export const CACHE_KEEP_MS = 7 * 86400000;   // ไฟล์จำของแชตที่ไม่ได้แตะเกิน 7 วัน ลบตอนเริ่มจำแชตใหม่ ไฟล์จะได้ไม่สะสม
export const MAX_READ_BYTES = 16 * 1024 * 1024;   // ต่อครั้ง · transcript ยาวมากทยอยอ่านหลายรอบ แถบล่างจะได้ไม่ค้าง
const BLOCK = /<task-notification>([\s\S]*?)<\/task-notification>/g;
const ID = /<(?:tool-use-id|task-id)>\s*([^<\s\\]+)\s*<\/(?:tool-use-id|task-id)>/g;

export const cacheFileFor = (transcript, home = homedir()) =>
  join(home, ".claude", "superuser", `task-notices-${createHash("sha1").update(resolve(transcript).toLowerCase()).digest("hex").slice(0, 8)}.json`);

// id ของงานที่มีข้อความแจ้งจบ (tool-use-id และ task-id) ในข้อความก้อนหนึ่ง · บรรทัด JSON ของ transcript ใช้ได้ตรง ๆ
export function noticeIds(text) {
  const out = [];
  for (const block of String(text).matchAll(BLOCK)) for (const m of block[1].matchAll(ID)) out.push(m[1]);
  return out;
}

// อ่าน byte ใหม่ของ transcript เฉพาะบรรทัดที่จบแล้ว · ไฟล์สั้นลง = ถูกเขียนใหม่ → อ่านจาก 0
function readNew(file, from) {
  const size = statSync(file).size;
  const start = size < from ? 0 : from;
  const len = Math.min(size - start, MAX_READ_BYTES);
  if (len <= 0) return { text: "", offset: start, reset: start !== from };
  const buf = Buffer.alloc(len);
  const fd = openSync(file, "r");
  try { readSync(fd, buf, 0, len, start); } finally { closeSync(fd); }
  const end = buf.lastIndexOf(10) + 1;
  // บรรทัดเดียวยาวเกินเพดาน: ข้ามทั้งก้อน ไม่วนอ่านที่เดิมซ้ำ
  const take = end || (len === MAX_READ_BYTES ? len : 0);
  return { text: buf.subarray(0, take).toString("utf8"), offset: start + take, reset: start !== from };
}

function pruneOld(dir, now = Date.now()) {
  for (const name of readdirSync(dir)) {
    if (!/^task-notices-[0-9a-f]{8}\.json$/.test(name)) continue;
    try { if (now - statSync(join(dir, name)).mtimeMs > CACHE_KEEP_MS) unlinkSync(join(dir, name)); } catch { /* แชตอื่นลบไปก่อน */ }
  }
}

// Set ของ id ที่จบแล้วในแชตนี้ · ไม่มี transcript หรืออ่านไม่ได้ = Set ว่าง (แสดงตาม runs.jsonl เหมือนเดิม)
export function finishedIds(transcript, cacheFile = transcript ? cacheFileFor(transcript) : null) {
  if (!transcript || !existsSync(transcript)) return new Set();
  const saved = readJson(cacheFile, null);
  let offset = Number.isInteger(saved?.offset) ? saved.offset : 0;
  let ids = Array.isArray(saved?.ids) ? saved.ids : [];
  const got = readNew(transcript, offset);
  if (got.reset) ids = [];
  const fresh = got.text.includes("<task-notification>") ? noticeIds(got.text) : [];
  // จำเฉพาะเมื่อมีโฟลเดอร์อยู่แล้ว ไม่สร้างเอง: self-test สร้าง ~/.claude/superuser บนเครื่อง CI ที่ temp อยู่ใต้ home
  //   ด้วยชื่อย่อ (RUNNER~1) แล้วเทสต์ที่หาโฟลเดอร์ทีมจาก temp ขึ้นไปเจอโฟลเดอร์นี้ (CI Windows ล้ม 2026-12-14) · ไม่มีโฟลเดอร์ = อ่านใหม่ทุกครั้ง
  ids = [...new Set([...ids, ...fresh])].slice(-KEEP_IDS);
  if ((got.offset !== offset || got.reset || fresh.length) && existsSync(dirname(cacheFile))) {
    offset = got.offset;
    try {
      if (saved == null) pruneOld(dirname(cacheFile));
      const tmp = `${cacheFile}.${process.pid}.tmp`;
      writeFileSync(tmp, JSON.stringify({ offset, ids }));
      renameSync(tmp, cacheFile);
    } catch { /* จำไม่ได้ รอบหน้าอ่านใหม่จากที่เดิม */ }
  }
  return new Set(ids);
}
