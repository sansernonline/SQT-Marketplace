#!/usr/bin/env node
// เขียนบล็อกกฎร่วม <!-- rules:begin --> ... <!-- rules:end --> ในทุกไฟล์ prompt/<plugin>/*-prompt.md ให้ตรงกับ RULES_BY_PLUGIN
//   node scripts/sync/sync-prompt-rules.mjs              → เขียนทับบล็อกในทุกไฟล์ที่มี marker แล้ว
//   node scripts/sync/sync-prompt-rules.mjs --bootstrap  → ครอบ marker รอบย่อหน้า กฎการทำงาน + วนจนเสร็จ ให้ไฟล์ที่ยังไม่มี marker แล้วซิงก์ทันที
//   node scripts/sync/sync-prompt-rules.mjs --check      → ตรวจอย่างเดียว · ไม่ตรงหรือขาด marker ออกด้วยรหัส 1
// ต้นฉบับคือ RULES_BY_PLUGIN ในไฟล์นี้ที่เดียว · กฎเฉพาะไฟล์ (เช่น ขอบเขต) วางไว้นอกบล็อก (ใต้ rules:end)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const PROMPT_DIR = "prompt";

const LOOP_RULE = "**วนจนเสร็จ (agent loop):** ทุกฉบับวน ทำ → ตรวจ → แก้ → ตรวจซ้ำ จนผ่านทุกข้อที่ฉบับนั้นต้องมี · ตรวจด้วยหลักฐานจริง (เปิดไฟล์ · รันคำสั่ง · เทียบแหล่ง) ไม่ใช่คำบอกของตัวที่ทำ · รอบตรวจใช้ `reviewer` ตัวใหม่ทุกรอบ · ไม่ผ่าน → แก้ที่ต้นเหตุแล้วตรวจซ้ำทั้งข้อเดิมและจุดที่แก้ · เหลือแค่ข้อระดับต่ำ → ปิดได้แล้วลงรายงาน · ครบเพดานรอบ (งานกลาง 3 · งานใหญ่หรืองานเสี่ยง 5) ยังไม่ผ่าน → ติดป้าย `ติด` ทำส่วนอื่นให้จบ แล้วรายงานข้อที่เหลือ · รายละเอียดอยู่ใน skill `superuser` กฎข้อ 3";

const branchRules = (plugin, principle) =>
  `**กฎการทำงาน (agent ต้องทำตาม):** เปิด skill \`superuser\` ของ plugin \`${plugin}\` ก่อนเริ่ม แล้วทำตาม playbook ที่ฉบับนั้นระบุทุกขั้น · กฎร่วม (อ่าน \`.claude/superuser/CONTEXT.md\` ก่อนเริ่ม · ไม่ถามผู้ใช้ ตัดสินใจเองด้วยการค้นผ่าน Source-Tier Gate และโหวต 3 agent ที่มี Devil's Advocate ตาม \`references/voting.md\` · บันทึกการตัดสินใจ \`D<n>\` · รายการ "รออนุมัติ" · รอบเรียนรู้ · สรุปงานตอนจบ) อยู่ในแกนของ plugin \`superuser\` ที่ skill นั้นใช้ร่วม ไม่เขียนซ้ำที่นี่ · อ่าน skill \`${principle}\` ก่อนลงมือว่างานแบบนี้ที่ดีเป็นอย่างไร แล้วตรวจผลเทียบหลักนั้นตอนจบ · จุดที่ต้องเลือก → ใช้ค่าตั้งต้นของเจ้าของใน \`~/.claude/superuser-style.md\` ก่อน ไม่มี → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/ตัวบทกฎหมาย/ผลวัดจริงก่อน ห้ามโหวตจากคำเดา) แล้วโหวต 3 agent ที่มี Devil's Advocate เลือกทางที่เสียน้อยสุดถ้าผิด แล้วจดไว้ใต้หัวข้อ **ตัดสินใจเอง** · ช่อง "ผู้ใช้กรอก" ที่ยังว่างซึ่งเป็นข้อเท็จจริงที่มีแต่ผู้ใช้รู้ (ตัวเลข ชื่อ วันที่ ยอดเงิน) → ไม่เดา ใส่ \`(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)\` แล้วทำต่อ · งานที่ผู้ใช้ต้องทำเอง (ล็อกอิน บัตร คีย์ ลงชื่อ) และของที่ย้อนไม่ได้ (ส่ง จ่าย ยื่น โพสต์ ลบ) → รวมไว้ใต้หัวข้อ **ต้องให้คุณทำ** ตอนจบ ไม่หยุดถามกลางทาง · skill ที่อ้างข้าม plugin (ชื่อ plugin อยู่ในวงเล็บ) ไม่ได้ติดตั้ง → ข้ามแล้วบอกในรายงาน · เปิดผ่านคำสั่ง skill ไม่ได้ → อ่าน \`skills/<ชื่อ>/SKILL.md\` ในโฟลเดอร์ plugin แทน · ไม่มี agent ที่อ้าง → ใช้ agent ทั่วไปพร้อมเปิด \`agents/<ชื่อ>.md\` · หาไม่เจอทั้ง 2 ทาง → ข้ามชิ้นนั้น ทำส่วนอื่นให้จบ แล้วรายงานว่าติด\n\n${LOOP_RULE}`;

