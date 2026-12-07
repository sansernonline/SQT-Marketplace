import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { buildCard, draftCard, archive, countClosed, decisions, oldPickup } from "./pickup.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "pickup.mjs");
const tmp = () => mkdtempSync(join(tmpdir(), "pickup-"));

// same shape as the real CONTEXT.md: 16 items · closed/done/(เดิม) mixed (made-up content)
function fixture() {
  const items = [];
  for (let i = 1; i <= 16; i++) {
    if (i % 4 === 0) items.push(`- **(ปิด 2026-11-0${i % 9}) ข้อ ${i}:** จบแล้ว\n  - รายละเอียดของข้อ ${i}`);
    else if (i % 4 === 1 && i > 8) items.push(`- (เดิม) ข้อ ${i} ของรอบก่อน`);
    else if (i === 6) items.push(`- **งาน ข้อ ${i} (เสร็จ):** เสร็จแล้ว`);
    else items.push(`- **ข้อ ${i} (กำลังทำ):** ยังไม่ปิด ต่อไป: ทำต่อ (ไม่ปิดงานนี้ในเนื้อความ)`);
  }
  return `## ความคืบหน้า\n- **ปิด:** แถวนี้ไม่ใช่ของ รับงานต่อ\n\n## รับงานต่อ\n${items.join("\n")}\n\n## ไฟล์อื่น\n- **เสร็จ** ต้องไม่โดนแตะ\n`;
}

test("buildCard: card format + files over 15 are cut", () => {
  const files = Array.from({ length: 17 }, (_, i) => `f${i}.js`);
  const c = buildCard({ date: "2026-11-25", branch: "main", files, lastCommit: "fix x" });
  assert.match(c, /^- \*\*2026-11-25 main \(กำลังทำ\):\*\* f0\.js, /);
  assert.ok(c.includes("f14.js, +2 more"));
  assert.ok(!c.includes("f15.js"));
  assert.ok(c.endsWith(" · last commit: fix x · ต่อไป: (รอยืนยัน · agent: เขียนงานถัดไป)"));
});

