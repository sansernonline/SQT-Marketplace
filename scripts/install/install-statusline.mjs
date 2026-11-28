#!/usr/bin/env node
// ติดตั้งแถบล่าง (status line) ของ superuser ลงเครื่องนี้ — รันครั้งเดียวต่อเครื่อง (install-global-rules เรียกให้เอง)
//   node scripts/install/install-statusline.mjs           ติดตั้ง · มี status line ของคนอื่นอยู่แล้วจะไม่ทับ
//   node scripts/install/install-statusline.mjs --force   ทับ status line เดิม (สำรองไว้ก่อน)
// ทำ 2 อย่าง: (1) คัดลอกตัวเรียก templates/statusline.mjs ไป <config>/superuser/statusline.mjs
//            (2) ตั้ง statusLine ใน <config>/settings.json ให้เรียกไฟล์นั้น อัปเดตทุก 60 วินาที · สำรอง settings.json ก่อนแก้
// <config> = CLAUDE_CONFIG_DIR หรือ ~/.claude · รายละเอียดที่ docs/plugins/superuser/statusline.md
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const REFRESH_SECONDS = 60;
const TEMPLATE = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "plugins", "superuser", "skills", "superuser", "templates", "statusline.mjs");
const stamp = () => new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);

// ค่า statusLine ที่ควรเป็น · ใช้ / ทุกระบบ ให้ node บน Windows อ่านได้และไม่ต้อง escape \ ใน JSON
export function wantedStatusLine(launcher) {
  return { type: "command", command: `node "${launcher.replace(/\\/g, "/")}"`, refreshInterval: REFRESH_SECONDS };
}

// ตัดสินว่าจะแก้ settings ไหม · คืน { settings, action } · action: added | updated | same | skipped
export function mergeSettings(settings, launcher, force = false) {
  const want = wantedStatusLine(launcher);
  const cur = settings.statusLine;
  if (cur && JSON.stringify(cur) === JSON.stringify(want)) return { settings, action: "same" };
  // status line เดิมเป็นของ superuser (เรียก superuser/statusline.mjs) → อัปเดตได้ · ของคนอื่น → ไม่ทับ เว้นแต่ --force
  const ours = cur && /superuser[\\/]+statusline\.mjs/.test(String(cur.command ?? ""));
  if (cur && !ours && !force) return { settings, action: "skipped" };
  return { settings: { ...settings, statusLine: want }, action: cur ? "updated" : "added" };
}

export function install({ configDir = process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"), force = false, template = TEMPLATE, log = console.log } = {}) {
  if (!existsSync(template)) throw new Error(`ไม่พบตัวเรียก ${template}`);
  const dir = join(configDir, "superuser"), launcher = join(dir, "statusline.mjs");
  mkdirSync(dir, { recursive: true });
  if (existsSync(launcher) && readFileSync(launcher, "utf8") !== readFileSync(template, "utf8")) {
    const bak = `${launcher}.bak-${stamp()}`;
    copyFileSync(launcher, bak);
    log(`สำรองตัวเรียกเดิมไว้ที่ ${bak}`);
  }
  copyFileSync(template, launcher);
  log(`ติดตั้งตัวเรียกแล้ว -> ${launcher}`);

  const file = join(configDir, "settings.json");
  let settings = {};
  if (existsSync(file)) {
    // ตัด BOM ที่ editor บน Windows บางตัวใส่ · ต้องเป็น object เท่านั้น (null · array · string = ไม่แตะ)
    try { const raw = readFileSync(file, "utf8"); settings = JSON.parse(raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw); } catch { settings = null; }
    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
      log(`อ่าน ${file} ไม่ได้ (ไม่ใช่ JSON object) · ไม่แก้ · ใส่ statusLine เองตาม docs/plugins/superuser/statusline.md`);
      return { launcher, action: "invalid" };
    }
  }
  const { settings: next, action } = mergeSettings(settings, launcher, force);
  if (action === "skipped") { log(`มี status line อื่นอยู่แล้ว (${settings.statusLine.command}) · ไม่ทับ · ต้องการใช้ของ superuser ให้รันใหม่ด้วย --force`); return { launcher, action }; }
  if (action === "same") { log("settings.json ตั้งไว้ถูกแล้ว"); return { launcher, action }; }
  if (existsSync(file)) { const bak = `${file}.bak-${stamp()}`; copyFileSync(file, bak); log(`สำรอง settings.json ไว้ที่ ${bak}`); }
  // เขียนไฟล์ชั่วคราวแล้ว rename ทับ: เขียนไม่จบ settings.json เดิมไม่เสีย
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(next, null, 2) + "\n");
  renameSync(tmp, file);
  log(`ตั้ง statusLine ใน ${file} แล้ว (อัปเดตทุก ${REFRESH_SECONDS} วินาที) · เปิด Claude Code ใหม่เพื่อให้มีผล`);
  return { launcher, action };
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("install/install-statusline.mjs")) {
  try { install({ force: process.argv.includes("--force") }); }
  catch (e) { console.error(e.message); process.exit(1); }
}
