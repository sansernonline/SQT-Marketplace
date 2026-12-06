#!/usr/bin/env node
// ปิดปุ่ม Esc ในช่องแชตไม่ให้หยุดงาน · ใช้ Ctrl+C หยุดงานแทน — รันเองครั้งเดียวต่อเครื่องเมื่อเจ้าของอยากได้
// (ไม่ผูกกับ install-global-rules เพราะเปลี่ยนการใช้ปุ่มของเจ้าของเครื่อง · D93 2026-12-05)
//   node scripts/install/install-keybindings.mjs
// ใส่ "escape": null ในบล็อก context "Chat" ของ <config>/keybindings.json · รวมกับปุ่มที่ตั้งไว้เดิม ไม่ทับ · สำรองไฟล์ก่อนแก้
// ปุ่มที่ผู้ใช้ตั้ง escape ไว้เองแล้ว (ค่าไม่ใช่ null) ไม่แตะ · Esc ในกล่องยืนยันและรายการเลือกยังปิดได้ เพราะอยู่ context อื่น
// <config> = CLAUDE_CONFIG_DIR หรือ ~/.claude · ที่มา https://code.claude.com/docs/en/keybindings (เปิดดู 2026-12-05)
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const SCHEMA = "https://www.schemastore.org/claude-code-keybindings.json";
const stamp = () => new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);

// คืน { config, action } · action: added | same | skipped
export function mergeKeybindings(config) {
  const next = { ...config, bindings: Array.isArray(config.bindings) ? config.bindings.map((b) => ({ ...b })) : [] };
  if (!next.$schema) next.$schema = SCHEMA;
  let chat = next.bindings.find((b) => b && b.context === "Chat");
  if (!chat) { chat = { context: "Chat", bindings: {} }; next.bindings.push(chat); }
  chat.bindings = { ...(chat.bindings ?? {}) };
  const key = Object.keys(chat.bindings).find((k) => ["escape", "esc"].includes(k.toLowerCase()));
  if (key && chat.bindings[key] === null) return { config, action: "same" };
  if (key) return { config, action: "skipped" };
  chat.bindings.escape = null;
  return { config: next, action: "added" };
}

export function install({ configDir = process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"), log = console.log } = {}) {
  mkdirSync(configDir, { recursive: true });
  const file = join(configDir, "keybindings.json");
  let config = {};
  if (existsSync(file)) {
    // ตัด BOM · ต้องเป็น object เท่านั้น (null · array · string = ไม่แตะ)
    try { const raw = readFileSync(file, "utf8"); config = JSON.parse(raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw); } catch { config = null; }
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      log(`อ่าน ${file} ไม่ได้ (ไม่ใช่ JSON object) · ไม่แก้ · ใส่ "escape": null ในบล็อก "Chat" เอง`);
      return { file, action: "invalid" };
    }
  }
  const { config: next, action } = mergeKeybindings(config);
  if (action === "same") { log("keybindings.json ปิด Esc ไว้แล้ว"); return { file, action }; }
  if (action === "skipped") { log(`ผู้ใช้ตั้งปุ่ม Esc ในบล็อก "Chat" ไว้เองแล้ว · ไม่แตะ`); return { file, action }; }
  if (existsSync(file)) { const bak = `${file}.bak-${stamp()}`; copyFileSync(file, bak); log(`สำรอง keybindings.json ไว้ที่ ${bak}`); }
  // เขียนไฟล์ชั่วคราวแล้ว rename ทับ: เขียนไม่จบ ไฟล์เดิมไม่เสีย
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(next, null, 2) + "\n");
  renameSync(tmp, file);
  log(`ปิด Esc หยุดงานใน ${file} แล้ว · ใช้ Ctrl+C หยุดงานแทน · มีผลทันที ไม่ต้องเปิดใหม่`);
  return { file, action };
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("install/install-keybindings.mjs")) {
  try { install(); }
  catch (e) { console.error(e.message); process.exit(1); }
}
