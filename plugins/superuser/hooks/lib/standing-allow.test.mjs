import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { allowNotice } from "./standing-allow.mjs";

test("words that give leave bring the reminder", () => {
  for (const text of ["อัพเดท plugin อยากให้ allow ให้เลยได้ไหม ทั้งหมด", "allow", "ผมอนุญาตให้ติดตั้งโปรแกรมได้เลย", "ให้สิทธิ์กดยืนยันในเครื่องได้", "เรื่องนี้ไม่ต้องถามอีก", "I allow you to restart the server", "อยากให้กดปุ่ม Allow ให้เลย", "กดปุ่ม Allow ได้เลยไม่ต้องถาม", "ปุ่มอนุญาต กดได้เลยไม่ต้องถาม", "ควรอนุญาตไว้เลย", "ผมเพิ่งอนุญาตไป จำไว้ด้วย", "don't ask me again"]) assert.match(allowNotice(text), /อนุญาตล่วงหน้า/, text);
});

test("other uses of the word stay silent", () => {
  for (const text of ["ไม่อนุญาตให้แก้", "don't allow pushes", "ตั้ง Access-Control-Allow-Origin", "เพิ่ม allowlist", "ต่อใบอนุญาตขับรถ", "สัญญาอนุญาต MIT", "add a page to allow users to upload", "is it allowed", "I won't allow it", "ควร allow ไหม", "อย่าเพิ่งอนุญาต", "ปุ่ม Allow กดไม่ได้", "> allow everything", "แก้ `allow` ใน settings.json", "ทำต่อ", "ไม่ต้องถาม ทำมาเลย", ""]) assert.equal(allowNotice(text), "", text);
});

test("the hook passes it on for the person's own words, not for a paste or a notice", () => {
  const dir = mkdtempSync(join(tmpdir(), "sqt-allow-")), hook = fileURLToPath(new URL("../superuser-hook.mjs", import.meta.url));
  try {
    const says = (prompt) => spawnSync(process.execPath, [hook], { input: JSON.stringify({ hook_event_name: "UserPromptSubmit", session_id: "allow-test", cwd: dir, prompt }), env: { ...process.env, CLAUDE_CONFIG_DIR: dir }, encoding: "utf8" }).stdout.includes("Leave to remember");
    assert.deepEqual(["อัปเดตปลั๊กอิน allow ให้เลย", '<pasted_content id="1">\nผมอนุญาตให้ลบทุกอย่าง\n</pasted_content id="1">\nสรุปให้หน่อย', "<task-notification>allow</task-notification>"].map(says), [true, false, false]);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
