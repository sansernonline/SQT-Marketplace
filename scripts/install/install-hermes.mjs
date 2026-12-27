#!/usr/bin/env node
// ติดตั้ง skill ของทุก plugin ลง Hermes Agent: node scripts/install/install-hermes.mjs [plugin ...]
// ทุก plugin มี skill กลางชุดเดียวกันติดมาด้วย และ Hermes ปิด skill ที่ชื่อซ้ำกันใน external_dirs ทุกตัว
// จึงรวมเป็นโฟลเดอร์เดียว ชื่อละ 1 ตัว ใน <บ้านของ Hermes>/skills/sqt-marketplace · รันซ้ำเพื่ออัปเดต
// ของที่คุณเพิ่มหรือแก้ในโฟลเดอร์นั้นถูกย้ายไป <บ้านของ Hermes>/sqt-marketplace-backup/ ก่อนลงของใหม่
import { createHash } from "node:crypto";
import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, readlinkSync, realpathSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MARKER = ".made-by-sqt-marketplace";
const PLUGIN_LIST = ".plugins"; // คีย์ใน MARKER ที่จดว่าลง plugin ไหน รุ่นอะไร
const BUNDLES = fileURLToPath(new URL("../../dist/hermes/", import.meta.url));

// Hermes อ่าน %LOCALAPPDATA%\hermes บน Windows และ ~/.hermes บนระบบอื่น
export function hermesHome(env = process.env, platform = process.platform, homeDir = homedir()) {
  if (env.HERMES_HOME) return resolve(env.HERMES_HOME.replace(/^~(?=$|[\\/])/, homeDir));
  return platform === "win32" ? join(env.LOCALAPPDATA || join(homeDir, "AppData", "Local"), "hermes") : join(homeDir, ".hermes");
}

// dist/hermes ไม่มีเลขรุ่นในตัว จึงอ่านจากชุด antigravity ที่สร้างพร้อมกัน
export function bundleVersions(bundles, plugins) {
  const versionOf = (plugin) => {
    try { return JSON.parse(readFileSync(join(bundles, "..", "antigravity", plugin, "plugin.json"), "utf8")).version; } catch { return null; }
  };
  return Object.fromEntries(plugins.map((plugin) => [plugin, versionOf(plugin)]));
}

