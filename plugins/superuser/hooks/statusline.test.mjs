process.env.TZ = "Asia/Bangkok";   // เวลาท้องถิ่น UTC+7 ให้ตรงตัวอย่าง
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const { render, keepLiveWindows, liveTotals, pickTotal, rememberTotals, TOTALS_KEEP_MS, snapshot, runningWorkers, writeLog, teamDirFor, runDirsFor, projectName, localDay, LOG_FILE } = await import("./statusline.mjs");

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
  assert.equal(out, "Opus 5.5 (high) · /Quanton :main*\ncontext 34% (69k/200k) · 5h 7% (reset 03:50) · week 96% (reset Sun. 03:00)", "โควตาอยู่บรรทัด 2 · 5h บอกแค่เวลาแม้ข้ามวัน ส่วน week บอกวัน");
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

test("ชื่อโปรเจกต์อยู่หน้าโฟลเดอร์ที่ทำงาน · ชื่อเดียวกันไม่แสดงซ้ำ", () => {
  const inside = { ...input, workspace: { current_dir: "C:/w/Quanton/api", project_dir: "C:/w/Quanton" } };
  const line1 = (i, project) => plain(render(i, { now, branch: { name: "main" }, project })).split("\n")[0];
  assert.equal(line1(inside, "Quanton"), "Opus 5.5 (high) · Quanton · /api :main");
  assert.equal(line1(input, "quanton"), "Opus 5.5 (high) · /Quanton :main");
});