export const RULES_BY_PLUGIN = {
  "software-development": `**กฎการทำงาน (agent ต้องทำตาม):** เปิด skill \`superuser\` ก่อนเริ่ม แล้วทำตาม playbook ที่ฉบับนั้นระบุ (ไม่ระบุ → \`project-docs\`) · กฎร่วม (ไม่ถามผู้ใช้ · ทำจบรอบเดียว · ตัดสินใจเอง · รายงานสถานะ) อยู่ใน skill \`superuser\` และ playbook ที่เดียว · อ่าน skill \`dev-principles\` ก่อนลงมือว่างานแบบนี้ที่ดีเป็นอย่างไร แล้วตรวจผลเทียบหลักนั้นตอนจบ · ข้อที่ต้องตัดสิน: ใช้ค่าตั้งต้นของเจ้าของใน \`~/.claude/superuser-style.md\` ก่อน ไม่มี → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/เอกสารต้นทาง/ผลวัดจริงก่อน ห้ามโหวตจากคำเดา) แล้วโหวต 3 agent ที่มี Devil's Advocate ตาม skill \`superuser\` หัวข้อ 6 (\`references/voting.md\`) เลือกทางที่เสียน้อยสุดถ้าผิด · งานทดสอบต้องฟรีและรันเองได้ในเครื่อง (Docker · Ollama · local mock · Playwright) ไม่ขอคีย์เสียเงินหรือคนมาทดสอบกลางทาง · ช่อง "ผู้ใช้กรอก" ที่ยังว่างซึ่งเป็นข้อเท็จจริงที่มีแต่ผู้ใช้รู้ (ตัวเลข ชื่อ วันที่ งบ) → ไม่เดา ใส่ \`(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)\` แล้วทำต่อ · งานที่ผู้ใช้ต้องทำเอง (ล็อกอิน คีย์ ลงชื่อ) และของที่ย้อนไม่ได้ → รวมไว้ใต้หัวข้อ **ต้องให้คุณทำ** ตอนจบ ไม่หยุดถามกลางทาง · ตัดสินใจเอง (พร้อมผลโหวต) และสถานะลง \`docs/BUILD-PLAN.md\` (ยังไม่มี → สร้าง) · ไฟล์ทำงานของ SuperUser (\`CONTEXT.md\` · \`IMPROVEMENTS.md\` · log) อยู่ใต้ \`.claude/superuser/\` ตาม \`project-docs\` ข้อ 1 ไม่วางที่รากโปรเจกต์ · ใช้ skill และ agent ของ plugin \`software-development\` เท่านั้น (ไม่ใช้ตัวชื่อซ้ำของ plugin อื่น) · เปิด skill ไม่ได้ → อ่าน \`skills/<ชื่อ>/SKILL.md\` ของ plugin · ไม่มี agent → ใช้ agent ทั่วไปพร้อมเปิด \`agents/<ชื่อ>.md\` · หาไม่เจอทั้ง 2 ทาง → ข้ามชิ้นนั้น ทำส่วนอื่นให้จบ แล้วรายงานว่าติด · ไม่มี \`reviewer\` หรือ \`brainstormer\` (plugin เวอร์ชันเก่า) → \`general-purpose\` ตัวใหม่ทำหน้าที่เดียวกัน (ตรวจอย่างเดียว ไม่แก้ · เสนอ 2–3 ทาง) · ไม่มี \`learning-reviewer\` → ข้ามรอบเรียนรู้แล้วจดไว้\n\n${LOOP_RULE}`,
  "e-commerce": branchRules("e-commerce", "shop-principles"),
  "graphic-design": branchRules("graphic-design", "design-principles"),
  "personal-life": branchRules("personal-life", "life-principles"),
  "trading-finance": branchRules("trading-finance", "money-principles"),
  "superuser": `**กฎการทำงาน (agent ต้องทำตาม):** ฉบับ 1–3 · 6 · 8 · 9 · 11 · 12 เปิด skill \`superuser\` ของ plugin \`superuser\` · ฉบับ 4–5 เปิด skill \`superuser\` ของ plugin ที่ผู้ใช้กรอก · ฉบับ 10 เปิด skill \`superuser\` ของ plugin \`software-development\` · แล้วทำตาม playbook ที่ฉบับนั้นระบุทุกขั้น · กฎร่วม (อ่าน \`.claude/superuser/CONTEXT.md\` ก่อนเริ่ม · ไม่ถามผู้ใช้ ตัดสินใจเองด้วยการค้นผ่าน Source-Tier Gate และโหวต 3 agent ที่มี Devil's Advocate ตาม \`references/voting.md\` · บันทึกการตัดสินใจ \`D<n>\` · รายการ "รออนุมัติ" · ทดสอบฟรีในเครื่องด้วย Docker/Ollama/local mock · รอบเรียนรู้ · สรุปงานตอนจบ) อยู่ในแกนของ plugin \`superuser\` ที่ skill นั้นใช้ร่วม ไม่เขียนซ้ำที่นี่ · อ่าน skill \`work-principles\` (และ skill หลักของ plugin ที่ใช้ เช่น \`dev-principles\`) ก่อนลงมือว่างานแบบนี้ที่ดีเป็นอย่างไร แล้วตรวจผลเทียบหลักนั้นตอนจบ · จุดที่ต้องเลือก → ใช้ค่าตั้งต้นของเจ้าของใน \`~/.claude/superuser-style.md\` ก่อน ไม่มี → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/ตัวบทกฎหมาย/ผลวัดจริงก่อน ห้ามโหวตจากคำเดา) แล้วโหวต 3 agent ที่มี Devil's Advocate เลือกทางที่เสียน้อยสุดถ้าผิด แล้วจดไว้ใต้หัวข้อ **ตัดสินใจเอง** · ช่อง "ผู้ใช้กรอก" ที่ยังว่างซึ่งเป็นข้อเท็จจริงที่มีแต่ผู้ใช้รู้ (ตัวเลข ชื่อ วันที่ ยอดเงิน) → ไม่เดา ใส่ \`(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)\` แล้วทำต่อ · งานที่ผู้ใช้ต้องทำเอง (ล็อกอิน บัตร คีย์ ลงชื่อ) และของที่ย้อนไม่ได้ (ส่ง จ่าย ยื่น โพสต์ ลบ) → รวมไว้ใต้หัวข้อ **ต้องให้คุณทำ** ตอนจบ ไม่หยุดถามกลางทาง · เปิดผ่านคำสั่ง skill ไม่ได้ → อ่าน \`skills/<ชื่อ>/SKILL.md\` ในโฟลเดอร์ plugin แทน · หาไม่เจอ → ข้ามชิ้นนั้น ทำส่วนอื่นให้จบ แล้วรายงานว่าติด\n\n${LOOP_RULE}`,
};

