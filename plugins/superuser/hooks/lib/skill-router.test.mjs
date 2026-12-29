// Sentences a router row must catch, and look-alikes from other topics it must not (reviewer 2026-12-29)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const { rules } = JSON.parse(readFileSync(new URL("../skill-router.json", import.meta.url), "utf8"));
const skillsFor = (text) => rules.filter((rule) => new RegExp(rule.pattern, "i").test(text)).flatMap((rule) => rule.skills);

const cases = {
  "workspace-rules": {
    yes: ["อยากให้คอยเคลียร์ พื้นที่ ที่ใช้ทำงานไปแล้ว ถ้าทำงานนั้นๆเสร็จ", "ช่วยเคลียร์พื้นที่ของงานที่ทำเสร็จไปแล้ว", "ดิสก์ C จะเต็มแล้ว"],
    no: ["เคลียร์พื้นที่ทำงานในออฟฟิศให้โล่ง จัดโต๊ะใหม่", "ช่วยวางแผนเคลียร์พื้นที่จัดงานที่สวน"],
  },
  "strategy-lab": {
    yes: ["รัน setup_replay.py แล้วได้ REJECT", "กฎเบรกเอาต์บน EURUSD ได้ REJECT", "กลยุทธ์เทรดนี้ผลออกมา WEAK"],
    no: ["กลยุทธ์การตลาดนี้ลูกค้า reject หมด", "กลยุทธ์ราคาของเรา weak ไป", "PR โดน REJECT ต้องแก้อะไร"],
  },
  "autonomous-trading": {
    yes: ["ผมอนุมัติคำสั่งซื้อทอง 0.1 lot ให้บอทไปแล้ว แต่ก่อนส่งจริงบอทเพิ่มเป็น 0.2", "ให้บอทส่งคำสั่งซื้อเองผ่านโบรกเกอร์", "order_gate ตอบ BLOCK"],
    no: ["ทำบอท Discord ให้ส่งคำสั่ง deploy", "บอท Telegram ส่งออเดอร์เข้าครัว", "ให้ลูกค้าอนุมัติคำสั่งซื้อผ่านบอท LINE", "ผู้จัดการอนุมัติออเดอร์จากบอทร้านค้า", "หัวหน้าอนุมัติคำสั่งซื้อกระดาษแล้ว"],
  },
};

for (const [skill, { yes, no }] of Object.entries(cases)) {
  test(`${skill}: catches its own requests`, () => assert.deepEqual(yes.filter((text) => !skillsFor(text).includes(skill)), []));
  test(`${skill}: leaves other topics alone`, () => assert.deepEqual(no.filter((text) => skillsFor(text).includes(skill)), []));
}

test("a very long message does not slow the router down", () => {
  const start = Date.now();
  skillsFor("บอท ".repeat(12_000));
  assert.ok(Date.now() - start < 3000);
});
