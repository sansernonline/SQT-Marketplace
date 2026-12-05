import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const { install, mergeKeybindings } = await import("./install-keybindings.mjs");

const quiet = () => {};
const withDir = (fn) => { const d = mkdtempSync(join(tmpdir(), "kb-inst-")); try { fn(d); } finally { rmSync(d, { recursive: true, force: true }); } };
const read = (d) => JSON.parse(readFileSync(join(d, "keybindings.json"), "utf8"));
const chat = (c) => c.bindings.find((b) => b.context === "Chat").bindings;
const backups = (d) => readdirSync(d).filter((f) => f.startsWith("keybindings.json.bak-")).length;

test("ไม่มีไฟล์เลย: สร้างให้ และปิด Esc ในบล็อก Chat", () => withDir((d) => {
  assert.equal(install({ configDir: d, log: quiet }).action, "added");
  const c = read(d);
  assert.equal(chat(c).escape, null);
  assert.ok(c.$schema);
  assert.equal(backups(d), 0);
}));

test("มีปุ่มเดิม: รวมเข้าไป ไม่ลบของเดิม และสำรองก่อน", () => withDir((d) => {
  writeFileSync(join(d, "keybindings.json"), JSON.stringify({ bindings: [
    { context: "Chat", bindings: { "ctrl+s": null } },
    { context: "Confirmation", bindings: { y: "confirm:yes" } },
  ] }));
  assert.equal(install({ configDir: d, log: quiet }).action, "added");
  const c = read(d);
  assert.equal(chat(c)["ctrl+s"], null);
  assert.equal(chat(c).escape, null);
  assert.equal(c.bindings.find((b) => b.context === "Confirmation").bindings.y, "confirm:yes");
  assert.equal(c.bindings.filter((b) => b.context === "Chat").length, 1);
  assert.equal(backups(d), 1);
}));

test("รันซ้ำ = ไม่แก้ ไม่สำรองเพิ่ม", () => withDir((d) => {
  install({ configDir: d, log: quiet });
  assert.equal(install({ configDir: d, log: quiet }).action, "same");
  assert.equal(backups(d), 0);
}));

test("ผู้ใช้ผูก Esc ไว้เองแล้ว: ไม่แตะ", () => {
  const own = { bindings: [{ context: "Chat", bindings: { Escape: "chat:stash" } }] };
  const r = mergeKeybindings(own);
  assert.equal(r.action, "skipped");
  assert.equal(r.config, own);
});

test("ไฟล์เสียหรือไม่ใช่ object = ไม่แตะ", () => withDir((d) => {
  for (const bad of ["{ broken", "null", "[]", '"x"']) {
    writeFileSync(join(d, "keybindings.json"), bad);
    assert.equal(install({ configDir: d, log: quiet }).action, "invalid");
    assert.equal(readFileSync(join(d, "keybindings.json"), "utf8"), bad);
  }
}));

test("ไฟล์ขึ้นต้นด้วย BOM อ่านได้ และไม่เหลือไฟล์ชั่วคราว", () => withDir((d) => {
  writeFileSync(join(d, "keybindings.json"), "﻿" + JSON.stringify({ bindings: [] }));
  assert.equal(install({ configDir: d, log: quiet }).action, "added");
  assert.equal(chat(read(d)).escape, null);
  assert.equal(readdirSync(d).filter((f) => f.endsWith(".tmp")).length, 0);
}));
