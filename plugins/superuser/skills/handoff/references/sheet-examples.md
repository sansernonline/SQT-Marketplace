# Sheet examples · task sheet and delivery sheet

Full examples for `handoff` SKILL.md sections 3 and 4. The headings and field names are the format; the content is an example.

## Task sheet (`ใบสั่งงาน`)

```markdown
---
id: 2026-10-21-03-shipping-compare
from: หัวหน้าทีม
to: general-purpose
tier: กลาง · medium          # ใหญ่ · กลาง · เล็ก + effort
status: ทำอยู่                # เสร็จ · ทำอยู่ · ติด · รออนุมัติ · ค้างอยู่
depends_on: [2026-10-21-01-order-stats]
files_allowed: [research/shipping/**]
---

## เป้า
เทียบค่าส่ง 3 บริษัทขนส่งสำหรับพัสดุของร้าน · เพราะชิ้น 04 (ตั้งราคาใหม่) รอตัวเลขนี้
ขนาด: 30k

## เสร็จเมื่อ
- ตาราง 3 บริษัท × น้ำหนัก 4 ช่วง · ทุกตัวเลขมีลิงก์หน้าราคาทางการและวันที่ดู

## ใช้อะไร
- อ่าน: `research/order-stats.md` (น้ำหนักพัสดุจริง จากชิ้น 01)
- skill: `human-writing` · `human-writing/answer-shape` · ค้นเว็บ ≥ 3 แหล่งต่อข้อเท็จจริง

## ขอบเขต
- เขียนได้เฉพาะ `files_allowed` · ห้ามแก้ `research/order-stats.md` (ของกลาง ต้องเปลี่ยน → แจ้งหัวหน้าทีม)
- ไม่ทำ: เจรจาราคา · สมัครบัญชีบริษัทขนส่ง

## ส่งกลับแบบไหน
ใบส่งงานต่อท้ายไฟล์นี้ · ข้อความกลับหัวหน้าทีมไม่เกินราว 40 บรรทัด (สิ่งที่เปลี่ยน · ผลตรวจ · สิ่งที่ไม่แน่ใจ)
```

Code work uses the same sheet, differing only in fields: `to: software-development:developer` · `files_allowed: [src/auth/**]` · done-when = `npm test` passes · skill = `stack-*` (plugin `software-development`).

## Delivery sheet (`ใบส่งงาน`)

```markdown
## ส่ง — 2026-10-21 14:20 · general-purpose · sonnet
- **ผล:** เสร็จ
- **ของที่ได้:** `research/shipping/compare.md`
- **ตรวจแล้วด้วย:** เปิดหน้าราคาทางการทั้ง 3 เจ้าวันนี้ · ตัวเลข 12 ช่องตรงกับหน้าเว็บ
- **ตัดสินใจเอง:** ใช้ราคาหน้าร้าน ไม่ใช่ราคาโปร · เพราะโปรหมดเขตสิ้นเดือน
- **ลองแล้วพัง:** ดึงราคาจาก API ของเจ้าที่ 2 · ต้องมีบัญชีธุรกิจ — ตัวต่อไปไม่ต้องลองซ้ำ
- **ค้างอยู่ · ไม่แน่ใจ:** เจ้าที่ 3 ไม่บอกค่าเก็บเงินปลายทาง (รอยืนยัน)
```

## Lesson behind the review rule

2026-10-26: "PLUGINS.md is outdated" was a Roadmap section kept on purpose. "Skill 49 is wrong" was a shared total.

## Task sheet rules (moved from SKILL.md section 3)

Header fields: `id` · `from` · `to` · `tier` (ใหญ่ · กลาง · เล็ก + effort) · `status` (เสร็จ · ทำอยู่ · ติด · รออนุมัติ · ค้างอยู่) · `depends_on` · `files_allowed` · optional `claimed_by` · `claimed_at` (section 5). Sections in order: `## เป้า` (goal, with `ขนาด: <n>k`) · `## เสร็จเมื่อ` · `## ใช้อะไร` (files to read, skills) · `## ขอบเขต` (writable files, what not to do) · `## ส่งกลับแบบไหน` (delivery sheet appended, message back about 40 lines or fewer). Full example → [`references/sheet-examples.md`](sheet-examples.md).

- Code work uses the same sheet: `to: software-development:developer` · `files_allowed: [src/auth/**]` · done-when = tests pass · skill = `stack-*`.
- A brief picked up several days later uses `superuser/templates/DURABLE-BRIEF.md`: write behavior and interface names, not paths or line numbers; include testable acceptance criteria and what is out of scope. A sheet for a piece done today may use paths.
- State the intent of the rule, not only the condition. For a fix or retry round, add `## รอบก่อน` (previous worker's report + what must change) and send a new worker.
- A sheet to `reviewer` has no lead opinion in it (`superuser` section 5).
- **Workers that review or research:** a conclusion that something is "outdated", "wrong" or "contradictory" must attach `file:line` and say whether it checked that it was not on purpose (history sections · script-generated numbers · noted exceptions). Put this in every such sheet. The lead opens a few at random before believing them.

## Delivery sheet rules (moved from SKILL.md section 4)

The worker appends it to its own task sheet, then edits `status:`. The message back = path + result + 1-line summary. Heading `## ส่ง — <date time> · <agent> · <model>`, then fields **ผล** · **ของที่ได้** · **ตรวจแล้วด้วย** · **ตัดสินใจเอง** · **ลองแล้วพัง** · **ค้างอยู่ · ไม่แน่ใจ** (example in `references/sheet-examples.md`).

- **ผล** is 1 of 4 values (`superuser` section 5): `เสร็จ` · `เสร็จ มีข้อกังวล` · `ขาดบริบท` · `ติด`.
- `เสร็จ` needs evidence in `ตรวจแล้วด้วย`. If there is none → `status: ติด` or `ค้างอยู่`.
- **ลองแล้วพัง:** note every path tried that did not work, with a 1-line reason (`dead_ends` in the header if a machine must read it), so the next worker does not walk it again.
- A result longer than 40 lines → write it to `handoff/<id>/` and cite the path.
- The lead reads the delivery sheet, checks it against `เสร็จเมื่อ` itself, then moves any `ตัดสินใจเอง` that affects other work up to the "การตัดสินใจ" table in `CONTEXT.md`.
