#!/usr/bin/env node
// รัน `claude plugin eval` กับ plugin ของ repo นี้ให้วัดได้จริง
// eval โหลด plugin ที่มี dependencies ไม่ขึ้นทั้งตัว (dependency-unsatisfied) รอบมี plugin จึงเป็น Claude เปล่า
// เสีย 35.39 ดอลลาร์ก่อนรู้ (2026-10-26) · สคริปต์นี้ทำสำเนาที่ลบ dependencies แล้วลอง 1 เคส trigger ก่อนรันทั้งชุด
//   node scripts/evals/plugin-eval.mjs <plugin> [--only <regex ชื่อเคส>] [--no-probe] [--no-scaffold] [อาร์กิวเมนต์อื่นส่งต่อให้ claude plugin eval]
//   ตัวอย่าง: node scripts/evals/plugin-eval.mjs personal-life --only "^(flood-prep|estate-and-will)-" --max-cost-usd 5 -j 4
//   --only ใช้แทน --case ที่ไม่รับปีกกา · skill ของ superuser จะไม่อยู่ในรอบนั้น แต่ตัวบอก skill ของมันถูกใส่ในสำเนาให้ (ปิดด้วย --no-router)
import { cpSync, rmSync, readFileSync, writeFileSync, readdirSync, existsSync, mkdtempSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { activeCopies, collisionMessage } from "./ab/installed-collision.mjs";
import { addRouter, skillDirs } from "./ab/eval-router.mjs";
import { holdLock } from "../../plugins/superuser/skills/ground-rules/parts/principle-prove-it-works/scripts/test-lock.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help") || !args.length) {
  console.log(`ใช้: node scripts/evals/plugin-eval.mjs <plugin> [--only <regex ชื่อเคส>] [--no-probe] [--no-scaffold] [--allow-installed] [อาร์กิวเมนต์อื่นส่งต่อให้ claude plugin eval]
  --only            เลือกเคสด้วย regex ชื่อเคส (แทน --case ที่ไม่รับปีกกา)
  --no-probe        ข้ามการลองเคส trigger 1 เคสก่อนรันทั้งชุด
  --no-scaffold     ไม่เปิด --scaffold ให้เคสที่มี scaffold_script
  --allow-installed ไม่หยุดเมื่อ plugin นี้ติดตั้งและเปิดอยู่ในเครื่อง (ตัวรันโหลดเฉพาะสำเนาใน repo จึงเป็นแค่คำเตือน)
  --no-router       ไม่ใส่ตัวบอก skill ของ superuser ในสำเนา (วัดว่า description อย่างเดียวพาให้เปิด skill ได้ไหม)
เรียก model จริง มีค่าใช้จ่าย · ใส่ --max-cost-usd ทุกครั้ง · รายละเอียด: scripts/evals/README.md`);
  process.exit(0);
}
const plugin = args.shift();
const take = (flag) => { const i = args.indexOf(flag); return i < 0 ? null : args.splice(i, 2)[1] ?? ""; };
const only = take("--only");
// --only ที่ไม่มีค่าจะกลายเป็นรันทั้งชุดเงียบ ๆ และเสียเงิน จึงหยุดก่อน
if (only === "" || only?.startsWith("--")) { console.error("--only ต้องตามด้วย regex ชื่อเคส"); process.exit(2); }
const probe = !args.includes("--no-probe");
const noScaffold = args.includes("--no-scaffold");   // ของตัวรันนี้ ไม่ส่งต่อ: claude plugin eval ไม่ได้ระบุ flag นี้ในเอกสาร
const allowInstalled = args.includes("--allow-installed");   // ของตัวรันนี้ ไม่ส่งต่อ
const noRouter = args.includes("--no-router");   // ของตัวรันนี้ ไม่ส่งต่อ
const rest = args.filter((a) => !["--no-probe", "--no-scaffold", "--allow-installed", "--no-router"].includes(a));
const source = join(ROOT, "plugins", plugin ?? "");
if (!plugin || !existsSync(join(source, ".claude-plugin", "plugin.json"))) {
  console.error(`ไม่เจอ plugins/${plugin ?? "<plugin>"} · ใช้: node scripts/evals/plugin-eval.mjs <plugin> [--only <regex>] [--no-probe] [--no-scaffold] [...]`);
  process.exit(2);
}

// สำเนาที่ติดตั้งและเปิดอยู่ในเครื่อง: eval ใช้ home ใหม่ต่อรอบจึงไม่น่าโหลดสำเนานั้น แต่ถ้าหลุดเข้ามา description ของมันจะถูกให้คะแนนแทนโดยไม่รู้ตัว
// เตือนไว้ก่อนเสียเงิน · ตรวจว่าตัวไหนถูกโหลดจริงด้วย --keep-temp แล้วดู trace (expo-skill-eval ดู 2026-11-10)
const installed = activeCopies(plugin);
if (installed.length && !allowInstalled) console.warn(`คำเตือน: ${collisionMessage(plugin, installed)}`);

