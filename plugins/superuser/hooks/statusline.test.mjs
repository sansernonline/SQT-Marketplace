process.env.TZ = "Asia/Bangkok";   // เวลาท้องถิ่น UTC+7 ให้ตรงตัวอย่าง
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const { render, reliableTotals, rememberTotals, TOTALS_KEEP_MS, snapshot, runningWorkers, writeLog, teamDirFor, localDay, LOG_FILE } = await import("./statusline.mjs");

const now = Date.parse("2026-11-28T16:50:00Z");             // 23:50 เวลาไทย
const sec = (iso) => Date.parse(iso) / 1000;
const input = {
  session_id: "0a0d4022-e3b6", model: { id: "claude-opus-5-5", display_name: "Opus 5.5" }, effort: { level: "high" },
  workspace: { current_dir: "C:/w/Quanton", project_dir: "C:/w/Quanton" },
  context_window: { used_percentage: 34.4, context_window_size: 200000 },
  rate_limits: { five_hour: { used_percentage: 7, resets_at: sec("2026-11-28T20:50:00Z") }, seven_day: { used_percentage: 96, resets_at: sec("2026-11-28T20:00:00Z") } },
  cost: { total_cost_usd: 1.25, total_duration_ms: 1800000, total_lines_added: 40, total_lines_removed: 3 },
};
const plain = (s) => s.replace(/\x1b\[[0-9;]*m/g, "");
const run = (id, extra = {}) => ({ ts: "2026-11-28T23:38:00+07:00", session: "0a0d4022", event: "run", tool_use_id: id, spawned_id: `s${id}`, async: true, description: `งาน ${id}`, role: "worker", ...extra });

test("บรรทัด 1 ครบทุกช่อง เวลารีเซ็ตเป็นเวลาไทย มีชื่อวันเมื่อรีเซ็ตคนละวัน", () => {
  const out = plain(render(input, { now, branch: { name: "main", dirty: true } }));
  assert.equal(out, "Opus 5.5 (high) · /Quanton :main* · context 34% (69k/200k)\n5h 7% (reset Sun. 03:50) · week 96% (reset Sun. 03:00)", "โควตาอยู่บรรทัด 2 ไม่ให้บรรทัดเดียวยาวจนถูกตัด");
  const sameDay = { rate_limits: { five_hour: { used_percentage: 7, resets_at: sec("2026-11-28T16:55:00Z") } } };
  assert.equal(plain(render(sameDay, { now })), "5h 7% (reset 23:55)", "รีเซ็ตวันเดียวกันแสดงแค่เวลา");
});

test("โฟลเดอร์ไม่มี git แสดงแค่ /<โฟลเดอร์>", () => {
  assert.equal(plain(render({ workspace: { current_dir: "C:/w/My Work" } }, { now })), "/My Work");
});

test("context: ไม่มีขนาดหน้าต่างแสดงแค่ % · หน้าต่าง 1M แสดงเป็น M", () => {
  assert.equal(plain(render({ context_window: { used_percentage: 10 } }, { now })), "context 10%");
  assert.equal(plain(render({ context_window: { used_percentage: 25, context_window_size: 1000000 } }, { now })), "context 25% (250k/1M)");
});

test("โควตา ≥ 90% เป็นสีแดง · 70–89% เหลือง", () => {
  assert.match(render(input, { now }), /\x1b\[31mweek 96%/);
  const mid = { ...input, rate_limits: { five_hour: { used_percentage: 75 } } };
  assert.match(render(mid, { now }), /\x1b\[33m5h 75%\x1b\[0m/);
});

test("ไม่มีข้อมูล = ไม่ล้ม · เวลารีเซ็ตที่ผ่านไปแล้วไม่แสดง", () => {
  assert.equal(render({}, { now }), "");
  const old = { rate_limits: { five_hour: { used_percentage: 5, resets_at: sec("2026-11-28T10:00:00Z") } } };
  assert.equal(plain(render(old, { now })), "5h 5%");
});

test("งานเบื้องหลัง: ตัดงานที่ส่งกลับแล้ว แชตอื่น และงานเก่าเกิน 6 ชม.", () => {
  const runs = [run("a"), run("b"), { event: "result", tool_use_id: "b" }, run("c", { session: "ffffffff" }),
    run("d", { ts: "2026-11-28T10:00:00+07:00" }), run("e", { async: false }), run("f"), { event: "result", spawned_id: "sf" }];
  const w = runningWorkers(runs, "0a0d4022", now);
  assert.deepEqual(w.map((x) => x.name), ["งาน a"]);
  assert.equal(w[0].minutes, 12);
  assert.equal(plain(render(input, { now, workers: w }).split("\n")[2]), "background 1: งาน a (12m)");
});

test("งานที่ไม่มี tool_use_id นับแยกกัน ไม่รวมเป็นงานเดียว", () => {
  const w = runningWorkers([run(null, { description: "x" }), run(null, { description: "y" })], "0a0d4022", now);
  assert.deepEqual(w.map((x) => x.name), ["x", "y"]);
});

test("คำสั่ง shell เบื้องหลังแสดงพร้อม $ · จบแล้วหายไป", () => {
  const sh = (id, d) => ({ ts: "2026-11-28T23:30:00+07:00", session: "0a0d4022", event: "shell", tool_use_id: id, description: d, async: true });
  const runs = [run("a"), sh("s1", "วัดฐาน v0"), sh("s2", "build"), { event: "result", tool_use_id: "s2" }];
  const w = runningWorkers(runs, "0a0d4022", now);
  assert.deepEqual(w.map((x) => [x.name, x.role]), [["งาน a", "worker"], ["วัดฐาน v0", "shell"]]);
  assert.equal(plain(render(input, { now, workers: w }).split("\n")[2]), "background 2: งาน a (12m) · $ วัดฐาน v0 (20m)");
});

test("เกิน 3 งานแสดง +N", () => {
  const w = ["a", "b", "c", "d", "e"].map((n) => ({ name: n, minutes: 70 }));
  assert.equal(render(input, { now, workers: w }).split("\n")[2],"background 5: a (1h 10m) · b (1h 10m) · c (1h 10m) +2");
});

test("snapshot มีช่องคงที่ให้ dashboard", () => {
  const s = snapshot(input, { now, workers: [], branch: { name: "main", dirty: false } });
  assert.deepEqual(Object.keys(s), ["ts", "session", "project", "branch", "model", "effort", "context_pct", "context_tokens", "context_size", "five_hour", "week", "cost_usd", "duration_min", "lines_added", "lines_removed", "workers"]);
  assert.equal(s.session, "0a0d4022");
  assert.equal(s.project, "Quanton");                       // ชื่อโฟลเดอร์ ไม่ใช่ path เต็ม
  assert.deepEqual(s.week, { used: 96, reset: "2026-11-28T20:00:00.000Z" });
  assert.equal(s.duration_min, 30);
  assert.equal(snapshot({}, { now }).five_hour, null);
});

test("log จดไม่เกินนาทีละครั้งต่อแชต และปิดได้ด้วยโมดูล log", () => {
  const team = mkdtempSync(join(tmpdir(), "sl-test-"));
  try {
    const s = snapshot(input, { now });
    assert.equal(writeLog(team, s, now), true);
    assert.equal(writeLog(team, s, now + 30000), false);
    assert.equal(writeLog(team, { ...s, session: "other" }, now + 30000), true);
    assert.equal(writeLog(team, s, now + 61000), true);
    const lines = readFileSync(join(team, "log", localDay(now), LOG_FILE), "utf8").trim().split("\n");
    assert.equal(lines.length, 3);
    assert.equal(JSON.parse(lines[0]).context_pct, 34.4);
    writeFileSync(join(team, "config.json"), JSON.stringify({ modules: { log: false } }));
    assert.equal(writeLog(team, s, now + 999999), false);
  } finally { rmSync(team, { recursive: true, force: true }); }
});

test("โฟลเดอร์ทีม: มี .claude/superuser ใช้ของโปรเจกต์ · ไม่มีใช้ของกลาง", () => {
  const home = mkdtempSync(join(tmpdir(), "sl-home-")), proj = join(home, "p");
  try {
    mkdirSync(join(proj, ".claude", "superuser"), { recursive: true });
    assert.equal(teamDirFor(proj, home), join(proj, ".claude", "superuser"));
    assert.equal(teamDirFor(join(home, "none"), home), join(home, ".claude", "superuser"));
    assert.equal(teamDirFor(home, home), join(home, ".claude", "superuser"));
    assert.ok(!existsSync(join(home, ".claude")));
  } finally { rmSync(home, { recursive: true, force: true }); }
});

// ── token ในหน้าต่างโควตา (D74) ─────────────────────────────
const { windowTokens, scan, stateFileFor, SCAN_EVERY_MS } = await import("./lib/window-tokens.mjs");

test("token: แยกไฟล์สถานะต่อโฟลเดอร์ projects · บันทึกไม่ได้ยังแสดงผลและไม่ทิ้งไฟล์ชั่วคราว", () => {
  assert.notEqual(stateFileFor("C:/a/.claude/projects"), stateFileFor("C:/b/.claude/projects"));
  const root = mkdtempSync(join(tmpdir(), "sl-tok-")), projects = join(root, "projects"), lead = join(projects, "p1", "s.jsonl");
  try {
    mkdirSync(join(projects, "p1"), { recursive: true });
    writeFileSync(lead, reply("a1", 5, { output_tokens: 3 }) + "\n");
    const blocked = join(root, "state-is-a-folder");
    mkdirSync(blocked);
    const live = { transcript_path: lead, rate_limits: { five_hour: { used_percentage: 20, resets_at: (now + 3600000) / 1000 } } };
    assert.deepEqual(windowTokens(live, { now, stateFile: blocked }), { five_hour: 3, seven_day: null });
    assert.deepEqual(readdirSync(root).sort(), ["projects", "state-is-a-folder"]);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
const reply = (id, minutesAgo, usage) => JSON.stringify({ type: "assistant", timestamp: new Date(now - minutesAgo * 60000).toISOString(), message: { id, usage } });

test("token: % ≥ 10 แสดง ~ใช้แล้ว/~ทั้งหมด · % < 10 แสดงแค่ ~ใช้แล้ว · ยังอ่านไม่ครบไม่แสดง", () => {
  const out = plain(render(input, { now, tokens: { five_hour: 1200000, seven_day: 95000000 } }));
  assert.match(out, /5h 7% \(~1\.2M, reset Sun\. 03:50\) · week 96% \(~95M\/~99M, reset Sun\. 03:00\)$/);
  assert.match(plain(render(input, { now, tokens: { five_hour: null, seven_day: null } })), /5h 7% \(reset Sun\. 03:50\)/);
});

test("token: % < 10 ใช้ยอดทั้งหมดที่จำไว้ · % ถึงเกณฑ์ใช้ค่าที่หารสดและส่งให้จำ", () => {
  const out = plain(render(input, { now, tokens: { five_hour: 1400000, seven_day: 95000000 }, savedTotals: { five_hour: 17500000, seven_day: 1 } }));
  assert.match(out, /5h 7% \(~1\.4M\/~17\.5M, reset Sun\. 03:50\) · week 96% \(~95M\/~99M, reset/, "week ถึงเกณฑ์ ใช้ค่าสดไม่ใช่ค่าที่จำ");
  assert.deepEqual(reliableTotals(input, { five_hour: 1400000, seven_day: 96000000 }), { seven_day: 100000000 }, "5h 7% ยังไม่จำ");
  assert.deepEqual(reliableTotals({}, { five_hour: 1 }), {});
});

test("จำยอดทั้งหมด: ไฟล์เป็น null หรือเสียถือว่ายังไม่จำ · แยกตามบัญชี · ค่าเดิมไม่เขียนซ้ำ", () => {
  const d = mkdtempSync(join(tmpdir(), "sl-totals-")), f = join(d, "window-totals.json");
  try {
    for (const bad of ["null", "[1]", "{oops", "\"abc\""]) {
      writeFileSync(f, bad);
      assert.deepEqual(rememberTotals(f, "a", {}), {}, `ไฟล์ ${bad}`);
    }
    const t0 = Date.parse("2026-12-05T10:00:00Z");
    assert.deepEqual(rememberTotals(f, "a", { five_hour: 100 }, t0), { five_hour: 100 });
    rememberTotals(f, "b", { five_hour: 7 }, t0);
    assert.deepEqual(JSON.parse(readFileSync(f, "utf8")), { a: { five_hour: { total: 100, at: t0 } }, b: { five_hour: { total: 7, at: t0 } } });
    assert.deepEqual(rememberTotals(f, "a", { five_hour: 40 }, t0 + 1000), { five_hour: 100 }, "ค่าต่ำกว่า (นับ token ไม่ครบ) ไม่ทับค่าสูงสุด");
    assert.deepEqual(rememberTotals(f, "a", { five_hour: 120 }, t0 + 2000), { five_hour: 120 }, "ค่าสูงกว่า ทับ");
    assert.deepEqual(rememberTotals(f, "a", { five_hour: 50 }, t0 + 2000 + TOTALS_KEEP_MS), { five_hour: 50 }, "เกิน 7 วัน เริ่มจำใหม่");
    writeFileSync(f, JSON.stringify({ a: { five_hour: 100 } }));
    assert.deepEqual(rememberTotals(f, "a", {}, t0), {}, "รูปแบบเก่า (ตัวเลขล้วน) ถือว่ายังไม่จำ");
    writeFileSync(f, JSON.stringify({ a: { five_hour: { total: 100, at: t0 } } }) + " ");
    rememberTotals(f, "a", { five_hour: 90 }, t0 + 1000);
    assert.ok(readFileSync(f, "utf8").endsWith(" "), "ไม่มีค่าใหม่ที่สูงกว่า ไม่เขียนไฟล์");
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("token: ผลหารสดต่ำกว่ายอดสูงสุดที่จำไว้ แสดงยอดที่จำไว้", () => {
  const busy = { ...input, rate_limits: { five_hour: { used_percentage: 40 } } };
  assert.match(plain(render(busy, { now, tokens: { five_hour: 1600000 }, savedTotals: { five_hour: 14600000 } })), /5h 40% \(~1\.6M\/~14\.6M\)/);
  assert.match(plain(render(busy, { now, tokens: { five_hour: 8000000 }, savedTotals: { five_hour: 14600000 } })), /5h 40% \(~8M\/~20M\)/, "ผลหารสดสูงกว่า ใช้ผลหารสด");
});

test("token: นับ input + output + cache write ครั้งเดียวต่อข้อความ รวมไฟล์ลูกทีม · อ่านต่อจาก byte เดิม", () => {
  const root = mkdtempSync(join(tmpdir(), "sl-tok-")), projects = join(root, "projects"), lead = join(projects, "p1", "s1.jsonl");
  const stateFile = join(root, "state.json");
  try {
    mkdirSync(join(projects, "p1", "s1", "subagents"), { recursive: true });
    const big = { input_tokens: 100, output_tokens: 50, cache_creation_input_tokens: 1000, cache_read_input_tokens: 999999 };
    writeFileSync(lead, [reply("a1", 50, big), reply("a1", 50, big), JSON.stringify({ type: "user", message: { content: "hi" } }), reply("a2", 360, { input_tokens: 10 })].join("\n") + "\n");
    writeFileSync(join(projects, "p1", "s1", "subagents", "agent-x.jsonl"), reply("b1", 30, { output_tokens: 5 }) + "\n");
    const live = { transcript_path: lead, rate_limits: { five_hour: { used_percentage: 20, resets_at: (now + 4 * 3600000) / 1000 }, seven_day: { used_percentage: 50, resets_at: (now + 86400000) / 1000 } } };
    assert.deepEqual(windowTokens(live, { now, stateFile }), { five_hour: 1155, seven_day: 1165 });
    writeFileSync(lead, reply("a3", 10, { output_tokens: 7 }) + "\n", { flag: "a" });
    assert.deepEqual(windowTokens(live, { now: now + 1000, stateFile }), { five_hour: 1155, seven_day: 1165 }, "ยังไม่ถึงรอบสแกนใหม่ ใช้ผลเดิม");
    assert.deepEqual(windowTokens(live, { now: now + SCAN_EVERY_MS, stateFile }), { five_hour: 1162, seven_day: 1172 });
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("token: อ่านเกินงบต่อรอบ → ยังไม่ครบ แสดง null · รอบถัดไปอ่านต่อจนครบ", () => {
  const root = mkdtempSync(join(tmpdir(), "sl-tok-")), projects = join(root, "projects");
  try {
    mkdirSync(join(projects, "p1"), { recursive: true });
    writeFileSync(join(projects, "p1", "s.jsonl"), [reply("a1", 5, { output_tokens: 3 }), reply("a2", 5, { output_tokens: 4 })].join("\n") + "\n");
    const first = scan({}, projects, { now, budget: 10 });
    assert.equal(first.isComplete, false);
    const second = scan(first, projects, { now });
    assert.equal(second.isComplete, true);
    assert.equal(Object.values(second.slots).reduce((a, b) => a + b, 0), 4, "บรรทัดที่ถูกตัดครึ่งข้ามไป บรรทัดถัดไปยังนับ");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("จำยอดทั้งหมด: เวลาในอนาคตถือว่าใช้ไม่ได้ · token 0 ไม่นับเป็นยอดทั้งหมด", () => {
  const d = mkdtempSync(join(tmpdir(), "sl-totals2-")), f = join(d, "window-totals.json"), t0 = Date.parse("2026-12-05T10:00:00Z");
  try {
    writeFileSync(f, JSON.stringify({ a: { five_hour: { total: 999, at: 1e18 } } }));
    assert.deepEqual(rememberTotals(f, "a", {}, t0), {});
    assert.deepEqual(reliableTotals({ rate_limits: { five_hour: { used_percentage: 40 } } }, { five_hour: 0 }), {});
  } finally { rmSync(d, { recursive: true, force: true }); }
});
