#!/usr/bin/env node
/**
 * build-targets.mjs — สร้างชุด skill/agent/command ของทุก plugin สำหรับ LLM ตัวอื่นจาก plugins/
 *
 *   node scripts/build/build-targets.mjs                 สร้างลง dist/
 *   node scripts/build/build-targets.mjs --out=<โฟลเดอร์>  สร้างลงที่อื่น (ใช้ทดสอบ)
 *   node scripts/build/build-targets.mjs --check         สร้างลงโฟลเดอร์ชั่วคราวแล้วเทียบกับ dist/ · ต่าง = ลืมสร้างใหม่หลังแก้ต้นฉบับ → exit 1 (รันก่อน commit)
 *   node scripts/build/build-targets.mjs --self-test     พิสูจน์ว่าตัวเทียบจับ dist เก่าได้
 *   node scripts/build/build-targets.mjs --claude-web=paired --out=<โฟลเดอร์>
 *                                                        zip ของ claude.ai แบบ "ติดตั้ง superuser คู่กัน": สาขาไม่มี skill · agent · hook กลาง (ดู docs/DISTRIBUTION.md)
 *                                                        ค่าเริ่มต้น (standalone) ใส่ของกลางลงทุก zip ให้ติดตั้ง plugin เดียวก็ใช้ได้ · dist/ ที่ commit ต้องเป็นค่าเริ่มต้น
 *
 * แหล่งความจริงคือ plugins/ (ตัวปกติ) และ plugins-lite/ (รุ่น lite) รูปแบบ Claude เท่านั้น · dist/ เป็นผลลัพธ์ ห้ามแก้มือ
 * สคริปต์ลบโฟลเดอร์ผลลัพธ์ทิ้งแล้วสร้างใหม่ทุกครั้ง
 *
 * ทุก plugin ได้ชุดของตัวเอง เพราะชื่อ skill ซ้ำกันข้าม plugin ได้ (เช่น superuser)
 * ของกลาง (human-writing · answer-shape · reviewer · hook …) อยู่ใน plugins/superuser ที่เดียว · Claude Code ได้มาทาง dependencies
 * ปลายทางอื่นไม่มี dependencies → สคริปต์ใส่ของกลางลงชุดของทุก plugin ที่ประกาศ dependencies: ["superuser"] ให้ใช้เดี่ยวได้
 *
 *   dist/claude-web/<plugin>.zip         claude.ai (Cowork / แชทเว็บ) อัปโหลดทีละไฟล์
 *   dist/codex/<plugin>/                 OpenAI Codex CLI → .agents/skills · .codex/agents/*.toml · AGENTS.md
 *   dist/gemini-cli/<plugin>/            Gemini CLI extension → gemini-extension.json · skills · agents · commands/*.toml
 *   dist/antigravity/<plugin>/           Google Antigravity plugin → plugin.json · skills (คำสั่ง = skill เรียกเอง) · agents · rules/AGENTS.md
 *   dist/kimi/<plugin>/                  Kimi Code CLI plugin → kimi.plugin.json · skills (คำสั่ง = skill เรียกเอง) · agents · KIMI.md
 *   dist/lite/<เครื่องมือ>/<plugin>-lite/  รุ่น lite แยกจากตัวปกติ · แบ่งตามเครื่องมือแบบเดียวกับ dist/
 *   dist/hermes/<plugin>/                Hermes Agent → skills (คำสั่ง และบทบาทเป็น skill role-<ชื่อ>) · HERMES.md
 *   dist/chat-web/<plugin>/<บทบาท>/     ChatGPT Custom GPT / Gemini บนเว็บ → instructions.md + knowledge/ (รวมไม่เกิน 10 ไฟล์)
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, cpSync, statSync, mkdtempSync } from "node:fs";
import { join, dirname, resolve, posix } from "node:path";
import { tmpdir } from "node:os";
import { crc32 } from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CHECK = process.argv.includes("--check");
const OUT_ARG = process.argv.find((a) => a.startsWith("--out="))?.slice(6);
// claude.ai (Chat · Cowork) ไม่ติดตั้ง dependencies ระหว่าง plugin ให้ (claude.com/docs/plugins/build: "dependencies between plugins" เป็นของ Claude Code อย่างเดียว · ตรวจ 2026-12-09)
// paired: ผู้ใช้อัปโหลด superuser.zip เองคู่กับสาขา → สาขาไม่ต้องมีสำเนาของกลาง skill กลางจึงไม่ซ้ำหลายชุด
const PAIRED = process.argv.includes("--claude-web=paired");
const DIST = CHECK ? mkdtempSync(join(tmpdir(), "dist-check-")) : OUT_ARG ? resolve(OUT_ARG) : join(ROOT, "dist");

// เทียบ 2 โฟลเดอร์ dist · ไฟล์ข้อความ (ไม่มีไบต์ 0) ไม่นับ CRLF/LF · คืนรายการ path ที่ต่าง ขาด หรือเกิน
// บทเรียน 2026-10-25: แก้ต้นฉบับหลังสร้าง dist แล้วไม่ได้สร้างใหม่ ผู้ตรวจจึงเจอ dist เก่า
export function distDiff(want, have) {
  const files = (dir, pre = "") => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name), `${pre}${e.name}/`) : [`${pre}${e.name}`]) : []);
  const norm = (b) => (b.includes(0) ? b : Buffer.from(b.toString("latin1").replace(/\r\n/g, "\n"), "latin1"));
  const a = new Set(files(want)), b = new Set(files(have));
  const out = [...a].filter((f) => !b.has(f)).map((f) => `ขาดใน dist: ${f}`);
  out.push(...[...b].filter((f) => !a.has(f)).map((f) => `เกินใน dist: ${f}`));
  for (const f of a) if (b.has(f) && !norm(readFileSync(join(want, f))).equals(norm(readFileSync(join(have, f))))) out.push(`ต่าง: ${f}`);
  return out.sort();
}

// ประโยคงานเล็กใน core-rules.md (ชื่อนำหน้าอาจถูกเปลี่ยนเป็นชื่อสาขาแล้วโดย local()) (ต้นฉบับ scripts/install/CLAUDE.global.md) · ถ้าข้อความต้นฉบับเปลี่ยนจน regex ไม่จับ ให้แก้ที่นี่ด้วย
// รับทั้ง LF และ CRLF: เครื่อง Windows ที่ checkout เป็น CRLF ต้องตัดได้เหมือนกัน (CI Windows ล้ม 2026-12-10)
const QUICK_RULE = / · \*\*small task [^\r\n]*?`[\w-]+:quick`[^\r\n]*\*\*(?=\r?\n)/;

if (process.argv.includes("--self-test")) {
  const t = mkdtempSync(join(tmpdir(), "dist-selftest-"));
  const put = (p, s) => { mkdirSync(dirname(join(t, p)), { recursive: true }); writeFileSync(join(t, p), s); };
  put("want/a.md", "x\ny\n"); put("want/z.bin", Buffer.from([0, 13, 10]));
  put("have/a.md", "x\r\ny\r\n"); put("have/z.bin", Buffer.from([0, 13, 10]));
  const same = distDiff(join(t, "want"), join(t, "have")).length === 0;
  put("want/a.md", "x\ny\nแถวใหม่\n"); put("have/old.md", "x");
  const d = distDiff(join(t, "want"), join(t, "have"));
  const stale = d.length === 2 && d.includes("ต่าง: a.md") && d.includes("เกินใน dist: old.md");
  rmSync(t, { recursive: true, force: true });
  const rule = (eol) => `open those · **small task (x): call \`superuser:quick\`, relay**${eol}next${eol}`;
  const quick = ["\n", "\r\n"].every((eol) => rule(eol).replace(QUICK_RULE, "") === `open those${eol}next${eol}`);
  console.log(`  ${same ? "ผ่าน" : "ล้ม"} เนื้อหาเท่ากันต่างแค่ CRLF ไม่นับว่าต่าง · ไบนารีเทียบทุกไบต์`);
  console.log(`  ${stale ? "ผ่าน" : "ล้ม"} แก้ต้นฉบับหลังสร้าง dist โดนจับ · ไฟล์ค้างใน dist โดนจับ`);
  console.log(`  ${quick ? "ผ่าน" : "ล้ม"} ตัดประโยคงานเล็กได้ทั้งไฟล์ LF และ CRLF`);
  console.log(`\nself-test ${Number(same) + Number(stale) + Number(quick)}/3 ผ่าน`);
  process.exit(same && stale && quick ? 0 : 1);
}

// ขีดจำกัดของหน้าเว็บ (ตรวจเมื่อ 2026-10-01)
const GPT_INSTRUCTIONS_MAX = 8000; // ตัวอักษร
// instructions.md + 9 = 10 ไฟล์ต่อโฟลเดอร์ เพราะ Gemini บนเว็บนับทุกไฟล์ในโฟลเดอร์ที่อัปโหลดรวมกับเพดาน 10 ไฟล์ต่อข้อความ
// (support.google.com/gemini/answer/14903178 อ่าน 2026-12-16) · Custom GPT รับ 20
const KNOWLEDGE_FILES_MAX = 9;

// ไฟล์ที่ไม่ใส่ในชุดสำหรับหน้าเว็บ (ใหญ่เกินและหน้าเว็บรันสคริปต์แตกไฟล์ไม่ได้)
const WEB_SKIP = [/\.zip$/i];

// ไฟล์ขยะจากการรันสคริปต์ในเครื่อง ไม่ส่งออกทุกชุด · .ruff_cache เคยหลุดเข้า zip จน CI ล้ม (PR #23 · 2026-10-26)
const JUNK = /(^|[\\/])(__pycache__|\.pytest_cache|\.ruff_cache|\.mypy_cache|\.venv|node_modules)([\\/]|$)|\.pyc$/;
const COPY = { recursive: true, filter: (src) => !JUNK.test(src) };

// ── อ่านของจริงจาก plugins/ ────────────────────────────────────────────

function listDir(path) {
  return existsSync(path) ? readdirSync(path).sort() : [];
}

function parse(file) {
  // ตัด \r ออก: เครื่องที่ checkout เป็น CRLF จะได้ dist เหมือนเครื่องอื่น (ไม่งั้น \r หลุดเข้า TOML ของ Codex)
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { fields: {}, body: text };
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([\w-]+):\s*(.*)$/);
    if (pair) fields[pair[1]] = pair[2].replace(/^["']|["']$/g, "");
  }
  return { fields, body: match[2].trim() + "\n" };
}

const load = (source, plugin) => {
  const dir = join(ROOT, source, plugin);
  const read = (sub, toItem) => listDir(join(dir, sub)).map((n) => toItem(n, join(dir, sub, n)));
  const meta = JSON.parse(readFileSync(join(dir, ".claude-plugin", "plugin.json"), "utf8"));
  // หลักคิดอยู่ principles/<ชื่อ>/ (plugin.json "skills" โหลดให้ Claude Code) · ปลายทางอื่นโหลดได้โฟลเดอร์เดียว จึงวางรวมกับ skill ตอนสร้าง (distPath)
  const all = [...read("skills", (name, path) => ({ name, path, from: `skills/${name}`, ...parse(join(path, "SKILL.md")) })),
    ...read("principles", (name, path) => ({ name, path, from: `principles/${name}`, ...parse(join(path, "SKILL.md")) }))];
  // skill ที่มี disable-model-invocation: true = คำสั่งที่ผู้ใช้พิมพ์เอง → แปลงเป็นคำสั่งของปลายทาง
  const isCommand = (s) => s.fields["disable-model-invocation"] === "true";
  // skill ที่มี context: fork (เช่น quick) ใช้ model · effort · context ซึ่งปลายทางอื่นปฏิเสธ และทำงานคู่กับ hook ของ Claude Code เท่านั้น → ไม่ส่งออก
  const forked = new Set(all.filter((s) => s.fields.context === "fork").map((s) => s.name));
  const skills = all.filter((s) => !isCommand(s) && !forked.has(s.name));
  return {
    plugin,
    dir,
    version: meta.version ?? "0.0.0",
    description: meta.description ?? "",
    skills,
    skillByName: new Map(skills.map((s) => [s.name, s])),
    agents: read("agents", (n, path) => ({ name: n.replace(/\.md$/, ""), ...parse(path) })),
    commands: all.filter(isCommand),
    forked,
    dependsOn: (name) => (meta.dependencies ?? []).some((d) => String(typeof d === "string" ? d : d.name).split("@")[0] === name),
    meta,
  };
};
const loaded = listDir(join(ROOT, "plugins")).map((plugin) => load("plugins", plugin));

// ของกลางที่ plugin อื่นใช้ร่วม · ชุดสำหรับปลายทางอื่นต้องใช้เดี่ยวได้ จึงใส่ให้ทุก plugin ที่ประกาศ dependencies
// รายการต้องตรงกับ SHARED_ONLY_IN_SUPERUSER ใน scripts/sync/sync-superuser.mjs
const SHARED_SKILLS = ["context-budget", "decision-desk", "design-gate", "fix-at-source", "ground-rules", "handoff", "human-writing", "learn-loop", "research-with-sources", "skill-authoring", "thai-law-basics", "workspace-rules"];
const SHARED_AGENTS = ["brainstormer", "reviewer", "learning-reviewer", "worker"];
const core = loaded.find((p) => p.plugin === "superuser");
// SKILL.md ของ superuser สาขามีเฉพาะส่วนสาขา (Claude Code เปิดแกนจาก plugin superuser เอง) · ปลายทางอื่นไม่มี dependencies จึงรวมแกน + สาขาเป็นไฟล์เดียว
const POINTER_LINE = /^> \*\*เปิด `superuser:superuser` ก่อน\*\*[^\n]*\n\n?/m;
function mergedSuperuser(p) {
  const own = p.skillByName.get("superuser"), base = core?.skillByName.get("superuser");
  if (!own || !base) return null;
  const branch = own.body.replace(POINTER_LINE, "").replace(/^# [^\n]*\n\n?/, "");
  const branchDoc = `# ส่วนของสาขา ${p.plugin}\n\n${branch}`;
  return { ...own, body: `${base.body.trimEnd()}\n\n---\n\n${branchDoc}`, coreBody: base.body, branchDoc };
}
const plugins = loaded.map((p) => {
  const fromCore = p.dependsOn("superuser") && core;
  if (!fromCore) return { ...p, dist: DIST, shared: [], merged: null };
  const merged = fromCore ? mergedSuperuser(p) : null;
  const skills = [
    ...p.skills.map((s) => (merged && s.name === "superuser" ? merged : s)),
    // หลักคิดของแกน (work-principles) ไปด้วย เพราะ playbook กลางและ skill-authoring ลิงก์ไปหา (เดิมลิงก์พังในชุดของสาขา)
    ...(fromCore ? core.skills.filter((s) => (SHARED_SKILLS.includes(s.name) || s.from.startsWith("principles/")) && !p.skillByName.has(s.name)) : []),
  ];
  const have = new Set(p.agents.map((a) => a.name));
  const agents = [...p.agents, ...(fromCore ? core.agents.filter((a) => SHARED_AGENTS.includes(a.name) && !have.has(a.name)) : [])];
  // ไฟล์ของกลางสำหรับ zip: skill · agent · hook วางที่ path เดียวกันใน plugin นี้ · reference ของแกนที่สาขาไม่มี (autonomy · modules · playbook กลาง) ใส่ให้ด้วย
  const ownRefs = new Set(filesUnder(join(p.dir, "skills", "superuser"), "skills/superuser/").map((f) => f.name));
  const ownPlaybooks = new Set(filesUnder(join(p.dir, "playbooks"), "playbooks/").map((f) => f.name));
  const shared = [
    ...(fromCore ? SHARED_SKILLS.flatMap((n) => filesUnder(join(core.dir, "skills", n), `skills/${n}/`)) : []),
    ...(fromCore ? core.skills.filter((s) => s.from.startsWith("principles/")).flatMap((s) => filesUnder(s.path, `${s.from}/`)) : []),
    ...(fromCore && merged ? filesUnder(join(core.dir, "skills", "superuser"), "skills/superuser/").filter((f) => !ownRefs.has(f.name) && !/SKILL\.md$/.test(f.name)) : []),
    ...(fromCore && merged ? filesUnder(join(core.dir, "playbooks"), "playbooks/").filter((f) => !ownPlaybooks.has(f.name)) : []),
    ...(fromCore ? SHARED_AGENTS.map((n) => ({ path: join(core.dir, "agents", `${n}.md`), name: `agents/${n}.md` })) : []),
    ...(fromCore ? filesUnder(join(core.dir, "hooks"), "hooks/") : []),
  ].filter((f) => existsSync(f.path));
  return { ...p, dist: DIST, skills, skillByName: new Map(skills.map((s) => [s.name, s])), agents, shared, merged };
});
// รุ่น lite ใช้เดี่ยวได้อยู่แล้ว จึงไม่เติมของกลาง · ไม่มี agent และคำสั่ง
const litePlugins = listDir(join(ROOT, "plugins-lite")).map((plugin) => ({ ...load("plugins-lite", plugin), lite: true, dist: join(DIST, "lite"), shared: [], merged: null }));

// ── ตัวช่วยเขียนไฟล์ ──────────────────────────────────────────────────

function write(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

// simple: สตริงแบบ JSON เป็นสตริง basic ที่ถูกต้องทั้งใน TOML และ YAML
const quote = (s) => JSON.stringify(s);

const frontmatter = (fields) =>
  "---\n" + Object.entries(fields).map(([k, v]) => `${k}: ${quote(v)}`).join("\n") + "\n---\n\n";

// กฎชุดเดียวกับ SOUL.md ใน docs/INSTALL.md ที่วัดกับโมเดลเล็กแล้ว · สั้นเพราะโมเดลเล็กโหลดไฟล์นี้ทุกครั้ง
const LITE_RULES = `1. Before you answer, look at the skill list. If one skill fits the question, open it first. Then follow its steps.
2. When the skill gives a command, copy it exactly, change only the values, and run it. Answer with the numbers the command printed. Never calculate yourself.
3. Answer in the language of the user. Thai question: answer in Thai only. Never write Chinese.
4. Give the answer only, not the steps of the skill. Code, text or a file the user asked for is the answer: show all of it.
`;

function contextFile(p, tool, agentsHow) {
  if (p.lite) return `# SQT ${p.plugin} — ${tool}\n\n${LITE_RULES}`;
  const roles = p.agents.map((a) => `- **${a.name}** — ${a.fields.description}`).join("\n") || "ไม่มี";
  return `# SQT ${p.plugin} — ${tool}

> สร้างอัตโนมัติจาก plugins/${p.plugin}/ โดย scripts/build/build-targets.mjs (v${p.version}) · ห้ามแก้ไฟล์นี้โดยตรง

${p.description}

ชุดนี้มี skill ${p.skills.length} ตัว · บทบาท ${p.agents.length} บทบาท · คำสั่งสำเร็จรูป ${p.commands.length} คำสั่ง

- **skill** → โหลดเองเมื่องานตรงกับคำอธิบาย ไม่ต้องสั่ง
- **บทบาท (agent)** → ${agentsHow}
- งานหลายขั้น → เริ่มที่ skill \`superuser\` · ทุกคำตอบและเอกสารเขียนตาม skill \`human-writing\`

## บทบาททั้งหมด

${roles}
`;
}

// ปลายทางอื่นโหลด skill จากโฟลเดอร์เดียว → principles/<ชื่อ>/ ไปอยู่ skills/<ชื่อ>/ · playbooks/ อยู่ข้าง skills/ เหมือนต้นฉบับ
// ลิงก์สัมพัทธ์ใน .md ที่ข้ามไป skill · หลักคิด · playbook จึงต้องคำนวณใหม่ตามที่วางจริง (ทั้ง 2 ฝั่งของลิงก์อาจย้าย)
const distPath = (v) => v.replace(/^principles\//, "skills/");
const IN_PLUGIN = /^(skills|principles|playbooks|agents|hooks)\//;
export function relinkDist(text, fromV) {
  const toV = distPath(fromV);
  const fix = (tok) => {
    const [, path, tail = ""] = tok.match(/^([^#?]*)([#?].*)?$/);
    if (!path || !path.includes("/") || /^(https?:|mailto:|\/|~)|[:*<>{}$|]/i.test(path)) return null;
    const target = posix.normalize(posix.join(posix.dirname(fromV), path));
    if (!IN_PLUGIN.test(target) || (distPath(target) === target && toV === fromV)) return null;
    let rel = posix.relative(posix.dirname(toV), distPath(target));
    if (path.endsWith("/") && !rel.endsWith("/")) rel += "/";
    return rel === path ? null : rel + tail;
  };
  return text
    .replace(/\]\(([^)\s]+)\)/g, (all, t) => { const r = fix(t); return r ? `](${r})` : all; })
    .replace(/`([^`\s]+)`/g, (all, t) => { const r = fix(t); return r ? "`" + r + "`" : all; });
}
// คัดลอกโฟลเดอร์แล้วแก้ลิงก์ใน .md · from = path ต้นฉบับเทียบรากของ plugin (เช่น principles/dev-principles)
function placeTree(src, out, from) {
  if (!existsSync(src)) return;
  cpSync(src, out, COPY);
  for (const f of filesUnder(out).filter((f) => f.name.endsWith(".md"))) {
    const text = readFileSync(f.path, "utf8"), next = relinkDist(text, `${from}/${f.name}`);
    if (next !== text) writeFileSync(f.path, next);
  }
}

// วาง skill ทุกตัวของ plugin ลงโฟลเดอร์ปลายทาง · superuser สาขา → SKILL.md แกน + สาขา และ reference กับ playbook ของแกนที่สาขาไม่มี
// maxBodyBytes: ปลายทางที่ตัดเนื้อ SKILL.md เกินขนาด (Antigravity) → ส่วนสาขาย้ายไป BRANCH.md ข้างกัน ลิงก์สัมพัทธ์จึงยังถูก
const BRANCH_FILE = "BRANCH.md";
function placeSkills(p, dir, { maxBodyBytes = Infinity } = {}) {
  const root = dirname(dir);
  for (const s of p.skills) placeTree(s.path, join(dir, s.name), s.from);
  placeTree(join(p.dir, "playbooks"), join(root, "playbooks"), "playbooks");
  if (!p.merged) return;
  const head = readFileSync(join(p.merged.path, "SKILL.md"), "utf8").match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)?.[0] ?? "";
  const from = "skills/superuser/SKILL.md";
  if (Buffer.byteLength(p.merged.body) <= maxBodyBytes) {
    write(join(dir, "superuser", "SKILL.md"), relinkDist(`${head}\n${p.merged.body}`, from));
  } else {
    const pointer = `> **อ่าน [\`${BRANCH_FILE}\`](${BRANCH_FILE}) ต่อทันที** · ส่วนของสาขา ${p.plugin} (กฎ playbook agent ของสาขา) อยู่ที่นั่น เพราะไฟล์นี้ยาวเกินที่โหลดได้\n\n`;
    const core = p.merged.coreBody.replace(/^(# [^\n]*\n\n?)/, `$1${pointer}`);
    write(join(dir, "superuser", "SKILL.md"), relinkDist(`${head}\n${core}`, from));
    write(join(dir, "superuser", BRANCH_FILE), relinkDist(p.merged.branchDoc, from));
  }
  for (const f of p.shared.filter((f) => /^(skills\/superuser|playbooks)\//.test(f.name))) {
    const out = f.name.startsWith("playbooks/") ? join(root, f.name) : join(dir, f.name.replace(/^skills\//, ""));
    if (f.name.endsWith(".md")) write(out, relinkDist(readFileSync(f.path, "utf8"), f.name)); else cpSync(f.path, out, COPY);
  }
}

// ── Codex CLI ─────────────────────────────────────────────────────────

function buildCodex(p) {
  const out = join(p.dist, "codex", p.plugin);
  placeSkills(p, join(out, ".agents/skills"));

  // Codex เลิกใช้ custom prompt แล้ว → แปลงคำสั่งเป็น skill ที่เรียกด้วย $ชื่อ
  for (const c of p.commands) {
    const body = c.body.replaceAll("$ARGUMENTS", "สิ่งที่ผู้ใช้ระบุมากับคำสั่ง");
    write(join(out, ".agents/skills", c.name, "SKILL.md"),
      frontmatter({ name: c.name, description: c.fields.description }) + body);
  }

  for (const a of p.agents) {
    write(join(out, ".codex/agents", `${a.name}.toml`),
      `name = ${quote(a.name)}\ndescription = ${quote(a.fields.description)}\ndeveloper_instructions = ${quote(a.body)}\n`);
  }

  write(join(out, "AGENTS.md"), contextFile(p, "OpenAI Codex CLI",
    "เรียกใช้เป็น subagent ด้วยชื่อ · คำสั่งสำเร็จรูปเรียกด้วย `$ชื่อคำสั่ง`"));
}

// ── Gemini CLI (extension) ────────────────────────────────────────────

function buildGemini(p) {
  const out = join(p.dist, "gemini-cli", p.plugin);
  placeSkills(p, join(out, "skills"));

  // ชื่อเครื่องมือของ Claude (Read, Edit, …) ไม่ตรงกับของ Gemini → ตัด tools/model ทิ้งให้ใช้ค่าเริ่มต้น
  for (const a of p.agents) {
    write(join(out, "agents", `${a.name}.md`),
      frontmatter({ name: a.name, description: a.fields.description }) + a.body);
  }

  for (const c of p.commands) {
    const prompt = c.body.replaceAll("$ARGUMENTS", "{{args}}");
    write(join(out, "commands", `${c.name}.toml`),
      `description = ${quote(c.fields.description)}\nprompt = ${quote(prompt)}\n`);
  }

  write(join(out, "gemini-extension.json"), JSON.stringify({
    name: `sqt-${p.plugin}`,
    version: p.version,
    description: p.description,
    contextFileName: "GEMINI.md",
  }, null, 2) + "\n");

  write(join(out, "GEMINI.md"), contextFile(p, "Gemini CLI",
    "เรียกใช้เป็น subagent ด้วยชื่อ · คำสั่งสำเร็จรูปเรียกด้วย `/ชื่อคำสั่ง`"));
}

// ── Google Antigravity (plugin) ───────────────────────────────────────
// เอกสาร antigravity.google/docs/build-plugins · /skills · /subagents · /rules-workflows (อ่าน 2026-12-20)
// plugin.json · skills/<ชื่อ>/SKILL.md · agents/<ชื่อ>.md · rules/AGENTS.md (บริบทที่เปิดตลอด) · ติดตั้งด้วย agy plugin install <โฟลเดอร์>
// workflows ประกาศเลิกใช้และให้ย้ายไป skill → คำสั่งเป็น skill ที่ผู้ใช้เรียกเอง
const ANTIGRAVITY_SKILL_BODY_MAX = 24000; // ไบต์ · เกินนี้ Antigravity โหลดแค่ส่วนต้น (เอกสาร /skills · agy plugin validate เตือน)

function buildAntigravity(p) {
  const out = join(p.dist, "antigravity", p.plugin);
  placeSkills(p, join(out, "skills"), { maxBodyBytes: ANTIGRAVITY_SKILL_BODY_MAX });

  for (const c of p.commands) {
    write(join(out, "skills", c.name, "SKILL.md"),
      frontmatter({ name: c.name, description: c.fields.description, "disable-model-invocation": true })
      + c.body.replaceAll("$ARGUMENTS", "สิ่งที่ผู้ใช้ระบุมากับคำสั่ง"));
  }

  // ตัด tools/model เหมือน Gemini เพราะชื่อเครื่องมือของ Claude ไม่ตรงกับของ Antigravity
  for (const a of p.agents) {
    write(join(out, "agents", `${a.name}.md`),
      frontmatter({ name: a.name, description: a.fields.description }) + a.body);
  }

  write(join(out, "plugin.json"), JSON.stringify({
    name: `sqt-${p.plugin}`,
    displayName: `SQT ${p.plugin}`,
    version: p.version,
    description: p.description,
    ...(p.meta.author && { author: p.meta.author }),
  }, null, 2) + "\n");

  write(join(out, "rules", "AGENTS.md"), contextFile(p, "Google Antigravity",
    "เรียกใช้เป็น subagent ด้วยชื่อ · คำสั่งสำเร็จรูปเรียกด้วย `/ชื่อคำสั่ง`"));
}

// ── Kimi Code CLI (plugin) ────────────────────────────────────────────

function buildKimi(p) {
  const out = join(p.dist, "kimi", p.plugin);
  placeSkills(p, join(out, "skills"));

  // Kimi ไม่มีโฟลเดอร์คำสั่งแยกที่มีเอกสารชัด → เป็น skill ที่ผู้ใช้เรียกเองด้วย /skill:ชื่อ
  for (const c of p.commands) {
    write(join(out, "skills", c.name, "SKILL.md"),
      frontmatter({ name: c.name, description: c.fields.description, disableModelInvocation: true }) + c.body);
  }

  // ตัด tools/model เหมือน Gemini · ${base_prompt} คงคำสั่งพื้นฐานของ Kimi ไว้ก่อนบทบาท
  for (const a of p.agents) {
    write(join(out, "agents", `${a.name}.md`),
      frontmatter({ name: a.name, description: a.fields.description }) + "${base_prompt}\n\n" + a.body);
  }

  write(join(out, "kimi.plugin.json"), JSON.stringify({
    name: `sqt-${p.plugin}`,
    version: p.version,
    description: p.description,
    skills: "./skills/",
    ...(p.agents.length && { agents: "./agents/" }),
    systemPromptPath: "./KIMI.md",
  }, null, 2) + "\n");

  write(join(out, "KIMI.md"), contextFile(p, "Kimi Code CLI",
    "เรียกใช้เป็น subagent ด้วยชื่อ · คำสั่งสำเร็จรูปเรียกด้วย `/skill:ชื่อคำสั่ง`"));
}

// ── Hermes Agent (Nous Research) ──────────────────────────────────────
// เอกสาร hermes-agent.nousresearch.com/docs (ตรวจ 2026-11-15): skill ทุกตัวเป็น /ชื่อ ให้เอง · ไม่มีรูปแบบไฟล์ subagent
// → คำสั่งเป็น skill · บทบาทเป็น skill `role-<ชื่อ>` ที่ผู้ใช้เรียก /role-<ชื่อ> · บริบทอยู่ใน HERMES.md

function buildHermes(p) {
  const out = join(p.dist, "hermes", p.plugin);
  placeSkills(p, join(out, "skills"));

  for (const c of p.commands) {
    write(join(out, "skills", c.name, "SKILL.md"),
      frontmatter({ name: c.name, description: c.fields.description }) + c.body.replaceAll("$ARGUMENTS", "สิ่งที่ผู้ใช้ระบุมากับคำสั่ง"));
  }

  for (const a of p.agents) {
    write(join(out, "skills", `role-${a.name}`, "SKILL.md"),
      frontmatter({ name: `role-${a.name}`, description: a.fields.description }) + a.body);
  }

  write(join(out, "HERMES.md"), contextFile(p, "Hermes Agent",
    "ไม่มี subagent แบบไฟล์ · เรียกบทบาทด้วย `/role-ชื่อบทบาท` · คำสั่งสำเร็จรูปเรียกด้วย `/ชื่อคำสั่ง`"));
}

// ── ChatGPT Custom GPT / Gemini บนเว็บ ────────────────────────────────

function skillAsText(s) {
  let text = `# skill: ${s.name}\n\n${s.fields.description}\n\n${s.body}`;
  const refs = join(s.path, "references");
  for (const f of listDir(refs).filter((f) => f.endsWith(".md") && statSync(join(refs, f)).isFile())) {
    text += `\n\n## reference: ${f}\n\n${readFileSync(join(refs, f), "utf8")}`;
  }
  return text;
}

// แบ่งรายการเป็น n กองให้ใกล้เคียงกัน
function chunk(list, n) {
  if (list.length === 0) return [];
  const size = Math.ceil(list.length / n);
  return Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));
}

// หน้าเว็บรันสคริปต์ไม่ได้ และรุ่น lite ไม่มีบทบาท → 1 plugin = 1 ผู้ช่วย · การ์ดทั้งหมดอยู่ใน knowledge/
function buildChatWebLite(p) {
  const dir = join(p.dist, "chat-web", p.plugin, "assistant");
  const groups = chunk(p.skills, KNOWLEDGE_FILES_MAX);
  const fileOf = (i) => `skills-${String(i + 1).padStart(2, "0")}.md`;
  groups.forEach((group, i) => write(join(dir, "knowledge", fileOf(i)), group.map(skillAsText).join("\n\n---\n\n")));
  const index = groups.flatMap((group, i) => group.map((s) => `- **${s.name}** (\`${fileOf(i)}\`): ${s.fields.description}`)).join("\n");
  write(join(dir, "instructions.md"), `You help with the tasks below. Each task has a card in the knowledge files.

1. Find the card that fits the question. Read it before you answer, then follow its steps.
2. Scripts cannot run on this page. When a card says to run a script, do not calculate it yourself and do not show the command. Say that this page cannot calculate it, and that the ${p.plugin} plugin installed on a computer can: https://github.com/sansernonline/SQT-Marketplace/blob/main/docs/INSTALL.md. Then help with the parts of the card that need no script.
3. Answer in the language of the user. Thai question: answer in Thai only.
4. No card fits: say so, then help with what you know.

## Cards

${index}
`);
}

function buildChatWeb(p) {
  if (p.lite) { buildChatWebLite(p); return []; }
  const out = join(p.dist, "chat-web", p.plugin);
  const tooLong = [];

  for (const a of p.agents) {
    const dir = join(out, a.name);
    // skill ที่ agent อ้างถึง + skill กลางที่ทุกบทบาทต้องใช้ · หาเฉพาะใน plugin เดียวกัน
    const named = [...a.body.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]);
    const used = [...new Set([...named, "human-writing"])]
      .filter((n) => p.skillByName.has(n)).map((n) => p.skillByName.get(n));

    let instructions = a.body;
    let slots = KNOWLEDGE_FILES_MAX;
    if (instructions.length > GPT_INSTRUCTIONS_MAX) {
      tooLong.push(`${p.plugin}/${a.name}`);
      write(join(dir, "knowledge/00-role.md"), a.body);
      slots -= 1;
      instructions = `You are the **${a.name}** described in the knowledge file \`00-role.md\`.\n` +
        `Read it before every answer and follow it exactly. ${a.fields.description}\n`;
    }
    write(join(dir, "instructions.md"), instructions);

    chunk(used, slots).forEach((group, i) => {
      const file = group.length === 1 ? group[0].name : `skills-${String(i + 1).padStart(2, "0")}`;
      write(join(dir, "knowledge", `${file}.md`), group.map(skillAsText).join("\n\n---\n\n"));
    });
  }
  return tooLong;
}

function liteChatWebReadme() {
  write(join(DIST, "lite", "chat-web", "README.md"), `# รุ่น lite บน ChatGPT และ Gemini เว็บ

> สร้างอัตโนมัติโดย scripts/build/build-targets.mjs · ห้ามแก้ไฟล์ในโฟลเดอร์นี้โดยตรง

1 โฟลเดอร์ \`<plugin>-lite/assistant/\` = ผู้ช่วย 1 ตัว มี \`instructions.md\` กับ \`knowledge/\` วิธีอัปโหลดเหมือนตัวปกติ ดู [chat-web/README.md](../../chat-web/README.md)

หน้าเว็บรันสคริปต์ไม่ได้ ผู้ช่วยจึงไม่คำนวณให้ และบอกให้ติดตั้ง plugin ในเครื่องแทน · โมเดลบนเว็บเป็นโมเดลใหญ่ แนะนำให้ใช้ตัวปกติ
`);
}

function chatWebReadme(tooLong) {
  write(join(DIST, "chat-web", "README.md"), `# ChatGPT Custom GPT · Gemini บนเว็บ

> สร้างอัตโนมัติโดย scripts/build/build-targets.mjs · ห้ามแก้ไฟล์ในโฟลเดอร์นี้โดยตรง

1 โฟลเดอร์ \`<plugin>/<บทบาท>/\` = 1 บทบาท มี \`instructions.md\` กับ \`knowledge/\` รวมไม่เกิน ${KNOWLEDGE_FILES_MAX + 1} ไฟล์

## Gemini บนเว็บ (gemini.google.com)

Google กำลังเลิก Gem และเปลี่ยนเป็น skill (บัญชีส่วนตัวเริ่มพฤศจิกายน 2026 · Gem เดิมจะถูกย้ายเป็น skill ให้เอง) จึงใช้ได้ 2 แบบ (ยังไม่ได้ลองกับบัญชีจริง)

- **อัปทั้งโฟลเดอร์ ใช้ในแชตเดียว:** ในช่องแชต กด Add files → More Uploads → Import Code → Upload folder แล้วเลือกโฟลเดอร์บทบาท เช่น \`software-development/developer/\` จากนั้นพิมพ์ว่า "ทำตาม instructions.md ตลอดแชตนี้" · ทุกโฟลเดอร์มีไม่เกิน 10 ไฟล์ เพราะ Gemini นับไฟล์ในโฟลเดอร์รวมกับเพดาน 10 ไฟล์ต่อข้อความ
- **ใช้ซ้ำทุกแชต (skill):** สร้าง skill ใหม่ ใช้เนื้อหา \`instructions.md\` เป็นคำสั่งของ skill แล้วเพิ่มทุกไฟล์ใน \`knowledge/\` (ในหน้าต่างเลือกไฟล์กด Ctrl+A) · ไฟล์รวมไม่เกิน 100 MB ต่อ skill · เพิ่มไฟล์จาก Google Drive ก็ได้ และไฟล์จาก Drive อัปเดตให้ skill เอง

แหล่ง (อ่าน 2026-12-16): [อัปโหลดไฟล์และโฟลเดอร์](https://support.google.com/gemini/answer/14903178) · [skill แทน Gem](https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/) · [เพิ่มไฟล์จาก Drive เข้า skill](https://workspaceupdates.googleblog.com/2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html)

## ChatGPT Custom GPT

1. คัดลอก \`instructions.md\` ไปวางในช่อง Instructions
2. อัปโหลดทุกไฟล์ใน \`knowledge/\` เป็นไฟล์ความรู้ (Knowledge)

ขีดจำกัดที่ใช้ตอนสร้าง: Instructions ไม่เกิน ${GPT_INSTRUCTIONS_MAX} ตัวอักษร (Custom GPT) ·
ไฟล์ความรู้ไม่เกิน ${KNOWLEDGE_FILES_MAX} ไฟล์

บทบาทที่ยาวเกินช่อง Instructions → ย้ายเนื้อหาไปไว้ใน \`knowledge/00-role.md\`:
${tooLong.map((n) => `\`${n}\``).join(", ") || "ไม่มี"}

ข้อจำกัด: หน้าเว็บรันสคริปต์ใน skill ไม่ได้ และไม่มีคำสั่งสำเร็จรูป (slash command)
`);
}

// ── claude.ai (Cowork / แชทเว็บ) ──────────────────────────────────────

function filesUnder(dir, prefix = "") {
  return listDir(dir).flatMap((n) => {
    const path = join(dir, n);
    return statSync(path).isDirectory() ? filesUnder(path, `${prefix}${n}/`) : [{ path, name: prefix + n }];
  });
}

// ไฟล์ข้อความ (ไม่มีไบต์ 0) เปลี่ยน CRLF เป็น LF เหมือน parse() zip จึงเหมือนกันทุกเครื่อง · .cmd .ps1 เป็น CRLF เสมอตาม .gitattributes
const CRLF_FILE = /\.(cmd|ps1)$/i;
const toLf = (name, data) => {
  if (data.includes(0)) return data;
  const lf = data.toString("latin1").replace(/\r\n/g, "\n");
  return Buffer.from(CRLF_FILE.test(name) ? lf.replace(/\n/g, "\r\n") : lf, "latin1");
};

// simple: เขียน zip เองด้วย zlib แทน dependency · วันที่คงที่ ไฟล์จึงไม่เปลี่ยนถ้าเนื้อหาไม่เปลี่ยน
// ไม่บีบอัด (method 0): git เก็บเฉพาะส่วนที่ต่างระหว่างรุ่นได้ · แบบบีบทำให้ .git โตเร็วกว่าราว 6 เท่า (วัด 2026-12-23 · 6 plugin 11 รุ่น)
// ไฟล์ใหญ่สุดราว 16 MB · เพดาน 200 MB ต่อ plugin (claude.com/docs/cowork/guide/plugins · ตรวจ 2026-12-23)
function writeZip(out, files) {
  // claude.ai ไม่รับ zip ที่มี path ซ้ำ ("Zip file contains duplicate paths" · เกิดจริง 2026-12-04 จาก human-writing ซ้ำใน SHARED_SKILLS)
  const dup = files.map((f) => f.name).filter((n, i, all) => all.indexOf(n) !== i);
  if (dup.length) throw new Error(`${out}: path ซ้ำใน zip ${dup.length} รายการ เช่น ${dup[0]} · ดูชื่อซ้ำใน SHARED_SKILLS`);
  // claude.ai ไม่รับ path ที่มีอักษรนอก ASCII ("zip file contains path with invalid characters" · เกิดจริง 2026-12-11 จากชื่อไฟล์ไทยใน eval ของ personal-life)
  const odd = files.map((f) => f.name).filter((n) => /[^\x20-\x7e]|[<>:"|?*\\]/.test(n));
  if (odd.length) throw new Error(`${out}: path มีอักษรที่ claude.ai ไม่รับ ${odd.length} รายการ เช่น ${odd[0]} · ตั้งชื่อไฟล์ใหม่เป็นอักษรอังกฤษ ตัวเลข และ -`);
  const DOS_DATE = 0x21; // 1980-01-01
  const local = [], central = [];
  let offset = 0;
  for (const f of files) {
    const data = toLf(f.name, f.data ?? readFileSync(f.path));
    const name = Buffer.from(f.name, "utf8");
    const head = (size) => {
      const b = Buffer.alloc(size);
      b.writeUInt16LE(0x0800, size === 30 ? 6 : 8);  // ชื่อไฟล์เป็น UTF-8
      b.writeUInt16LE(DOS_DATE, size === 30 ? 12 : 14);
      b.writeUInt32LE(crc32(data), size === 30 ? 14 : 16);
      b.writeUInt32LE(data.length, size === 30 ? 18 : 20);
      b.writeUInt32LE(data.length, size === 30 ? 22 : 24);
      b.writeUInt16LE(name.length, size === 30 ? 26 : 28);
      return b;
    };
    const lh = head(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    const ch = head(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt32LE(offset, 42);
    local.push(lh, name, data);
    central.push(ch, name);
    offset += lh.length + name.length + data.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.concat([...local, dir, end]));
}


// โฟลเดอร์หลักในไฟล์ zip ต้องเป็น <plugin>/ ไม่ใช่ plugins/<plugin>/
function buildClaudeWeb(p) {
  // paired: ทำเหมือน Claude Code · ของกลางและแกน superuser มาจาก superuser.zip ที่ติดตั้งคู่กัน ชื่อ superuser:… ในสาขาจึงคงเดิม
  if (PAIRED) p = { ...p, shared: [], merged: null };
  // zip ใช้เดี่ยวได้: ใส่ของกลางจาก superuser และตัด dependencies ออกจาก plugin.json (claude.ai ไม่ได้ติดตั้ง superuser ให้)
  // agent ที่โหลด skill กลางด้วยชื่อเต็ม (superuser:ground-rules) → ใน zip ของกลางเป็นของ plugin นี้เอง จึงเปลี่ยนชื่อนำหน้า
  // ตัวบอก skill และกฎประจำตัวใน hooks/ ก็อ้าง superuser:ground-rules เช่นกัน
  const local = (f) => /\/agents\/[^/]+\.md$|\/hooks\/(skill-router\.json|core-rules\.md)$/.test(f.name) && p.shared.length
    ? { ...f, data: Buffer.from(readFileSync(f.path, "utf8").replace(/^(\s+- )superuser:/gm, `$1${p.plugin}:`).replace(/(["`])superuser:/g, `$1${p.plugin}:`)) } : f;
  // SKILL.md ของ superuser สาขา → แกน + สาขาในไฟล์เดียว (frontmatter ของสาขาคงเดิม)
  const mergedSkill = (f) => {
    const text = readFileSync(f.path, "utf8");
    const head = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)?.[0] ?? "";
    return { ...f, data: Buffer.from(`${head}\n${p.merged.body}`) };
  };
  // zip ไม่มี skill quick (forked) → ตัดประโยคงานเล็กที่สั่งเรียก superuser:quick ออกจากกฎประจำตัว · hook เองไม่คัดงานเล็กเมื่อไม่มี skills/quick
  const noQuick = (f) => /\/hooks\/core-rules\.md$/.test(f.name)
    ? { ...f, data: Buffer.from((f.data ?? readFileSync(f.path)).toString("utf8").replace(QUICK_RULE, "")) } : f;
  // หลักคิดวางใน skills/ ของ zip (ไม่พึ่ง "skills" ใน plugin.json ซึ่งยังไม่ได้ตรวจว่า claude.ai อ่าน) · ลิงก์ใน .md คำนวณใหม่ด้วย relinkDist
  const pre = `${p.plugin}/`;
  const placed = (f) => {
    const from = f.name.slice(pre.length);
    const name = pre + distPath(from);
    if (!f.name.endsWith(".md")) return { ...f, name };
    const source = (f.data ?? readFileSync(f.path)).toString("utf8");
    // README ของรุ่น lite ลิงก์ออกนอก plugin ซึ่งไม่มีใน zip
    const text = p.lite ? source.replaceAll("](../../", `](${p.meta.repository}/blob/main/`) : source, next = relinkDist(text, from);
    return next === source && name === f.name ? f : { ...f, name, data: Buffer.from(next) };
  };
  const own = filesUnder(p.dir, pre).map((f) => f.name === `${p.plugin}/.claude-plugin/plugin.json`
    ? { ...f, data: Buffer.from(JSON.stringify({ ...p.meta, dependencies: p.shared.length || PAIRED ? undefined : p.meta.dependencies, skills: undefined }, null, 2) + "\n") }
    : f.name === `${p.plugin}/skills/superuser/SKILL.md` && p.merged ? mergedSkill(f) : local(f)).map(noQuick).map(placed);
  const files = [...own, ...p.shared.map((f) => placed(noQuick(local({ ...f, name: `${p.plugin}/${f.name}` }))))]
    .filter((f) => !WEB_SKIP.some((re) => re.test(f.name)) && !JUNK.test(f.name) && !p.forked.has(f.name.split("/skills/")[1]?.split("/")[0]))
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  const out = join(p.dist, "claude-web", `${p.plugin}.zip`);
  writeZip(out, files);
  return statSync(out).size;
}

function distReadme(rows, liteRows) {
  const liteTable = liteRows.map((r) => `| \`${r.plugin}\` | ${r.version} | ${r.skills} | ${(r.zip / 1024).toFixed(0)} KB |`).join("\n");
  const table = rows.map((r) =>
    `| \`${r.plugin}\` | ${r.version} | ${r.skills} | ${r.agents} | ${r.commands} | ${(r.zip / 1024 / 1024).toFixed(1)} MB |`).join("\n");
  write(join(DIST, "README.md"), `# dist — ชุดสำหรับเครื่องมืออื่น

> สร้างอัตโนมัติโดย scripts/build/build-targets.mjs · ห้ามแก้ไฟล์ในโฟลเดอร์นี้โดยตรง · สร้างใหม่ → รัน \`scripts\\build-dist.cmd\`

ทุก plugin ได้ชุดของตัวเอง ติดตั้งเฉพาะ plugin ที่ใช้

| ปลายทาง | โฟลเดอร์ | วิธีใช้ |
|---|---|---|
| claude.ai (Cowork / แชทเว็บ) | \`claude-web/<plugin>.zip\` | อัปโหลดทีละไฟล์ |
| OpenAI Codex CLI | \`codex/<plugin>/\` | คัดลอกเนื้อในโฟลเดอร์ไปไว้รากโปรเจกต์ |
| Gemini CLI | \`gemini-cli/<plugin>/\` | \`gemini extensions install <โฟลเดอร์>\` |
| Google Antigravity (IDE · CLI) | \`antigravity/<plugin>/\` | \`agy plugin install <โฟลเดอร์>\` |
| Kimi Code CLI | \`kimi/<plugin>/\` | \`/plugins install <โฟลเดอร์>\` ในหน้าจอ Kimi |
| Hermes Agent | \`hermes/<plugin>/\` | \`node scripts/install/install-hermes.mjs\` (ลงได้หลาย plugin) หรือถ้าใช้ plugin เดียว ใส่ \`<โฟลเดอร์>/skills\` ใน \`skills.external_dirs\` ของ \`config.yaml\` ในบ้านของ Hermes (Windows \`%LOCALAPPDATA%\\hermes\` · macOS/Linux \`~/.hermes\`) แล้ว \`/reload-skills\` · คัด \`HERMES.md\` ไปรากโปรเจกต์ถ้าต้องการบริบท |
| ChatGPT Custom GPT · Gemini บนเว็บ (skill หรืออัปทั้งโฟลเดอร์) | \`chat-web/<plugin>/<บทบาท>/\` | ดู \`chat-web/README.md\` |

| plugin | รุ่น | skill | บทบาท | คำสั่ง | ขนาด zip |
|---|---|---:|---:|---:|---:|
${table}

## รุ่น lite

สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) อยู่ใน \`lite/\` แบ่งโฟลเดอร์ตามเครื่องมือเหมือนตารางบน เช่น \`lite/codex/<plugin>-lite/\` และ \`lite/claude-web/<plugin>-lite.zip\` วิธีใช้เหมือนกัน · ใช้แทนตัวปกติ อย่าลงปนกัน · Hermes: \`node scripts/install/install-hermes.mjs --profile <ชื่อ> superuser-lite\` · วิธีเลือก: [docs/INSTALL.md](../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)

| plugin | รุ่น | skill | ขนาด zip |
|---|---|---:|---:|
${liteTable}

ไฟล์ .zip ภายใน skill (เช่นคลังไอคอน) ไม่อยู่ใน \`claude-web/\` เพราะหน้าเว็บแตกไฟล์ไม่ได้ · ชุด codex · gemini-cli · antigravity · kimi · hermes มีครบ

Antigravity: โหลดเนื้อ \`SKILL.md\` ได้ไม่เกิน 24,000 ไบต์ · \`superuser\` ของ plugin สาขายาวเกิน จึงแยกส่วนสาขาไปไว้ \`skills/superuser/BRANCH.md\` และบรรทัดแรกของ \`SKILL.md\` สั่งให้อ่านต่อ

Hermes: อย่าวางใน \`.hermes/skills\` ของโปรเจกต์ ตัวสแกนของ Hermes กัก skill \`superuser\` ไว้ (อ่านรายการคำสั่งที่ด่าน guard ห้าม เช่น \`rm -rf\` ว่าเป็นคำสั่งอันตราย และไฟล์เกิน 50 ไฟล์) · \`skills.external_dirs\` ไม่ผ่านตัวสแกนนี้ (ตรวจกับ Hermes v0.23.1 วันที่ 2026-11-15) · skill กลางอยู่ในทุก plugin ใส่หลาย plugin แล้วชื่อจะซ้ำ ยังไม่ได้ตรวจว่า Hermes เลือกตัวไหน
`);
}

// ── main ──────────────────────────────────────────────────────────────

rmSync(DIST, { recursive: true, force: true });
const rows = [];
const liteRows = [];
const tooLong = [];
for (const p of [...plugins, ...litePlugins]) {
  const zip = buildClaudeWeb(p);
  buildCodex(p);
  buildGemini(p);
  buildAntigravity(p);
  buildKimi(p);
  buildHermes(p);
  tooLong.push(...buildChatWeb(p));
  (p.lite ? liteRows : rows).push({ plugin: p.plugin, version: p.version, skills: p.skills.length, agents: p.agents.length, commands: p.commands.length, zip });
  console.log(`  ${p.plugin.padEnd(25)} v${p.version}  ${p.skills.length} skills · ${p.agents.length} agents · ${p.commands.length} commands · zip ${(zip / 1024 / 1024).toFixed(1)} MB`);
}
chatWebReadme(tooLong);
liteChatWebReadme();
distReadme(rows, liteRows);
console.log(`dist/ → ${plugins.length} plugins · ${liteRows.length} lite · chat-web: ${tooLong.length} roles moved to knowledge/00-role.md`);
if (CHECK) {
  const diff = distDiff(DIST, join(ROOT, "dist"));
  rmSync(DIST, { recursive: true, force: true });
  for (const line of diff.slice(0, 20)) console.log(`  ${line}`);
  const fix = "node scripts/build/build-targets.mjs แล้ว commit dist/ (บน Windows ใช้ scripts\\build-dist.cmd ซึ่งตรวจก่อนสร้าง)";
  console.log(diff.length ? `\ndist/ เก่ากว่าต้นฉบับ ${diff.length} ไฟล์ — แก้: รัน ${fix}` : "\ndist/ ตรงกับต้นฉบับ");
  if (diff.length && process.env.GITHUB_ACTIONS) console.log(`::error title=dist เก่ากว่าต้นฉบับ::แก้: รัน ${fix}`);
  process.exit(diff.length ? 1 : 0);
}