// สำเนาไร้ dependencies · ผลเก่าใน evals/results ไม่ติดไป · --only เหลือเฉพาะเคสที่ตรง
const copy = join(mkdtempSync(join(tmpdir(), "plugin-eval-")), plugin);
cpSync(source, copy, { recursive: true, filter: (p) => !p.replace(/\\/g, "/").includes("/evals/results") });
const manifest = join(copy, ".claude-plugin", "plugin.json");
const data = JSON.parse(readFileSync(manifest, "utf8"));
delete data.dependencies;
writeFileSync(manifest, JSON.stringify(data, null, 2));
// ตัวบอก skill ของ superuser อยู่ใน superuser ซึ่งถูกตัดออกพร้อม dependencies · ใส่เฉพาะส่วนตัวบอกให้แขนมี plugin เหมือนใช้งานจริง
// ไม่มีตัวบอก skill ของ software-development ถูกเปิด 0/2 ทุกเคส (2026-12-02) · อยากวัดแค่ description → --no-router
if (!noRouter && addRouter(copy, plugin, join(ROOT, "plugins", "superuser", "hooks"))) console.log("ใส่ตัวบอก skill ของ superuser ในสำเนาแล้ว (ปิดด้วย --no-router)");
const evalsDir = join(copy, "evals");
if (!existsSync(evalsDir)) { console.error(`plugins/${plugin} ไม่มีโฟลเดอร์ evals/`); process.exit(2); }
const cases = readdirSync(evalsDir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
for (const c of cases) if (only && !new RegExp(only).test(c)) rmSync(join(evalsDir, c), { recursive: true, force: true });
const matched = cases.filter((c) => !only || new RegExp(only).test(c));
if (!matched.length) { console.error(`--only "${only}" ไม่ตรงเคสไหนเลย`); process.exit(2); }
// Windows: eval ไม่ยอมเริ่มรอบที่ให้ shell เพราะ sandbox ของ Windows ยังปิดอยู่ (feature gate off) · เคสได้ 0 พร้อม error ทุกรอบ (trade-journal-behaviour 2026-12-05)
// ข้ามเคสที่ขอ Bash หรือ PowerShell แล้วบอกชื่อ ดีกว่าได้ 0 ที่ไม่ได้วัดอะไร · รันเคสเหล่านี้บน Linux macOS หรือ WSL · เอาออกเมื่อ sandbox ของ Windows ใช้ได้
const SHELL = /^\s*allowed_tools:\s*\[[^\]]*\b(Bash|PowerShell)\b/m;
const shellCases = process.platform === "win32" ? matched.filter((c) => SHELL.test(readFileSync(join(evalsDir, c, "case.yaml"), "utf8"))) : [];
for (const c of shellCases) rmSync(join(evalsDir, c), { recursive: true, force: true });
if (shellCases.length) console.warn(`ข้าม ${shellCases.length} เคสที่ให้ shell เพราะ Windows ยังไม่มี sandbox ให้ eval: ${shellCases.join(" ")} · รันบน Linux macOS หรือ WSL`);
const kept = matched.filter((c) => !shellCases.includes(c));
if (!kept.length) { console.error("ไม่เหลือเคสที่รันบน Windows ได้"); process.exit(2); }
console.log(`สำเนา: ${copy} · เคส ${kept.length}: ${kept.join(" ")}`);
if (!(await holdLock("claude-eval"))) process.exit(2); // one paid or heavy claude run at a time per machine; a second run waits here

// เคสที่มี scaffold_script ต้องรันด้วย --scaffold ไม่งั้นโฟลเดอร์ที่รันว่างและเคสตก 0 ทั้ง 2 แขน (no-ai-look 2026-11-09)
// สคริปต์อยู่ใน plugins/ ของ repo นี้และผ่าน PR แล้ว จึงเปิดให้เอง · ไม่อยากรัน → ส่ง --no-scaffold
const scaffolded = kept.filter((c) => /^\s*scaffold_script:/m.test(readFileSync(join(evalsDir, c, "case.yaml"), "utf8")));
if (scaffolded.length && !rest.includes("--scaffold") && !noScaffold) {
  rest.push("--scaffold");
  console.log(`เปิด --scaffold ให้ ${scaffolded.length} เคส: ${scaffolded.join(" ")}`);
}

// เครื่องมือที่ claude plugin eval กันไว้ต้องให้ด้วย --allow-tools แม้เคสใส่ไว้ใน allowed_tools แล้ว
// --allow-tools เป็นของทั้งรัน ไม่ใช่ต่อเคส: รันรวมหลายเคส เคสที่ไม่ได้ขอก็ได้เครื่องมือเหล่านี้ด้วย · อยากแยกให้รันเคสที่ขอด้วย --only
// ไม่ส่ง → agent ตอบว่าเปิดเว็บหรือเขียนไฟล์ไม่ได้ (design-references ตกทุกรอบ eval 2026-11-09 · ส่งแล้วค้นเว็บได้จริง)
const GATED = /^(Bash|Write|Edit|MultiEdit|NotebookEdit|WebFetch|WebSearch|mcp__\S+)$/;
export const gatedTools = (yamlTexts) => [...new Set(yamlTexts.flatMap((y) => {
  const m = y.match(/^\s*allowed_tools:\s*\[([^\]]*)\]/m);
  return m ? m[1].split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")) : [];
}).filter((t) => GATED.test(t)))];
// สำเนา plugin อยู่นอกโฟลเดอร์งาน eval รันโหมด dontAsk จึงปฏิเสธ Read ไฟล์ references/ ของ skill
// แขน with เลยเห็นแค่ SKILL.md กฎที่อยู่ใน references ไม่ถูกใช้ (trace 2026-11-29: Read cloudflare-r2.md ถูกปฏิเสธ)
// ให้อ่านได้เฉพาะ skills/ ของสำเนา ไม่ใช่ทั้ง plugin เพราะ evals/ อยู่ในสำเนาด้วย
// ให้ทั้งโฟลเดอร์ = agent เปิดตัวตรวจและ expected_outcome ได้ (ผู้ตรวจพบ 2026-11-29)
// ทุกโฟลเดอร์ skill ที่ plugin.json ประกาศ (skills/ และ principles/ ตั้งแต่ PR #215) ไม่ใช่แค่ skills/
export const readGrants = (dir) => skillDirs(dir).map((d) => `Read(/${resolve(d).replace(/\\/g, "/").replace(/^([A-Za-z]):/, (_, x) => "/" + x.toLowerCase())}/**)`);
const gated = [...gatedTools(kept.map((c) => readFileSync(join(evalsDir, c, "case.yaml"), "utf8"))), ...readGrants(copy)];
if (!rest.includes("--allow-tools")) {
  rest.push("--allow-tools", ...gated);
  console.log(`ให้เครื่องมือ: ${gated.join(" ")}`);
} else rest.splice(rest.indexOf("--allow-tools") + 1, 0, ...readGrants(copy));

