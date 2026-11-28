import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const { install, mergeSettings, wantedStatusLine } = await import("./install-statusline.mjs");

const quiet = () => {};
const withDir = (fn) => { const d = mkdtempSync(join(tmpdir(), "sl-inst-")); try { fn(d); } finally { rmSync(d, { recursive: true, force: true }); } };
const read = (d) => JSON.parse(readFileSync(join(d, "settings.json"), "utf8"));

test("เครื่องใหม่: คัดลอกตัวเรียก และสร้าง statusLine โดยไม่ลบค่าอื่น", () => withDir((d) => {
  writeFileSync(join(d, "settings.json"), JSON.stringify({ model: "opus" }));
  const r = install({ configDir: d, log: quiet });
  assert.equal(r.action, "added");
  assert.ok(existsSync(join(d, "superuser", "statusline.mjs")));
  const s = read(d);
  assert.equal(s.model, "opus");
  assert.equal(s.statusLine.refreshInterval, 60);
  assert.match(s.statusLine.command, /^node ".*\/superuser\/statusline\.mjs"$/);
  assert.ok(!s.statusLine.command.includes("\\"));
  assert.equal(readdirSync(d).filter((f) => f.startsWith("settings.json.bak-")).length, 1);
}));

test("ไม่มี settings.json เลยก็สร้างให้", () => withDir((d) => {
  assert.equal(install({ configDir: d, log: quiet }).action, "added");
  assert.equal(read(d).statusLine.type, "command");
}));

test("รันซ้ำ = ไม่แก้ ไม่สำรองเพิ่ม", () => withDir((d) => {
  install({ configDir: d, log: quiet });
  assert.equal(install({ configDir: d, log: quiet }).action, "same");
  assert.equal(readdirSync(d).filter((f) => f.startsWith("settings.json.bak-")).length, 0);
}));

test("status line ของคนอื่น: ไม่ทับ เว้นแต่ --force", () => {
  const other = { statusLine: { type: "command", command: "npx ccstatusline" } };
  assert.equal(mergeSettings(other, "/h/.claude/superuser/statusline.mjs").action, "skipped");
  const forced = mergeSettings(other, "/h/.claude/superuser/statusline.mjs", true);
  assert.equal(forced.action, "updated");
  assert.deepEqual(forced.settings.statusLine, wantedStatusLine("/h/.claude/superuser/statusline.mjs"));
});

test("status line เดิมของ superuser (refresh 10 วิ) อัปเดตให้เอง", () => {
  const old = { statusLine: { type: "command", command: 'node "C:/Users/x/.claude/superuser/statusline.mjs"', refreshInterval: 10 } };
  const r = mergeSettings(old, "C:\\Users\\x\\.claude\\superuser\\statusline.mjs");
  assert.equal(r.action, "updated");
  assert.equal(r.settings.statusLine.command, 'node "C:/Users/x/.claude/superuser/statusline.mjs"');
  assert.equal(r.settings.statusLine.refreshInterval, 60);
});

test("settings.json เสีย = ไม่แตะ", () => withDir((d) => {
  writeFileSync(join(d, "settings.json"), "{ broken");
  assert.equal(install({ configDir: d, log: quiet }).action, "invalid");
  assert.equal(readFileSync(join(d, "settings.json"), "utf8"), "{ broken");
  for (const bad of ["null", "[]", '"x"']) {
    writeFileSync(join(d, "settings.json"), bad);
    assert.equal(install({ configDir: d, log: quiet }).action, "invalid");
    assert.equal(readFileSync(join(d, "settings.json"), "utf8"), bad);
  }
}));

test("settings.json ที่ขึ้นต้นด้วย BOM อ่านได้ และไม่เหลือไฟล์ชั่วคราว", () => withDir((d) => {
  writeFileSync(join(d, "settings.json"), "﻿" + JSON.stringify({ model: "opus" }));
  assert.equal(install({ configDir: d, log: quiet }).action, "added");
  assert.equal(read(d).model, "opus");
  assert.equal(readdirSync(d).filter((f) => f.endsWith(".tmp")).length, 0);
}));
