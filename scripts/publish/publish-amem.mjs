#!/usr/bin/env node
/**
 * publish-amem.mjs — ส่งชุด skill ของ Hermes จาก dist/hermes ขึ้น AnyMemory (AMEM) ให้ทุกเครื่อง sync ลงไปใช้
 *
 *   node scripts/publish/publish-amem.mjs                     ส่งทุก plugin
 *   node scripts/publish/publish-amem.mjs --plugin=superuser  ส่งเฉพาะ plugin นี้ (ใส่ซ้ำได้)
 *   node scripts/publish/publish-amem.mjs --dry-run           ตรวจและสรุปขนาด ไม่ส่ง
 *   node scripts/publish/publish-amem.mjs --if-configured     ไม่ได้ตั้งค่า AMEM → ข้ามแบบไม่ล้ม (build-dist.cmd ใช้)
 *   node scripts/publish/publish-amem.mjs --self-test         พิสูจน์ว่าตัวตรวจและการส่งยังทำงาน
 *
 * ค่าตั้ง (ตัวแปรแวดล้อม): AMEM_URL เช่น https://memory.example.com · AMEM_PUBLISH_KEY key แบบ publish ที่สร้างในหน้าเว็บ AMEM
 *
 * 1 plugin = 1 agent ใน AMEM ชื่อ hermes-<plugin> เพราะ skill superuser ของแต่ละ plugin เนื้อไม่เหมือนกัน
 * PUT แทนชุดเดิมของ agent ทั้งชุด (API-SPEC ของ AnyMemory ข้อ 7) · เครื่อง client ดึงด้วย `amem-skill sync --agent hermes-<plugin>`
 * SKILL.md ที่ไม่มี version จะได้รุ่นของ plugin ใส่ในสำเนาที่ส่ง (ไม่แก้ dist/) เพราะ sync เลือกรุ่นจากค่านี้
 * ตรวจทุกเพดานของ server ก่อนส่ง จะได้ไม่ส่งไปครึ่งทางแล้วโดนปฏิเสธ · ไม่พิมพ์ key ออกมา
 */
import { readFileSync, readdirSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const AGENT_PREFIX = "hermes-";
// เพดานเดียวกับ amem-server (skills/bundle.rs · skills/api.rs)
const LIMITS = { fileBytes: 16 * 1024 * 1024, filesPerAgent: 3000, bodyBytes: 64 * 1024 * 1024 };
const NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;
const VERSION = /^\d+\.\d+\.\d+$/;
const NOT_IN_A_PATH = /[:*?"<>|\\\u0000-\u001f\u007f-\u009f]/;  // ช่วงเดียวกับ char::is_control ของ Rust
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);
const REQUEST_TIMEOUT_MS = 5 * 60 * 1000;

/** ไฟล์ทุกตัวใต้ folder · path คั่นด้วย / แบบที่ server รับ */
function readFolder(folder, prefix = "") {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = prefix + entry.name;
    const full = join(folder, entry.name);
    return entry.isDirectory() ? readFolder(full, path + "/") : [{ path, content: readFileSync(full) }];
  });
}

function isSafePath(path) {
  return path.split("/").every((part) => part !== "" && part !== "." && part !== ".." && !/[. ]$/.test(part) && !NOT_IN_A_PATH.test(part));
}

/** ใส่ `version: <รุ่น>` ก่อนบรรทัด --- ปิด frontmatter ถ้ายังไม่มี · คืน [เนื้อใหม่, รุ่นที่ใช้] */
export function withVersion(text, fallback) {
  // แยกที่ \n แล้วเทียบโดยไม่นับ \r ท้ายบรรทัดและ BOM: รับไฟล์ที่ขึ้นบรรทัดปนกัน และคงของเดิมไว้ทุกไบต์
  const lines = text.split("\n");
  const bare = (line) => line.replace(/\r$/, "").replace(/^﻿/, "");
  if (bare(lines[0]) !== "---") throw new Error("SKILL.md ไม่มี frontmatter");
  const close = lines.findIndex((line, n) => n > 0 && bare(line) === "---");
  if (close < 0) throw new Error("frontmatter ของ SKILL.md ไม่มี --- ปิด");
  const found = lines.slice(1, close).map(bare).find((line) => line.startsWith("version:"));
  if (found) {
    const own = found.slice("version:".length).trim();
    if (!VERSION.test(own)) throw new Error(`version "${own}" ไม่ใช่ตัวเลข 3 ชุด เช่น 1.2.3`);
    return [text, own];
  }
  lines.splice(close, 0, `version: ${fallback}${lines[0].endsWith("\r") ? "\r" : ""}`);
  return [lines.join("\n"), fallback];
}