// เรียก claude ตรง ไม่ผ่าน shell · path ชั่วคราวที่มีช่องว่างและ regex ใน --only จึงไม่ถูกตัด
const evalRun = (extra) => spawnSync("claude", ["plugin", "eval", copy, "--trust-plugin", "--no-publish", ...extra], { stdio: "inherit" }).status;

// ลอง 1 เคส trigger ก่อน: skill ต้องถูกเปิด ไม่งั้นทั้งชุดจะวัดอะไรไม่ได้
// ข้าม -no-trigger ที่ลงท้ายเหมือนกัน: เคสนั้นผ่านเมื่อ skill ไม่ถูกเปิด การลองจึงไม่ได้วัดอะไร (เจอ 2026-11-09)
const trigger = kept.find((c) => c.endsWith("-trigger") && !c.endsWith("-no-trigger"));
if (probe && trigger) {
  const out = join(dirname(copy), "probe.json");
  evalRun(["--case", trigger, "--runs", "1", "--ablation", "none", "--max-cost-usd", "1", "--json", out, ...(gated.length ? ["--allow-tools", ...gated] : [])]);
  const result = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")).cases?.[0] : null;
  // ดูจากชนิด grader ไม่ใช่ withOnly เพราะ --ablation none ทำให้ withOnly เป็น false (เจอตอนทดสอบ 2026-10-26)
  const toolGraders = new Set((result?.graders ?? []).filter((g) => g.type === "tool_used").map((g) => g.name));
  const opened = result?.arms?.with?.[0]?.graders?.some((g) => toolGraders.has(g.name) && g.passed);
  if (!opened) { console.error(`ลอง ${trigger} แล้ว skill ไม่ถูกเปิด · หยุดก่อนเสียเงินทั้งชุด · ดู trace ด้วย --keep-temp`); process.exit(1); }
  console.log(`ลอง ${trigger}: skill ถูกเปิด · รันทั้งชุดต่อ`);
}
process.exit(evalRun(rest) ?? 1);