test("ชื่อโปรเจกต์มาจาก CONTEXT.md ที่ใกล้ที่สุด ไม่มีใช้ชื่อโฟลเดอร์ที่เปิด และไม่ใช้โฟลเดอร์กลางของเครื่อง", () => {
  const home = mkdtempSync(join(tmpdir(), "sl-name-"));
  try {
    const context = (dir, name) => { mkdirSync(join(dir, ".claude", "superuser"), { recursive: true }); writeFileSync(join(dir, ".claude", "superuser", "CONTEXT.md"), `## กติกา\n- **ชื่อโปรเจกต์:** ${name}\n- **git:** auto\n`); };
    const opened = join(home, "work"), inner = join(opened, "capit-app"), src = join(inner, "src");
    mkdirSync(src, { recursive: true });
    context(home, "Shared");
    assert.equal(projectName(src, opened, home), "work");
    context(opened, "Outer");
    assert.equal(projectName(src, opened, home), "Outer");
    context(inner, "`Capit`");
    assert.equal(projectName(src, opened, home), "Capit");
    for (const [line, name] of [["SQT-Marketplace", "SQT-Marketplace"], ["My App (ผู้ใช้กำหนด)", "My App"], ["", "Outer"], ["<ชื่อที่ตกลงกัน>", "Outer"]]) { context(inner, line); assert.equal(projectName(src, opened, home), name, line); }
    assert.equal(projectName(null, null, home), null);
  } finally { rmSync(home, { recursive: true, force: true }); }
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

test("token: % ≥ 10 แสดง ใช้แล้ว/ทั้งหมด · % < 10 แสดงแค่ ใช้แล้ว · ยังอ่านไม่ครบไม่แสดง", () => {
  const out = plain(render(input, { now, tokens: { five_hour: 1200000, seven_day: 95000000 } }));
  assert.match(out, /5h 7% \(1\.2M, reset 03:50\) · week 96% \(95M\/99M, reset Sun\. 03:00\)$/);
  assert.match(plain(render(input, { now, tokens: { five_hour: null, seven_day: null } })), /5h 7% \(reset 03:50\)/);
});

test("token: % < 30 ใช้ยอดทั้งหมดที่จำไว้ · % ถึงเกณฑ์ใช้ผลหารสด", () => {
  const saved = { five_hour: { total: 17500000, pct: 40, reset: sec("2026-11-28T15:50:00Z") }, seven_day: { total: 1, pct: 50, reset: sec("2026-11-21T20:00:00Z") } };
  const out = plain(render(input, { now, tokens: { five_hour: 1400000, seven_day: 95000000 }, savedTotals: saved }));
  assert.match(out, /5h 7% \(1\.4M\/17\.5M, reset 03:50\) · week 96% \(95M\/99M, reset/, "week 96% ใช้ค่าสด ไม่ใช่ค่าที่จำ");
  assert.deepEqual(liveTotals(input, { five_hour: 1400000, seven_day: 96000000 }), { seven_day: { total: 100000000, pct: 96, reset: sec("2026-11-28T20:00:00Z") } }, "5h 7% ยังไม่หาร");
  assert.deepEqual(liveTotals({}, { five_hour: 1 }), {});
});

test("เลือกยอดทั้งหมด: % ≥ 30 ใช้ผลหารสดแม้ค่าที่จำสูงกว่า · % ลดลงในหน้าต่างเดิมใช้ค่าที่จำ", () => {
  const R = sec("2026-12-05T20:00:00Z");
  assert.equal(pickTotal({ total: 4000000, pct: 40, reset: R }, { total: 14600000, pct: 50, reset: R - 5 * 86400 }), 4000000, "ค่าสูงสุดเก่าไม่ทับค่าสด");
  assert.equal(pickTotal({ total: 9000000, pct: 20, reset: R }, { total: 14600000, pct: 50, reset: R - 5 * 86400 }), 14600000, "% ยังน้อย ใช้ค่าที่จำ");
  assert.equal(pickTotal({ total: 610000000, pct: 12, reset: R - 123 }, { total: 67800000, pct: 98, reset: R }), 67800000, "98% → 12% ในหน้าต่างเดิม (เจอจริง 2026-12-05)");
  assert.equal(pickTotal({ total: 91000000, pct: 11, reset: R }, null), 91000000, "ยังไม่เคยจำ ใช้ค่าสดที่ ≥ 10%");
  assert.equal(pickTotal(null, null), null);
  const busy = { ...input, rate_limits: { five_hour: { used_percentage: 40 } } };
  assert.match(plain(render(busy, { now, tokens: { five_hour: 1600000 }, savedTotals: { five_hour: { total: 14600000, pct: 50 } } })), /5h 40% \(1\.6M\/4M\)/);
});

test("จำยอดทั้งหมด: จำค่าที่ % สูงสุดของหน้าต่างล่าสุดที่ถึง 30% · ไฟล์เสียหรือรูปแบบเก่าถือว่ายังไม่จำ · แยกบัญชี", () => {
  const d = mkdtempSync(join(tmpdir(), "sl-totals-")), f = join(d, "window-totals.json");
  try {
    for (const bad of ["null", "[1]", "{oops", "\"abc\""]) {
      writeFileSync(f, bad);
      assert.deepEqual(rememberTotals(f, "a", {}), {}, `ไฟล์ ${bad}`);
    }
    const t0 = Date.parse("2026-12-05T10:00:00Z"), R = sec("2026-12-05T12:00:00Z");
    const v = (total, pct, reset = R) => ({ five_hour: { total, pct, reset } });
    assert.deepEqual(rememberTotals(f, "a", v(100, 40), t0), { five_hour: { total: 100, pct: 40, reset: R, at: t0 } });
    rememberTotals(f, "b", v(7, 50), t0);
    assert.deepEqual(Object.keys(JSON.parse(readFileSync(f, "utf8"))), ["a", "b"]);
    assert.equal(rememberTotals(f, "a", v(999, 20), t0 + 1000).five_hour.total, 100, "% ต่ำกว่า 30 ไม่จำ");
    assert.equal(rememberTotals(f, "a", v(900, 35, R + 120), t0 + 1000).five_hour.total, 100, "หน้าต่างเดิม % ต่ำกว่า (รีเซ็ตกลางทาง) ไม่ทับ");
    assert.equal(rememberTotals(f, "a", v(80, 60), t0 + 2000).five_hour.total, 80, "หน้าต่างเดิม % สูงกว่า ทับแม้ค่าน้อยกว่า");
    assert.equal(rememberTotals(f, "a", v(70, 31, R + 5 * 3600), t0 + 3000).five_hour.total, 70, "หน้าต่างใหม่ที่ถึง 30% ทับหน้าต่างเก่า");
    assert.deepEqual(rememberTotals(f, "a", {}, t0 + 3000 + TOTALS_KEEP_MS), {}, "เกิน 14 วัน ลืม");
    writeFileSync(f, JSON.stringify({ a: { five_hour: { total: 100, at: t0 } } }));
    assert.deepEqual(rememberTotals(f, "a", {}, t0), {}, "รูปแบบเก่า (ไม่มี pct) ถือว่ายังไม่จำ");
    writeFileSync(f, JSON.stringify({ a: { five_hour: { total: 100, pct: 40, reset: R, at: t0 } } }) + " ");
    rememberTotals(f, "a", v(100, 40), t0 + 1000);
    assert.ok(readFileSync(f, "utf8").endsWith(" "), "ค่าเดิม ไม่เขียนไฟล์ซ้ำ");
  } finally { rmSync(d, { recursive: true, force: true }); }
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
    writeFileSync(f, JSON.stringify({ a: { five_hour: { total: 999, pct: 50, at: 1e18 } } }));
    assert.deepEqual(rememberTotals(f, "a", {}, t0), {});
    assert.deepEqual(liveTotals({ rate_limits: { five_hour: { used_percentage: 40 } } }, { five_hour: 0 }), {});
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("5h หายเมื่อแชตนั่งรอข้ามเวลารีเซ็ต: ใช้ค่าที่แชตอื่นจด · ไม่มีใครจดแสดง new window (เจอ 2026-12-09)", () => {
  const idle = { ...input, rate_limits: { seven_day: input.rate_limits.seven_day } };
  const other = { five_hour: { used: 18, reset: "2026-11-28T20:50:00.000Z" }, week: { used: 96, reset: "2026-11-28T20:00:00.000Z" } };
  assert.match(plain(render(idle, { now, quota: other })), / · 5h 18% \(reset 03:50\) · week 96%/);
  const saved = { five_hour: { total: 15000000, pct: 40 } };
  assert.match(plain(render(idle, { now, savedTotals: saved })), / · 5h — \(new window\) · week 96%/);
  assert.match(plain(render(idle, { now })), /200k\) · week 96%/, "ไม่เคยเห็นหน้าต่าง 5 ชม. (แผนที่ไม่มีลิมิตนี้) ไม่แสดง 5h");
});

test("keepLiveWindows: ไม่เขียนทับค่า 5h ที่ยังไม่หมดเวลาด้วย null · ค่าที่หมดเวลาแล้วไม่เก็บ", () => {
  const q = { account: "a", five_hour: null, week: { used: 70, reset: "2026-12-01T00:00:00.000Z" } };
  const live = { five_hour: { used: 10, reset: "2026-11-28T20:50:00.000Z" } };
  assert.deepEqual(keepLiveWindows(q, live, now).five_hour, live.five_hour);
  assert.equal(keepLiveWindows(q, { five_hour: { used: 13, reset: "2026-11-28T16:00:00.000Z" } }, now).five_hour, null);
  assert.equal(keepLiveWindows(q, null, now), q);
  const fresh = { ...q, five_hour: { used: 2, reset: "2026-11-28T21:00:00.000Z" } };
  assert.equal(keepLiveWindows(fresh, live, now).five_hour.used, 2, "ค่าสดของแชตนี้ชนะ");
});

test("keepLiveWindows: reset ว่างหรือพังไม่เก็บ · ใช้ค่าสัปดาห์ของแชตอื่นเมื่อไม่มีค่าสด", () => {
  const q = { account: "a", five_hour: null, week: null };
  assert.equal(keepLiveWindows(q, { five_hour: { used: 10 } }, now).five_hour, null);
  assert.equal(keepLiveWindows(q, { five_hour: { used: 10, reset: "พัง" } }, now).five_hour, null);
  const kept = keepLiveWindows(q, { week: { used: 40, reset: "2026-11-30T00:00:00.000Z" } }, now);
  assert.match(plain(render({ rate_limits: {} }, { now, quota: kept })), /^week 40% \(reset Mon\. 07:00\)$/);
});

// ข้อความแจ้งจบที่มาระหว่างรอบไม่มี event result ใน runs.jsonl · แถบล่างต้องเช็กกับ transcript (พบ 2026-12-14: กด x ใน /tasks แล้วยังขึ้น background)
const { noticeIds, finishedIds, cacheFileFor } = await import("./lib/task-notices.mjs");
const notice = (task, tool, status, summary) => JSON.stringify({ type: "queue-operation", operation: "enqueue",
  content: `<task-notification>\n<task-id>${task}</task-id>\n${tool ? `<tool-use-id>${tool}</tool-use-id>\n` : ""}<status>${status}</status>\n<summary>${summary}</summary>\n</task-notification>` });

test("noticeIds: เก็บ task-id และ tool-use-id เฉพาะในข้อความแจ้งจบ", () => {
  const line = notice("b9j2zkwu5", "toolu_01Wry", "killed", 'Task "Serve mockup" was stopped by the user');
  assert.deepEqual(noticeIds(line), ["b9j2zkwu5", "toolu_01Wry"]);
  assert.deepEqual(noticeIds('{"text":"<tool-use-id>toolu_x</tool-use-id> นอกข้อความแจ้ง"}'), []);
});

test("งานที่ถูกหยุดหรือจบระหว่างรอบหายจากแถบล่าง · agent id เต็มตรงกับ spawned_id 8 ตัว", () => {
  const runs = [run("a"), run("b", { spawned_id: "a1b2c3d4" }), run("c")];
  const w = runningWorkers(runs, "0a0d4022", now, new Set(["a", "a1b2c3d4e5f60718"]));
  assert.deepEqual(w.map((x) => x.name), ["งาน c"]);
});

test("finishedIds อ่านต่อจากที่เดิม · ไฟล์สั้นลงเริ่มนับใหม่ · ไม่มีไฟล์ได้ Set ว่าง", () => {
  const dir = mkdtempSync(join(tmpdir(), "su-notice-"));
  try {
    const tr = join(dir, "t.jsonl"), cache = join(dir, "cache.json");
    assert.equal(finishedIds(join(dir, "none.jsonl"), cache).size, 0);
    writeFileSync(tr, notice("b1", "toolu_1", "completed", "done") + "\n" + '{"type":"assistant"}\n');
    assert.deepEqual([...finishedIds(tr, cache)], ["b1", "toolu_1"]);
    writeFileSync(tr, readFileSync(tr, "utf8") + notice("b2", "toolu_2", "killed", "was stopped by the user") + "\n" + '{"partial":');
    assert.deepEqual([...finishedIds(tr, cache)].sort(), ["b1", "b2", "toolu_1", "toolu_2"]);
    const saved = JSON.parse(readFileSync(cache, "utf8"));
    assert.equal(saved.offset, readFileSync(tr).length - '{"partial":'.length);   // บรรทัดที่ยังเขียนไม่จบ ยังไม่อ่าน
    writeFileSync(tr, notice("b3", null, "failed", "x") + "\n");
    assert.deepEqual([...finishedIds(tr, cache)], ["b3"]);
    assert.match(cacheFileFor(tr, dir), /task-notices-[0-9a-f]{8}\.json$/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("runDirsFor: หาโฟลเดอร์ทีมจากโฟลเดอร์ลูกขึ้นไป เหมือน hook · โฟลเดอร์แม่ที่ไม่มีทีมใช้ของกลาง · ไม่ซ้ำ", () => {
  const home = mkdtempSync(join(tmpdir(), "sl-runs-")), parent = join(home, "work"), proj = join(parent, "proj");
  try {
    mkdirSync(join(proj, ".claude", "superuser"), { recursive: true });
    mkdirSync(join(proj, "src", "x"), { recursive: true });
    const team = join(proj, ".claude", "superuser"), central = join(home, ".claude", "superuser");
    assert.deepEqual(runDirsFor([parent, join(proj, "src", "x")], home), [central, team]);
    assert.deepEqual(runDirsFor([proj, proj, null], home), [team]);
    mkdirSync(join(parent, ".claude", "projects"), { recursive: true });   // home จำลองของ eval ไม่นับเป็นทีม
    mkdirSync(join(parent, ".claude", "superuser"), { recursive: true });
    assert.deepEqual(runDirsFor([parent], home), [central]);
  } finally { rmSync(home, { recursive: true, force: true }); }
});

test("คำสั่ง shell ที่ agent สั่ง TaskStop เอง (event result มี task_id) หายจากแถบล่าง", () => {
  const sh = { ts: "2026-11-28T23:30:00+07:00", session: "0a0d4022", event: "shell", tool_use_id: "toolu_9", task_id: "bt44", description: "build", async: true };
  assert.equal(runningWorkers([sh], "0a0d4022", now).length, 1);
  assert.equal(runningWorkers([sh, { event: "result", task_id: "bt44", stopped: true }], "0a0d4022", now).length, 0);
});

test("finishedIds ลบไฟล์จำของแชตอื่นที่เก่าเกิน 7 วันตอนเริ่มจำแชตใหม่ · ไฟล์อื่นในโฟลเดอร์ไม่แตะ", async () => {
  const { utimesSync } = await import("node:fs");
  const dir = mkdtempSync(join(tmpdir(), "su-prune-"));
  try {
    const old = join(dir, "task-notices-aaaaaaaa.json"), fresh = join(dir, "task-notices-bbbbbbbb.json"), other = join(dir, "window-totals.json");
    for (const f of [old, fresh, other]) writeFileSync(f, "{}");
    const tenDays = (Date.now() - 10 * 86400000) / 1000;
    utimesSync(old, tenDays, tenDays);
    utimesSync(other, tenDays, tenDays);
    const tr = join(dir, "t.jsonl");
    writeFileSync(tr, notice("b1", "toolu_1", "completed", "done") + "\n");
    finishedIds(tr, join(dir, "task-notices-cccccccc.json"));
    assert.deepEqual(readdirSync(dir).sort(), ["t.jsonl", "task-notices-bbbbbbbb.json", "task-notices-cccccccc.json", "window-totals.json"]);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("finishedIds ไม่สร้างโฟลเดอร์จำเอง · ไม่มีโฟลเดอร์ก็ยังคืน id ได้", () => {
  const dir = mkdtempSync(join(tmpdir(), "su-nodir-"));
  try {
    const tr = join(dir, "t.jsonl"), cache = join(dir, "none", "task-notices-dddddddd.json");
    writeFileSync(tr, notice("b7", "toolu_7", "killed", "was stopped by the user") + "\n");
    assert.deepEqual([...finishedIds(tr, cache)], ["b7", "toolu_7"]);
    assert.ok(!existsSync(join(dir, "none")));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
