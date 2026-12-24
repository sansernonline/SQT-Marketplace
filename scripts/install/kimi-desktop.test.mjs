import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { findKimiDesktop, installIntoKimiDesktop, isKimiDesktopRunning } from "./kimi-desktop.mjs";

test("หา Kimi desktop เจอเมื่อมีทั้งตัวแอปและโฟลเดอร์ข้อมูลบน Windows เท่านั้น", () => {
  const homeDir = mkdtempSync(join(tmpdir(), "kimi-find-"));
  try {
    const bundle = join(homeDir, "AppData/Local/Programs/Kimi/resources/resources/daimon-bundle.tar.gz");
    mkdirSync(dirname(bundle), { recursive: true });
    writeFileSync(bundle, "");
    assert.equal(findKimiDesktop({ homeDir, env: {}, platform: "win32" }), null);
    mkdirSync(join(homeDir, "AppData/Roaming/kimi-desktop/daimon-share"), { recursive: true });
    assert.ok(findKimiDesktop({ homeDir, env: {}, platform: "win32" }).pluginHome.endsWith(join("kimi-code", "home")));
    assert.equal(findKimiDesktop({ homeDir, env: {}, platform: "darwin" }), null);
  } finally {
    rmSync(homeDir, { recursive: true, force: true });
  }
});

test("ถามรายการโปรแกรมไม่ได้ ให้ถือว่า Kimi เปิดอยู่", () => {
  assert.equal(isKimiDesktopRunning(() => ({ status: 0, stdout: "Kimi.exe   1234 Console" })), true);
  assert.equal(isKimiDesktopRunning(() => ({ status: 0, stdout: "INFO: No tasks are running" })), false);
  assert.equal(isKimiDesktopRunning(() => ({ status: null, stdout: null })), true);
});

test("คืนเฉพาะ plugin ที่ลงสำเร็จ และลบตัวติดตั้งที่แตกไว้", () => {
  let unpacked = "";
  const run = (command, args) => {
    if (command.endsWith("tar.exe")) { unpacked = args[3]; return { status: 0, stdout: "" }; }
    return args[3] === "good" ? { status: 0, stdout: '{ "ok": true }' } : { status: 1, stdout: '{ "ok": false }' };
  };
  const both = installIntoKimiDesktop({ bundle: "b", shareDir: "s" }, ["good", "bad"], { run });
  assert.deepEqual(both.installed, ["good"]);
  assert.match(both.problems.join(), /^bad: .*false/);
  assert.ok(unpacked && !existsSync(unpacked));
  const broken = installIntoKimiDesktop({ bundle: "b", shareDir: "s" }, ["good"], { run: () => ({ status: 1, stdout: "", stderr: "not a gzip file" }) });
  assert.deepEqual(broken.installed, []);
  assert.match(broken.problems.join(), /not a gzip file/);
});