/** ชุดของ 1 plugin พร้อมส่ง: ตรวจชื่อ path ขนาด และเติม version · ผิดข้อไหนโยน error บอกชื่อ skill */
export function buildSet(skillsDir, pluginVersion) {
  if (!VERSION.test(pluginVersion)) throw new Error(`รุ่นของ plugin "${pluginVersion}" ไม่ใช่ตัวเลข 3 ชุด`);
  const skills = readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const name = entry.name;
      if (!NAME.test(name)) throw new Error(`${name}: ชื่อต้องเป็น a-z 0-9 และ - ไม่เกิน 64 ตัว`);
      const files = readFolder(join(skillsDir, name));
      const skillMd = files.find((file) => file.path === "SKILL.md");
      if (!skillMd) throw new Error(`${name}: ไม่มี SKILL.md`);
      let version;
      try {
        const [text, used] = withVersion(skillMd.content.toString("utf8"), pluginVersion);
        skillMd.content = Buffer.from(text, "utf8");
        version = used;
      } catch (error) {
        throw new Error(`${name}: ${error.message}`);
      }
      for (const file of files) {
        if (!isSafePath(file.path)) throw new Error(`${name}: path "${file.path}" เขียนบน Windows ไม่ได้หรือออกนอกโฟลเดอร์`);
        if (file.content.length > LIMITS.fileBytes) throw new Error(`${name}/${file.path}: ใหญ่เกิน 16 MiB`);
      }
      const lower = new Set(files.map((file) => file.path.toLowerCase()));
      if (lower.size !== files.length) throw new Error(`${name}: มี path ที่ต่างกันแค่ตัวพิมพ์เล็กใหญ่`);
      return { name, version, files };
    });
  // PUT แทนชุดเดิมทั้งชุด ชุดว่างจึงลบ skill ทุกตัวของ agent บน AMEM
  if (skills.length === 0) throw new Error(`ไม่มีโฟลเดอร์ skill ใน ${skillsDir}`);
  const fileCount = skills.reduce((sum, skill) => sum + skill.files.length, 0);
  if (fileCount > LIMITS.filesPerAgent) throw new Error(`${fileCount} ไฟล์ เกินเพดาน ${LIMITS.filesPerAgent} ไฟล์ต่อ agent`);
  const body = JSON.stringify({
    skills: skills.map((skill) => ({
      name: skill.name,
      files: skill.files.map((file) => ({ path: file.path, content_base64: file.content.toString("base64") })),
    })),
  });
  const bodyBytes = Buffer.byteLength(body);
  if (bodyBytes > LIMITS.bodyBytes) throw new Error(`คำขอ ${(bodyBytes / 1048576).toFixed(1)} MiB เกินเพดาน 64 MiB`);
  return { skills, fileCount, body, bodyBytes };
}

/** https เท่านั้น ยกเว้นเครื่องตัวเอง แบบเดียวกับ amem-hook · ไม่ให้ key วิ่งบนสายเปล่า */
export function skillsUrl(base, agent) {
  const url = new URL(base);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname))) {
    throw new Error("AMEM_URL ต้องเป็น https:// (http ใช้ได้เฉพาะ localhost)");
  }
  return `${url.origin}${url.pathname.replace(/\/+$/, "")}/api/v1/skills/${agent}`;
}