test("buildCard/draftCard: not git → says ไม่ใช่ git (not a git repo)", () => {
  assert.ok(buildCard({ date: "d", branch: "-", files: null, lastCommit: "" }).includes("ไม่ใช่ git"));
  const d = tmp();
  try {
    const out = spawnSync("node", [SCRIPT, "draft", "--root", d], { encoding: "utf8" }).stdout;
    // tmp may be under a repo on this machine, so check only the format when it is not git
    assert.match(out, /^- \*\*\d{4}-\d{2}-\d{2} .+ \(กำลังทำ\):\*\* /);
    assert.ok(typeof draftCard(d) === "string");
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("archive: moves closed items · leaves the rest untouched · a rerun moves nothing more", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md");
    const src = fixture();
    writeFileSync(ctx, src);
    assert.equal(countClosed(src), 7);
    const r1 = spawnSync("node", [SCRIPT, "archive", "--context", ctx], { encoding: "utf8" });
    assert.equal(r1.stdout.trim(), "moved 7 items · 9 items left");
    const after = readFileSync(ctx, "utf8");
    assert.ok(after.startsWith("## ความคืบหน้า\n- **ปิด:** แถวนี้ไม่ใช่ของ รับงานต่อ"));
    assert.ok(after.endsWith("## ไฟล์อื่น\n- **เสร็จ** ต้องไม่โดนแตะ\n"));
    assert.ok(!after.includes("รายละเอียดของข้อ 4"));
    assert.ok(after.includes("ข้อ 1 (กำลังทำ)"));
    const arch = readFileSync(join(d, "CONTEXT-archive.md"), "utf8");
    assert.match(arch, /^## \d{4}-\d{2}-\d{2}\n- \*\*\(ปิด/);
    assert.ok(arch.includes("  - รายละเอียดของข้อ 4"));
    assert.ok(arch.includes("- (เดิม) ข้อ 9"));
    const r2 = spawnSync("node", [SCRIPT, "archive", "--context", ctx], { encoding: "utf8" });
    assert.equal(r2.stdout.trim(), "moved 0 items · 9 items left");
    assert.equal(readFileSync(ctx, "utf8"), after);
    assert.equal(readFileSync(join(d, "CONTEXT-archive.md"), "utf8"), arch);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("countClosed: partly closed · not done · not closed yet do not count as closed", () => {
  const src = "## รับงานต่อ\n- **(ปิดบางส่วน 2026-11-18):** a\n- **งาน x (ยังไม่เสร็จ):** b\n- **งาน y ยังไม่ปิด:** c\n- **งาน z (เสร็จ):** d\n\n## ไฟล์อื่น\n";
  assert.equal(countClosed(src), 1);
});

test("countClosed: ปิด/เสร็จ (closed/done) mid-sentence, or with ติด/ทำอยู่ (blocked/in progress), stays open (cases from the reviewer)", () => {
  const open = ["**แก้ hook ให้เสร็จก่อนวันศุกร์ (ทำอยู่):**", "**รอปิดงานกับลูกค้า**", "**ต้องทำให้เสร็จ**", "**เสร็จแล้วรอ merge (ติด)**", "**ปิด PR ของ x (ทำอยู่)**"];
  const src = `## รับงานต่อ\n${open.map((h) => `- ${h} x`).join("\n")}\n- **งาน a (ปิด · A 6):** y\n- **งาน b (เสร็จ 2026-11-23):** z\n`;
  assert.equal(countClosed(src), 2);
});

test("archive: archive() appends under the existing date heading without repeating it", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md");
    writeFileSync(ctx, "## รับงานต่อ\n- **(ปิด) a**\n- **b**\n");
    archive(ctx, "2026-11-25");
    writeFileSync(ctx, "## รับงานต่อ\n- **(เสร็จ) c**\n- **b**\n");
    archive(ctx, "2026-11-25");
    const arch = readFileSync(join(d, "CONTEXT-archive.md"), "utf8");
    assert.equal(arch, "## 2026-11-25\n- **(ปิด) a**\n- **(เสร็จ) c**\n");
  } finally { rmSync(d, { recursive: true, force: true }); }
});

// ── decisions / old ──
const dRow = (d, n) => `| ${d} | เลือก ${n} | ไม่เลือก ${n} | เพราะ ${n} |`;
function decFixture(eol = "\n") {
  // 25 rows with shuffled dates (day 01..25) so "newest" differs from file order
  const days = Array.from({ length: 25 }, (_, i) => String(((i * 7) % 25) + 1).padStart(2, "0"));
  const rows = days.map((d, i) => dRow(`2026-11-${d}`, i));
  return ["## ความคืบหน้า", "- a", "", "## การตัดสินใจ", "| วันที่ | เลือก | ไม่เลือก | เพราะ |", "|---|---|---|---|", ...rows, "", "## รับงานต่อ",
    "- 2026-11-01 **เก่า:** a", "  - ลูกของเก่า", "- 2026-12-05 **ใหม่:** b", "- ไม่มีวันที่", ""].join(eol);
}
const countRows = (s) => s.split(/\r?\n/).filter((l) => l.startsWith("| 20")).length;

test("decisions: keeps newest 20 by date · moves the rest to HISTORY.md · no row lost · dry-run writes nothing", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md"), his = join(d, "HISTORY.md");
    writeFileSync(ctx, decFixture());
    writeFileSync(his, "# History\n\n## การตัดสินใจเก่า\n\n| วันที่ | เลือก | ไม่เลือก | เพราะ |\n|---|---|---|---|\n" + dRow("2026-01-01", "old") + "\n\n## งานที่จบ\n- x\n");
    const before = readFileSync(ctx, "utf8");
    const dry = spawnSync("node", [SCRIPT, "decisions", "--context", ctx, "--dry-run"], { encoding: "utf8" });
    assert.match(dry.stdout, /dry-run: would move 5 decision rows · 20 rows kept/);
    assert.equal(readFileSync(ctx, "utf8"), before);
    const r = spawnSync("node", [SCRIPT, "decisions", "--context", ctx], { encoding: "utf8" });
    assert.match(r.stdout, /moved 5 decision rows · 20 rows kept/);
    const after = readFileSync(ctx, "utf8"), h = readFileSync(his, "utf8");
    assert.equal(countRows(after), 20);
    assert.equal(countRows(after) + countRows(h), countRows(before) + 1);   // +1 = the row HISTORY already had
    for (const day of ["01", "02", "03", "04", "05"]) assert.ok(h.includes(`| 2026-11-${day} |`) && !after.includes(`| 2026-11-${day} |`));
    assert.ok(after.includes("| 2026-11-25 |"));
    assert.match(after, /## การตัดสินใจ\nการตัดสินใจเกิน 20 แถวย้ายไป `HISTORY.md` หัวข้อ "การตัดสินใจเก่า" \(ย้าย 5 แถว \d{4}-\d{2}-\d{2}\)\n\n\| วันที่/);
    // moved rows sit at the top of the HISTORY table (newest first), above the row it already had
    const lines = h.split("\n"), sep = lines.findIndex((l) => l.startsWith("|---"));
    assert.ok(lines[sep + 1].startsWith("| 2026-11-05 |") && lines[sep + 5].startsWith("| 2026-11-01 |") && lines[sep + 6].includes("2026-01-01"));
    assert.ok(h.includes("## งานที่จบ\n- x"));
    const again = spawnSync("node", [SCRIPT, "decisions", "--context", ctx], { encoding: "utf8" });
    assert.match(again.stdout, /moved 0 decision rows · 20 rows kept/);
    assert.equal(readFileSync(ctx, "utf8"), after);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("decisions: no HISTORY.md or no heading → creates the heading and table header", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md");
    writeFileSync(ctx, decFixture());
    decisions(ctx, 20, "2026-12-07");
    const h = readFileSync(join(d, "HISTORY.md"), "utf8");
    assert.ok(h.startsWith("## การตัดสินใจเก่า\n\n| วันที่ | เลือก | ไม่เลือก | เพราะ |\n|---|---|---|---|\n| 2026-11-05 |"));
    writeFileSync(ctx, decFixture());
    writeFileSync(join(d, "HISTORY.md"), "# History\n- งาน\n");
    decisions(ctx, 20, "2026-12-07");
    const h2 = readFileSync(join(d, "HISTORY.md"), "utf8");
    assert.ok(h2.startsWith("# History\n- งาน\n\n## การตัดสินใจเก่า\n\n| วันที่"));
    assert.equal(countRows(h2), 5);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("decisions: CRLF files stay CRLF (CONTEXT.md and HISTORY.md)", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md");
    writeFileSync(ctx, decFixture("\r\n"));
    writeFileSync(join(d, "HISTORY.md"), "## การตัดสินใจเก่า\r\n\r\n| วันที่ | เลือก | ไม่เลือก | เพราะ |\r\n|---|---|---|---|\r\n");
    decisions(ctx, 20, "2026-12-07");
    for (const f of ["CONTEXT.md", "HISTORY.md"]) {
      const s = readFileSync(join(d, f), "utf8");
      assert.ok(s.includes("\r\n") && !/[^\r]\n/.test(s), f);
    }
    assert.equal(countRows(readFileSync(ctx, "utf8")), 20);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("old: moves dated pickup items (with their sub-lines) before the date · top of archive · notice in CONTEXT · dry-run · CRLF · nothing lost", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md"), arc = join(d, "CONTEXT-archive.md");
    writeFileSync(ctx, decFixture());
    writeFileSync(arc, "## 2026-11-20\n- ของเดิม\n");
    const before = readFileSync(ctx, "utf8");
    const dry = spawnSync("node", [SCRIPT, "old", "--before", "2026-12-01", "--context", ctx, "--dry-run"], { encoding: "utf8" });
    assert.match(dry.stdout, /dry-run: would move 1 items older than 2026-12-01/);
    assert.equal(readFileSync(ctx, "utf8"), before);
    assert.equal(readFileSync(arc, "utf8"), "## 2026-11-20\n- ของเดิม\n");
    const r = spawnSync("node", [SCRIPT, "old", "--before", "2026-12-01", "--context", ctx], { encoding: "utf8" });
    assert.match(r.stdout, /moved 1 items older than 2026-12-01/);
    const after = readFileSync(ctx, "utf8"), a = readFileSync(arc, "utf8");
    assert.match(a, /^## รับงานต่อเก่า \(ย้ายจาก CONTEXT\.md \d{4}-\d{2}-\d{2} · ก่อน 2026-12-01\)\n- 2026-11-01 \*\*เก่า:\*\* a\n  - ลูกของเก่า\n\n## 2026-11-20\n- ของเดิม\n$/);
    assert.ok(!after.includes("ลูกของเก่า") && after.includes("- 2026-12-05 **ใหม่:** b") && after.includes("- ไม่มีวันที่"));
    assert.match(after, /## รับงานต่อ\n- \d{4}-\d{2}-\d{2} · รายการก่อน 2026-12-01 \(1 รายการ\) ย้ายไป `CONTEXT-archive.md`/);
    // every moved line is in the archive and the line total is moved + 1 notice
    assert.equal(before.split("\n").length + 1, after.split("\n").length + 2);
    // a rerun with a later date does not move its own notice, and replaces it instead of adding a second one
    assert.match(spawnSync("node", [SCRIPT, "old", "--before", "2027-01-01", "--context", ctx], { encoding: "utf8" }).stdout, /moved 1 items/);
    const rerun = readFileSync(ctx, "utf8");
    assert.ok(rerun.includes("รายการก่อน 2027-01-01 (1 รายการ)") && !rerun.includes("รายการก่อน 2026-12-01"));
    // CRLF
    writeFileSync(ctx, decFixture("\r\n")); writeFileSync(arc, "## x\r\n- y\r\n");
    oldPickup(ctx, "2026-12-01", "2026-12-07");
    for (const f of [ctx, arc]) { const s = readFileSync(f, "utf8"); assert.ok(s.includes("\r\n") && !/[^\r]\n/.test(s), f); }
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("old: an item still open stays however old it is · the archive title stays on top · the count is printed", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md"), arc = join(d, "CONTEXT-archive.md");
    writeFileSync(ctx, ["# บริบท", "", "## รับงานต่อ", "- 2026-11-01 **ปิดแล้ว (เสร็จ):** a", "- 2026-11-02 **ค้าง:** รอโควตารีเซ็ต 2026-12-10", "- 2026-11-03 **งาน C:** ทำอยู่ ครึ่งทาง", "- 2026-11-04 **รอบ 2 ของงาน D:** ส่งแล้ว", "- 2026-11-05 **งาน E:** ราคา (รอยืนยัน · ผู้ใช้: ใบเสนอราคา)", "- 2026-11-06 **งาน F:** ยังไม่เสร็จ", "- 2026-11-07 **กรอกฟอร์ม G:** ส่งแล้ว", "", "## การตัดสินใจ", ""].join("\n"));
    writeFileSync(arc, "# คลัง\n\n## 2026-11-20\n- ของเดิม\n");
    const r = spawnSync("node", [SCRIPT, "old", "--before", "2026-12-01", "--context", ctx], { encoding: "utf8" });
    assert.match(r.stdout, /moved 3 items older than 2026-12-01 · 4 older items kept because they are still open/);
    const after = readFileSync(ctx, "utf8"), a = readFileSync(arc, "utf8");
    assert.ok(after.includes("รอโควตารีเซ็ต") && after.includes("ทำอยู่ ครึ่งทาง") && !after.includes("ปิดแล้ว (เสร็จ)") && !after.includes("รอบ 2 ของงาน D")
      && after.includes("รอยืนยัน · ผู้ใช้: ใบเสนอราคา") && after.includes("งาน F:** ยังไม่เสร็จ") && !after.includes("กรอกฟอร์ม G"));
    assert.match(a, /^# คลัง\n\n## รับงานต่อเก่า \(ย้ายจาก CONTEXT\.md /);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("old: --before missing or not a date → exit 1 and nothing written", () => {
  const d = tmp();
  try {
    const ctx = join(d, "CONTEXT.md");
    writeFileSync(ctx, decFixture());
    const r = spawnSync("node", [SCRIPT, "old", "--context", ctx], { encoding: "utf8" });
    assert.equal(r.status, 1);
    assert.equal(readFileSync(ctx, "utf8"), decFixture());
  } finally { rmSync(d, { recursive: true, force: true }); }
});