export const RULES = RULES_BY_PLUGIN["software-development"];

const BLOCK = /<!-- rules:begin -->\n[\s\S]*?\n<!-- rules:end -->/;
const LEGACY_PARAGRAPHS = /\*\*กฎการทำงาน \(agent ต้องทำตาม\):\*\*[^\n]+\n\n\*\*วนจนเสร็จ \(agent loop\):\*\*[^\n]+/;

// คืนรายการปัญหา และข้อความใหม่ของแต่ละไฟล์ (ใช้ร่วมกับ validate-marketplace.mjs)
export function plan(root, { bootstrap = false } = {}) {
  const targets = [];
  const problems = [];
  const writes = [];
  for (const [plugin, rules] of Object.entries(RULES_BY_PLUGIN)) {
    const relDir = `${PROMPT_DIR}/${plugin}`;
    const dir = join(root, relDir);
    if (!existsSync(dir)) continue;
    const want = `<!-- rules:begin -->\n${rules}\n<!-- rules:end -->`;
    for (const f of readdirSync(dir).filter((x) => x.endsWith("-prompt.md")).sort()) {
      const relFile = `${relDir}/${f}`;
      targets.push(relFile);
      const full = join(dir, f);
      const original = readFileSync(full, "utf8");
      const text = original.replace(/\r\n/g, "\n");
      if (!BLOCK.test(text)) {
        if (bootstrap && LEGACY_PARAGRAPHS.test(text)) {
          const next = text.replace(LEGACY_PARAGRAPHS, () => want);
          problems.push(`${relFile} เพิ่มบล็อก rules:begin/end และซิงก์กฎร่วม`);
          writes.push([full, original.includes("\r\n") ? next.replace(/\n/g, "\r\n") : next]);
        } else {
          problems.push(`${relFile} ไม่มีบล็อก rules:begin/end — ใส่ marker ครั้งแรกด้วยมือ (หรือรัน --bootstrap)`);
        }
        continue;
      }
      const next = text.replace(BLOCK, () => want);
      if (next === text) continue;
      problems.push(`${relFile} บล็อกกฎร่วมไม่ตรงกับ RULES_BY_PLUGIN`);
      writes.push([full, original.includes("\r\n") ? next.replace(/\n/g, "\r\n") : next]);
    }
  }
  return { targets, problems, writes };
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("/sync-prompt-rules.mjs")) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const check = process.argv.includes("--check");
  const bootstrap = !check && process.argv.includes("--bootstrap");
  const { targets, problems, writes } = plan(root, { bootstrap });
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