/** PUT แล้วเทียบรุ่นที่ AMEM ตอบกับที่ส่ง · คืนรายการที่ไม่ตรง */
export async function publish(url, key, set) {
  const answer = await fetch(url, {
    method: "PUT",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: set.body,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const text = await answer.text();
  if (answer.status !== 200) {
    let reason = text.slice(0, 300);
    try { reason = JSON.parse(text).error?.message ?? reason; } catch { /* ข้อความไม่ใช่ JSON ใช้ตามที่ได้ */ }
    throw new Error(`AMEM ตอบ ${answer.status}: ${reason}`);
  }
  const stored = new Map(JSON.parse(text).skills.map((skill) => [skill.name, skill.version]));
  const mismatched = set.skills
    .filter((skill) => stored.get(skill.name) !== skill.version)
    .map((skill) => `${skill.name} ส่ง ${skill.version} แต่ AMEM เก็บ ${stored.get(skill.name) ?? "ไม่มี"}`);
  if (stored.size !== set.skills.length) mismatched.push(`ส่ง ${set.skills.length} ตัว แต่ AMEM เก็บ ${stored.size} ตัว`);
  return mismatched;
}

function pluginVersion(plugin) {
  const manifest = join(ROOT, "plugins", plugin, ".claude-plugin", "plugin.json");
  return JSON.parse(readFileSync(manifest, "utf8")).version;
}

async function main(args) {
  const dryRun = args.includes("--dry-run");
  const url = process.env.AMEM_URL;
  const key = process.env.AMEM_PUBLISH_KEY;
  if (!dryRun && Boolean(url) !== Boolean(key)) {
    console.error("ตั้งไว้ค่าเดียว ต้องตั้งทั้ง AMEM_URL และ AMEM_PUBLISH_KEY");
    return 1;
  }
  if (!dryRun && !url) {
    if (args.includes("--if-configured")) {
      console.log("  ไม่ได้ตั้ง AMEM_URL และ AMEM_PUBLISH_KEY ข้ามขั้นนี้");
      return 0;
    }
    console.error("ตั้ง AMEM_URL และ AMEM_PUBLISH_KEY ก่อน (key แบบ publish สร้างที่หน้าเว็บ AMEM)");
    return 1;
  }
  const hermesDist = join(ROOT, "dist", "hermes");
  const wanted = args.filter((arg) => arg.startsWith("--plugin=")).map((arg) => arg.slice("--plugin=".length));
  const plugins = wanted.length ? wanted : readdirSync(hermesDist, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  let failed = 0;
  for (const plugin of plugins) {
    const agent = AGENT_PREFIX + plugin;
    try {
      const skillsDir = join(hermesDist, plugin, "skills");
      if (!existsSync(skillsDir)) throw new Error(`ไม่มี ${skillsDir} รัน build-targets ก่อน`);
      const set = buildSet(skillsDir, pluginVersion(plugin));
      const summary = `${set.skills.length} skill · ${set.fileCount} ไฟล์ · ${(set.bodyBytes / 1048576).toFixed(1)} MiB`;
      if (dryRun) {
        console.log(`  ${agent}: ผ่านการตรวจ ${summary}`);
        continue;
      }
      const mismatched = await publish(skillsUrl(url, agent), key, set);
      if (mismatched.length) throw new Error(`รุ่นไม่ตรง: ${mismatched.join(" · ")}`);
      console.log(`  ${agent}: ส่งแล้ว ${summary} · รุ่นใน AMEM ตรงทุกตัว`);
    } catch (error) {
      failed += 1;
      console.error(`  ${agent}: ไม่ผ่าน · ${error.message}`);
    }
  }
  return failed ? 1 : 0;
}

async function selfTest() {
  const dir = mkdtempSync(join(tmpdir(), "publish-amem-"));
  const skill = (name, files) => {
    for (const [path, content] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, name, path)), { recursive: true });
      writeFileSync(join(dir, name, path), content);
    }
  };
  const checks = [];
  const check = (label, fn) => checks.push([label, fn()]);  // ตรวจทันที ก่อนไฟล์ทดสอบถูกลบ
  const throws = (fn, pattern) => { try { fn(); return false; } catch (error) { return pattern.test(error.message); } };

  check("เติมรุ่นของ plugin เมื่อไม่มี version และคงบรรทัดแบบ CRLF", () =>
    withVersion("---\r\nname: a\r\n---\r\nbody", "1.2.3")[0] === "---\r\nname: a\r\nversion: 1.2.3\r\n---\r\nbody");
  check("รับ BOM และบรรทัดปนกัน แล้วคงไว้ตามเดิม", () =>
    withVersion("﻿---\r\nname: a\n---\r\n", "1.0.0")[0] === "﻿---\r\nname: a\nversion: 1.0.0\r\n---\r\n");
  check("ไม่รับ path ที่มีอักขระควบคุม U+0080-009F", () => !isSafePath("a\u0085b"));
  check("ใช้ version ของ skill เองเมื่อมี", () => withVersion("---\nversion: 2.0.1\n---\n", "1.0.0")[1] === "2.0.1");
  check("ไม่รับ version ผิดรูป", () => throws(() => withVersion("---\nversion: v2\n---\n", "1.0.0"), /ตัวเลข 3 ชุด/));
  check("ไม่รับ SKILL.md ที่ไม่มี frontmatter", () => throws(() => withVersion("# hi", "1.0.0"), /frontmatter/));
  check("http ใช้ได้เฉพาะ localhost", () =>
    skillsUrl("http://localhost:8787/", "hermes-x") === "http://localhost:8787/api/v1/skills/hermes-x" &&
    throws(() => skillsUrl("http://memory.example.com", "hermes-x"), /https/));

  check("ไม่ส่งชุดว่าง เพราะจะลบทุก skill บน AMEM", () => throws(() => buildSet(dir, "1.0.0"), /ไม่มีโฟลเดอร์ skill/));
  skill("good", { "SKILL.md": "---\nname: good\n---\nhi", "refs/a.md": "a" });
  check("ชุดปกติผ่านและได้รุ่นของ plugin", () => {
    const set = buildSet(dir, "4.1.0");
    return set.skills[0].version === "4.1.0" && set.fileCount === 2 && JSON.parse(set.body).skills[0].files.length === 2;
  });
  check("ไม่รับรุ่นของ plugin ผิดรูป", () => throws(() => buildSet(dir, "4.1"), /ตัวเลข 3 ชุด/));
  skill("Bad_Name", { "SKILL.md": "---\n---\n" });
  check("ไม่รับชื่อ skill ผิดรูป", () => throws(() => buildSet(dir, "1.0.0"), /Bad_Name/));
  rmSync(join(dir, "Bad_Name"), { recursive: true });
  skill("dots", { "SKILL.md": "---\n---\n", "con.": "x" });
  check("ไม่รับ path ที่ Windows เขียนไม่ได้", () => throws(() => buildSet(dir, "1.0.0"), /dots: path/));
  rmSync(join(dir, "dots"), { recursive: true });
  skill("many", Object.fromEntries([["SKILL.md", "---\n---\n"], ...Array.from({ length: LIMITS.filesPerAgent }, (_, n) => [`f${n}`, ""])]));
  check("ไม่รับเกินเพดานจำนวนไฟล์", () => throws(() => buildSet(dir, "1.0.0"), /เกินเพดาน 3000/));
  rmSync(join(dir, "many"), { recursive: true });

  const seen = {};
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      Object.assign(seen, { method: req.method, url: req.url, auth: req.headers.authorization });
      const skills = JSON.parse(body).skills.map((s) => ({ name: s.name, version: seen.reply ?? "4.1.0", sha256: "x" }));
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ agent: "hermes-t", skills }));
    });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = `http://localhost:${server.address().port}`;
  const set = buildSet(dir, "4.1.0");
  const sent = await publish(skillsUrl(base, "hermes-t"), "sk-test", set);
  check("ส่ง PUT พร้อม key ไปที่ path ของ agent และรุ่นตรง", () =>
    sent.length === 0 && seen.method === "PUT" && seen.url === "/api/v1/skills/hermes-t" && seen.auth === "Bearer sk-test");
  seen.reply = "9.9.9";
  const off = await publish(skillsUrl(base, "hermes-t"), "sk-test", set);
  check("จับได้เมื่อรุ่นใน AMEM ไม่ตรงกับที่ส่ง", () => off.length === 1 && off[0].includes("9.9.9"));
  server.close();
  rmSync(dir, { recursive: true });

  let ok = 0;
  for (const [label, passed] of checks) {
    ok += passed ? 1 : 0;
    console.log(`  ${passed ? "ผ่าน" : "ไม่ผ่าน"}  ${label}`);
  }
  console.log(`\nself-test ${ok}/${checks.length} ผ่าน`);
  return ok === checks.length ? 0 : 1;
}

const args = process.argv.slice(2);
process.exitCode = await (args.includes("--self-test") ? selfTest() : main(args));
