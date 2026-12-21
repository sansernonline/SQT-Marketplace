#!/usr/bin/env node
// เขียนบล็อกกฎร่วม <!-- rules:begin --> ... <!-- rules:end --> ในทุกไฟล์ prompt/software-development/*.md ให้ตรงกับ RULES
//   node scripts/sync/sync-prompt-rules.mjs          → เขียนทับบล็อกในทุกไฟล์
//   node scripts/sync/sync-prompt-rules.mjs --check  → ตรวจอย่างเดียว · ไม่ตรงออกด้วยรหัส 1
// ต้นฉบับคือ RULES ในไฟล์นี้ที่เดียว · กฎเฉพาะไฟล์วางไว้นอกบล็อก (ใต้ rules:end)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const PROMPT_DIR = "prompt/software-development";
export const RULES = "**กฎการทำงาน (agent ต้องทำตาม):** เปิด skill `superuser` ก่อนเริ่ม แล้วทำตาม playbook ที่ฉบับนั้นระบุ (ไม่ระบุ → `project-docs`) · กฎร่วม (ไม่ถามผู้ใช้ · ทำจบรอบเดียว · ตัดสินใจเอง · รายงานสถานะ) อยู่ใน skill `superuser` และ playbook ที่เดียว · อ่าน skill `dev-principles` ก่อนลงมือว่างานแบบนี้ที่ดีเป็นอย่างไร แล้วตรวจผลเทียบหลักนั้นตอนจบ · ข้อที่ต้องตัดสิน: ใช้ค่าตั้งต้นของเจ้าของใน `~/.claude/superuser-style.md` ก่อน ไม่มี → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/เอกสารต้นทาง/ผลวัดจริงก่อน ห้ามโหวตจากคำเดา) แล้วโหวต 3 agent ที่มี Devil's Advocate ตาม skill `superuser` หัวข้อ 6 (`references/voting.md`) เลือกทางที่เสียน้อยสุดถ้าผิด · งานทดสอบต้องฟรีและรันเองได้ในเครื่อง (Docker · Ollama · local mock · Playwright) ไม่ขอคีย์เสียเงินหรือคนมาทดสอบกลางทาง · ช่อง \"ผู้ใช้กรอก\" ที่ยังว่างซึ่งเป็นข้อเท็จจริงที่มีแต่ผู้ใช้รู้ (ตัวเลข ชื่อ วันที่ งบ) → ไม่เดา ใส่ `(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)` แล้วทำต่อ · งานที่ผู้ใช้ต้องทำเอง (ล็อกอิน คีย์ ลงชื่อ) และของที่ย้อนไม่ได้ → รวมไว้ใต้หัวข้อ **ต้องให้คุณทำ** ตอนจบ ไม่หยุดถามกลางทาง · ตัดสินใจเอง (พร้อมผลโหวต) และสถานะลง `docs/BUILD-PLAN.md` (ยังไม่มี → สร้าง) · ไฟล์ทำงานของ SuperUser (`CONTEXT.md` · `IMPROVEMENTS.md` · log) อยู่ใต้ `.claude/superuser/` ตาม `project-docs` ข้อ 1 ไม่วางที่รากโปรเจกต์ · ใช้ skill และ agent ของ plugin `software-development` เท่านั้น (ไม่ใช้ตัวชื่อซ้ำของ plugin อื่น) · เปิด skill ไม่ได้ → อ่าน `skills/<ชื่อ>/SKILL.md` ของ plugin · ไม่มี agent → ใช้ agent ทั่วไปพร้อมเปิด `agents/<ชื่อ>.md` · หาไม่เจอทั้ง 2 ทาง → ข้ามชิ้นนั้น ทำส่วนอื่นให้จบ แล้วรายงานว่าติด · ไม่มี `reviewer` หรือ `brainstormer` (plugin เวอร์ชันเก่า) → `general-purpose` ตัวใหม่ทำหน้าที่เดียวกัน (ตรวจอย่างเดียว ไม่แก้ · เสนอ 2–3 ทาง) · ไม่มี `learning-reviewer` → ข้ามรอบเรียนรู้แล้วจดไว้\n\n**วนจนเสร็จ (agent loop):** ทุกฉบับวน ทำ → ตรวจ → แก้ → ตรวจซ้ำ จนผ่านทุกข้อที่ฉบับนั้นต้องมี · ตรวจด้วยหลักฐานจริง (เปิดไฟล์ · รันคำสั่ง · เทียบแหล่ง) ไม่ใช่คำบอกของตัวที่ทำ · รอบตรวจใช้ `reviewer` ตัวใหม่ทุกรอบ · ไม่ผ่าน → แก้ที่ต้นเหตุแล้วตรวจซ้ำทั้งข้อเดิมและจุดที่แก้ · เหลือแค่ข้อระดับต่ำ → ปิดได้แล้วลงรายงาน · ครบเพดานรอบ (งานกลาง 3 · งานใหญ่หรืองานเสี่ยง 5) ยังไม่ผ่าน → ติดป้าย `ติด` ทำส่วนอื่นให้จบ แล้วรายงานข้อที่เหลือ · รายละเอียดอยู่ใน skill `superuser` กฎข้อ 3";
const BLOCK = /<!-- rules:begin -->\n[\s\S]*?\n<!-- rules:end -->/;
const WANT = `<!-- rules:begin -->\n${RULES}\n<!-- rules:end -->`;

// คืนรายการปัญหา และข้อความใหม่ของแต่ละไฟล์ (ใช้ร่วมกับ validate-marketplace.mjs)
export function plan(root) {
  const dir = join(root, PROMPT_DIR);
  const targets = readdirSync(dir).filter((f) => f.endsWith("-prompt.md"));
  const problems = [];
  const writes = [];
  for (const f of targets) {
    const original = readFileSync(join(dir, f), "utf8");
    const text = original.replace(/\r\n/g, "\n");
    if (!BLOCK.test(text)) { problems.push(`${PROMPT_DIR}/${f} ไม่มีบล็อก rules:begin/end — ใส่ marker ครั้งแรกด้วยมือ`); continue; }
    const next = text.replace(BLOCK, () => WANT);
    if (next === text) continue;
    problems.push(`${PROMPT_DIR}/${f} บล็อกกฎร่วมไม่ตรงกับ RULES`);
    writes.push([join(dir, f), original.includes("\r\n") ? next.replace(/\n/g, "\r\n") : next]);
  }
  return { targets, problems, writes };
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("/sync-prompt-rules.mjs")) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const check = process.argv.includes("--check");
  const { targets, problems, writes } = plan(root);
  for (const line of problems) console.log(`  ${check ? "✗" : "→"} ${line}`);
  const missing = problems.filter((line) => line.includes("ไม่มีบล็อก"));
  if (check) {
    console.log(problems.length ? `\n${problems.length} จุดไม่ตรง · รัน node scripts/sync/sync-prompt-rules.mjs` : `บล็อกกฎร่วมตรงกันทั้ง ${targets.length} ไฟล์`);
    process.exit(problems.length ? 1 : 0);
  }
  for (const [file, text] of writes) writeFileSync(file, text);
  console.log(`\nเขียน ${writes.length} ไฟล์ · ${targets.length} ไฟล์${missing.length ? ` · ยังขาด marker ${missing.length} จุด` : ""}`);
  process.exit(missing.length ? 1 : 0);
}
