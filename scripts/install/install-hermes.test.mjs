import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { install } from "./install-hermes.mjs";

function sample(t) {
  const root = mkdtempSync(join(tmpdir(), "install-hermes-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const skill = (plugin, name, text) => { const at = join(root, "dist", plugin, "skills", name); mkdirSync(at, { recursive: true }); writeFileSync(join(at, "SKILL.md"), text); };
  skill("e-commerce", "superuser", "shop lead"); skill("e-commerce", "sales-copy", "copy");
  skill("superuser", "superuser", "core lead"); skill("superuser", "handoff", "handoff");
  mkdirSync(join(root, "hermes", "skills", "apple"), { recursive: true });
  return { bundles: join(root, "dist"), home: join(root, "hermes"), target: join(root, "hermes", "skills", "sqt-marketplace") };
}

test("ชื่อซ้ำเหลือตัวเดียว และใช้ superuser ตัวกลาง", (t) => {
  const { bundles, home, target } = sample(t);
  assert.equal(install(bundles, home, ["e-commerce", "superuser"]).count, 3);
  assert.equal(readFileSync(join(target, "superuser", "SKILL.md"), "utf8"), "core lead");
});
test("รันซ้ำแล้ว skill ที่เลิกใช้หายไป ของเดิมใน Hermes ยังอยู่", (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["e-commerce", "superuser"]);
  install(bundles, home, ["superuser"]);
  assert.equal(existsSync(join(target, "sales-copy")), false);
  assert.equal(existsSync(join(home, "skills", "apple")), true);
});
test("ไม่ทับโฟลเดอร์ที่คนอื่นสร้าง", (t) => {
  const { bundles, home, target } = sample(t);
  mkdirSync(target);
  assert.throws(() => install(bundles, home, ["superuser"]), /จึงไม่ทับ/);
});
