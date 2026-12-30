#!/usr/bin/env node
// ซิงก์ปลั๊กอินรุ่น lite (addons/*-lite) กับตัวเต็ม · การ์ด SKILL.md เขียนมือ ส่วนสคริปต์คัดลอกจากตัวเต็มทุกครั้ง
//   node scripts/sync/sync-lite.mjs                     คัดลอกสคริปต์และตัวเรียก calc.mjs ลงทุก skill
//   node scripts/sync/sync-lite.mjs --check             ไม่เขียนไฟล์ · สำเนาไม่ตรงหรือการ์ดยาวเกิน = ล้ม · ต้นทางเปลี่ยนหลังตรวจการ์ด = เตือน
//   node scripts/sync/sync-lite.mjs --reviewed <skill>  อ่านต้นทางแล้ว การ์ดยังตรง จดว่าตรวจแล้ว (all = ทุกตัว)
// รายชื่อ skill ต้นทาง และสคริปต์ อยู่ใน lite.json ข้างไฟล์นี้
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const MAP = "scripts/sync/lite.json";
const LAUNCHER = "scripts/sync/lite-calc.mjs";
// โมเดล 7B เลือก skill พลาดเมื่อเกิน 10–20 ตัว (arXiv 2602.16653) จึงให้ปลั๊กอินละไม่เกิน 10 เพราะตั้งใจให้เปิดได้ 2 ปลั๊กอินพร้อมกัน · ความยาวเป็นค่าตั้งต้น ราว 700 token
const MAX_SKILLS = 10;
const MAX_CARD_CHARS = 2200;

const read = (root, path) => readFileSync(join(root, path), "utf8").replaceAll("\r\n", "\n");

export function sourceHash(root, folders) {
  const hash = createHash("sha256");
  for (const folder of folders) hash.update(read(root, `plugins/${folder}/${existsSync(join(root, "plugins", folder, "SKILL.md")) ? "SKILL.md" : "guide.md"}`));
  return hash.digest("hex").slice(0, 16);
}

// ไฟล์ที่ต้องอยู่ใน scripts/ ของ skill: [{ from, to }]
export function copiesOf(plugin, skill, { scripts }) {
  if (!scripts) return [];
  const target = `addons/${plugin}/skills/${skill}/scripts`;
  const copies = scripts.files.map((file) => ({ from: `plugins/${scripts.from}/${file}`, to: `${target}/${file}` }));
  return scripts.calc ? [...copies, { from: LAUNCHER, to: `${target}/calc.mjs` }] : copies;
}

export function problems(root, map) {
  const errors = [], warnings = [];
  for (const plugin of readdirSync(join(root, "addons"))) if (plugin.endsWith("-lite") && !map[plugin]) errors.push(`${plugin}: ไม่มีใน ${MAP}`);
  for (const [plugin, skills] of Object.entries(map)) {
    const folder = join(root, "addons", plugin, "skills"), names = Object.keys(skills);
    const present = existsSync(folder) ? readdirSync(folder) : [];
    if (names.length > MAX_SKILLS) errors.push(`${plugin}: ${names.length} skill เกิน ${MAX_SKILLS}`);
    for (const name of present) if (!skills[name]) errors.push(`${plugin}/${name}: ไม่มีใน ${MAP}`);
    for (const [name, skill] of Object.entries(skills)) {
      if (!present.includes(name)) { errors.push(`${plugin}/${name}: ไม่มีโฟลเดอร์`); continue; }
      const length = read(root, `addons/${plugin}/skills/${name}/SKILL.md`).length;
      if (length > MAX_CARD_CHARS) errors.push(`${plugin}/${name}: การ์ดยาว ${length} ตัวอักษร เกิน ${MAX_CARD_CHARS}`);
      for (const { from, to } of copiesOf(plugin, name, skill))
        if (!existsSync(join(root, to)) || read(root, from) !== read(root, to)) errors.push(`${to}: ไม่ตรงกับ ${from} · รัน node scripts/sync/sync-lite.mjs`);
      if (skill.reviewed !== sourceHash(root, skill.source)) warnings.push(`${plugin}/${name}: ${skill.source.join(" · ")} เปลี่ยนหลังตรวจการ์ด · อ่านแล้วแก้การ์ดถ้าจำเป็น จากนั้นรัน node scripts/sync/sync-lite.mjs --reviewed ${name}`);
    }
  }
  return { errors, warnings };
}

function writeCopies(root, map) {
  let count = 0;
  for (const [plugin, skills] of Object.entries(map)) for (const [name, skill] of Object.entries(skills)) for (const { from, to } of copiesOf(plugin, name, skill)) {
    mkdirSync(join(root, to, ".."), { recursive: true });
    writeFileSync(join(root, to), read(root, from));
    count++;
  }
  return count;
}

function main(args) {
  const map = JSON.parse(read(ROOT, MAP));
  if (args[0] === "--reviewed") {
    const wanted = args[1], hits = Object.values(map).flatMap((skills) => Object.entries(skills)).filter(([name]) => wanted === "all" || name === wanted);
    if (!hits.length) { console.error(`ไม่มี skill ชื่อ ${wanted ?? "(ไม่ได้ใส่)"} ใน ${MAP}`); return 1; }
    for (const [, skill] of hits) skill.reviewed = sourceHash(ROOT, skill.source);
    writeFileSync(join(ROOT, MAP), `${JSON.stringify(map, null, 2)}\n`);
    console.log(`จดว่าตรวจแล้ว ${hits.length} skill`);
    return 0;
  }
  if (args[0] !== "--check") console.log(`คัดลอก ${writeCopies(ROOT, map)} ไฟล์`);
  const { errors, warnings } = problems(ROOT, map);
  for (const line of warnings) console.warn(`เตือน ${line}`);
  for (const line of errors) console.error(`ผิด ${line}`);
  console.log(`lite: ${Object.keys(map).length} ปลั๊กอิน · ผิด ${errors.length} · เตือน ${warnings.length}`);
  return errors.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
