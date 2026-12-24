#!/usr/bin/env node
// ติดตั้ง skill ของทุก plugin ลง Hermes Agent: node scripts/install/install-hermes.mjs [plugin ...]
// ทุก plugin มี skill กลางชุดเดียวกันติดมาด้วย และ Hermes ปิด skill ที่ชื่อซ้ำกันใน external_dirs ทุกตัว
// จึงรวมเป็นโฟลเดอร์เดียว ชื่อละ 1 ตัว ใน <บ้านของ Hermes>/skills/sqt-marketplace · รันซ้ำเพื่ออัปเดต
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const MARKER = ".made-by-sqt-marketplace";
const BUNDLES = fileURLToPath(new URL("../../dist/hermes/", import.meta.url));

function hermesHome() {
  if (process.env.HERMES_HOME) return process.env.HERMES_HOME;
  const onWindows = join(process.env.LOCALAPPDATA || "", "hermes");
  return process.env.LOCALAPPDATA && existsSync(onWindows) ? onWindows : join(homedir(), ".hermes");
}

// superuser มาก่อน เพราะ skill ชื่อ superuser ของแต่ละ plugin ไม่เหมือนกัน และตัวกลางใช้ได้กับทุกงาน
export function pickSkills(bundles, plugins) {
  const picked = new Map();
  for (const plugin of [...plugins].sort((a, b) => (b === "superuser") - (a === "superuser"))) {
    const skills = join(bundles, plugin, "skills");
    if (!existsSync(skills)) throw new Error(`ไม่พบ ${skills}`);
    for (const name of readdirSync(skills)) if (!picked.has(name)) picked.set(name, join(skills, name));
  }
  return picked;
}

export function install(bundles, home, plugins) {
  if (!existsSync(home)) throw new Error(`ไม่พบ Hermes ที่ ${home} · ตั้ง HERMES_HOME ถ้าอยู่ที่อื่น`);
  const target = join(home, "skills", "sqt-marketplace"), fresh = `${target}.new`;
  if (existsSync(target) && !existsSync(join(target, MARKER))) throw new Error(`${target} ไม่ได้มาจากสคริปต์นี้ จึงไม่ทับ`);
  const skills = pickSkills(bundles, plugins);
  rmSync(fresh, { recursive: true, force: true });
  mkdirSync(fresh, { recursive: true });
  for (const [name, from] of skills) cpSync(from, join(fresh, name), { recursive: true });
  writeFileSync(join(fresh, MARKER), "");
  rmSync(target, { recursive: true, force: true });
  renameSync(fresh, target);
  return { target, count: skills.size };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    const { target, count } = install(BUNDLES, hermesHome(), process.argv.length > 2 ? process.argv.slice(2) : readdirSync(BUNDLES));
    console.log(`ติดตั้ง ${count} skill ที่ ${target} · พิมพ์ /reload-skills ใน Hermes`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