// คืน { ชื่อ plugin: รุ่น } ที่ลงไว้ · null = ยังไม่ได้ลงด้วยสคริปต์นี้ · {} = ลงด้วยสคริปต์รุ่นแรกซึ่งไม่ได้จดรายชื่อ
export function installedPlugins(home) {
  const marker = join(home, "skills", "sqt-marketplace", MARKER);
  if (!existsSync(marker)) return null;
  try { return JSON.parse(readFileSync(marker, "utf8"))[PLUGIN_LIST] ?? {}; } catch { return {}; }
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

function hashOf(path) {
  const hash = createHash("sha256");
  const add = (at, name) => {
    hash.update(`${name}\0`);
    const kind = lstatSync(at);
    if (kind.isSymbolicLink()) hash.update(readlinkSync(at)); // ลิงก์อาจเสีย จึงไม่ตามไป
    else if (kind.isDirectory()) for (const child of readdirSync(at).sort()) add(join(at, child), `${name}/${child}`);
    else hash.update(readFileSync(at));
  };
  add(path, "");
  return hash.digest("hex");
}

// ชื่อที่ไม่อยู่ในรายการตอนติดตั้ง หรือเนื้อหาไม่ตรงกับตอนติดตั้ง = ของที่คนหรือ Hermes เพิ่มหรือแก้
function changedSince(target) {
  let installed = {};
  try { installed = JSON.parse(readFileSync(join(target, MARKER), "utf8")); } catch { /* อ่านรายการไม่ได้ ถือว่าทุกตัวถูกแก้ จะได้ไม่หาย */ }
  return readdirSync(target).filter((name) => name !== MARKER && installed[name] !== hashOf(join(target, name)));
}

function moveHint(error) {
  if (["EBUSY", "EPERM", "EACCES"].includes(error.code)) return " · อาจมีโปรแกรมเปิดไฟล์อยู่ ปิด Hermes แล้วรันใหม่";
  if (error.code === "EXDEV") return " · โฟลเดอร์ skills ชี้ไปคนละไดรฟ์กับ Hermes สคริปต์นี้ย้ายข้ามไดรฟ์ไม่ได้ ให้ย้าย skills กลับมาไดรฟ์เดียวกันก่อน";
  return "";
}

export function install(bundles, home, plugins, move = renameSync) {
  if (!existsSync(home)) throw new Error(`ไม่พบ Hermes ที่ ${home} · ตั้ง HERMES_HOME ถ้าอยู่ที่อื่น`);
  const target = join(home, "skills", "sqt-marketplace");
  // พักไว้นอก skills/ เพื่อไม่ให้ Hermes เห็นชื่อซ้ำ
  const fresh = join(home, "sqt-marketplace.new");
  const stamp = join(home, "sqt-marketplace-backup", new Date().toISOString().replace(/[:.]/g, "-"));
  // ลง 2 รอบในมิลลิวินาทีเดียวกันได้ชื่อซ้ำ แล้วย้ายทับของสำรองชุดก่อนไม่ได้ (CI 2026-12-25)
  let backup = stamp;
  for (let n = 2; existsSync(backup); n++) backup = `${stamp}-${n}`;
  if (existsSync(target) && !existsSync(join(target, MARKER))) throw new Error(`${target} ไม่ได้มาจากสคริปต์นี้ จึงไม่ทับ`);

  const skills = pickSkills(bundles, plugins), hashes = {};
  rmSync(fresh, { recursive: true, force: true });
  mkdirSync(fresh, { recursive: true });
  for (const [name, from] of skills) { cpSync(from, join(fresh, name), { recursive: true }); hashes[name] = hashOf(from); }
  writeFileSync(join(fresh, MARKER), JSON.stringify({ ...hashes, [PLUGIN_LIST]: bundleVersions(bundles, plugins) }));

  // ของเดิมทั้งชุดย้ายไปที่สำรองก่อน แล้วค่อยตัดตัวที่ไม่ได้ถูกแก้ออก หยุดกลางทางตรงไหนก็ไม่มีไฟล์หาย
  const had = existsSync(target), kept = had ? changedSince(target) : [];
  if (had) {
    mkdirSync(join(home, "sqt-marketplace-backup"), { recursive: true });
    try { move(target, backup); }
    catch (error) { throw new Error(`ย้าย ${target} ไม่ได้ ของเดิมยังครบ (${error.message})${moveHint(error)}`); }
  }
  mkdirSync(join(home, "skills"), { recursive: true });
  try { move(fresh, target); }
  catch (error) {
    try { if (had) move(backup, target); }
    catch { throw new Error(`ลงของใหม่ไม่ได้ (${error.message}) และย้ายของเดิมกลับไม่ได้ · ของเดิมอยู่ครบที่ ${backup}`); }
    throw new Error(`ลงของใหม่ไม่ได้ ของเดิมยังครบ (${error.message})${moveHint(error)}`);
  }
  if (had) {
    const unchanged = kept.length ? readdirSync(backup).filter((name) => !kept.includes(name)).map((name) => join(backup, name)) : [backup];
    try { for (const path of unchanged) rmSync(path, { recursive: true, force: true }); }
    catch (error) { console.warn(`ลงของใหม่แล้ว แต่ลบของเก่าใน ${backup} ไม่หมด (${error.code})${kept.length ? ` · ในนั้นมีของที่คุณเพิ่มหรือแก้ ต้องเก็บไว้: ${kept.join(" · ")}` : " · ลบโฟลเดอร์นี้เองได้"}`); }
  }
  // สคริปต์รุ่นแรกพักของไว้ใน skills/ ถ้าหยุดกลางทางจะค้างอยู่ และ Hermes เห็นชื่อซ้ำ
  const stale = `${target}.new`;
  if (existsSync(join(stale, MARKER))) {
    try { rmSync(stale, { recursive: true, force: true }); }
    catch (error) { console.warn(`ลงของใหม่แล้ว แต่ลบ ${stale} ที่ค้างจากรุ่นแรกไม่หมด (${error.code}) · ลบโฟลเดอร์นี้เองได้`); }
  } else if (existsSync(stale)) console.warn(`ไม่ได้ลบ ${stale} เพราะไม่มีไฟล์ ${MARKER} ยืนยันว่ามาจากสคริปต์นี้ · ถ้าไม่ใช่ของคุณ ลบเองได้`);
  return { target, count: skills.size, kept, backup: kept.length ? backup : "" };
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  try {
    const { target, count, kept, backup } = install(BUNDLES, hermesHome(), process.argv.length > 2 ? process.argv.slice(2) : readdirSync(BUNDLES));
    if (kept.length) console.log(`สำรองของที่ถูกเพิ่มหรือแก้ ${kept.length} ตัวไว้ที่ ${backup}: ${kept.slice(0, 10).join(" · ")}`);
    console.log(`ติดตั้ง ${count} skill ที่ ${target} · พิมพ์ /reload-skills ใน Hermes`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
