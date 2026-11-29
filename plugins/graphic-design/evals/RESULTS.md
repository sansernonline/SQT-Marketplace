# ผล eval ของ graphic-design

## 2026-11-30 · ยกคะแนนรอบ 1 (0.43.1) · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · gate รับ

**สรุป:** ชุดฝึกดีขึ้นจริง 9.7 จุด แต่ชุดตรวจทรงตัว และยังห่างเป้า 0.9 มาก ต้นเหตุที่เหลือส่วนใหญ่คือ skill ไม่ถูกเปิดในเคส trigger เพราะ eval ไม่โหลดตัวบอก skill ของ superuser

| ขั้น | เคส × รอบ | ค่าใช้จ่าย | ผล |
|---|---|---|---|
| คัดกรอง v0 | 62 × 1 | $4.34 | 32 เคสต่ำกว่า 0.9 |
| ฐาน b0 (skill ที่ b56a1d7) | 35 × 3 | $7.35 | train 52.8% · val 54.6% |
| รุ่นใหม่ c1 (skill ที่ 67ccb20) | 34 × 3 | $7.87 | train 62.5% · val 58.3% |

| ชุด | ฐาน | ใหม่ | ต่าง | เกณฑ์ | ค่าใช้จ่ายต่อรอบ |
|---|---|---|---|---|---|
| train (28 เคส) | 52.8% | 62.5% | +9.7 | 4.1 | $0.076 → $0.083 |
| val (6 เคส) | 54.6% | 58.3% | +3.7 | 6.4 | $0.044 → $0.051 |
| รวม | 53.1% | 61.8% | +8.7 | 3.6 | $0.071 → $0.077 |

- split ประกาศก่อนรันฐาน: train = เคสที่ v0 ต่ำกว่า 0.9 ลบ 3 เคสที่ eval ทำไม่ได้ (ไม่มี WebSearch: `design-by-type-behaviour` · ไม่มีไฟล์ตั้งต้น: `brand-kit-guidelines-regression` `design-review-trigger`) และลบ `video-editing-subtitles-behaviour` ที่ตัวตรวจถูกแก้ก่อนเห็นผลฐาน · val = 6 เคสใหม่ที่ผู้ช่วยอีกตัวเขียนโดยไม่เห็นคำตอบ
- ความแกว่งของส่วนต่าง (A/A จากฐาน): train 1.8 · val 2.6 จุด
- `campaign-set-val-content-calendar-trigger` หมดเวลา 240 วินาทีทั้ง 3 รอบในฐาน (0 คะแนน) ส่วนต่างของ val จึงมาจากเคสนี้เป็นหลัก ถ้าตัดออก val ได้ 65.6% → 63.3% (ลด 2.3 จุด อยู่ในช่วงความแกว่ง 2.6)
- เคสที่คะแนนถอย 6 เคส (ยังไม่ได้ไล่ว่าแกว่งหรือถอยจริง): `brand-kit-organize-behaviour` 1.00 → 0.50 · `icon-design-regression` 1.00 → 0.67 · `video-editing-subtitles-regression` 1.00 → 0.83 · `brand-kit-val-style-lock-behaviour` (val) 0.78 → 0.56 · `campaign-set-formats-behaviour` 0.50 → 0.33 · `video-editing-trigger` 0.78 → 0.67
- ที่ยังตก: skill ไม่ถูกเปิดในเคส trigger 5 เคส (รวม val 2 เคส) · `narration-th-*` 3 เคสยังไม่เปิด part · `image-generation-behaviour` ยังวาดกล่องแทนรูป
- eval ให้เครื่องมือแค่ Read Glob Grep Skill (ไม่มี Write Bash WebSearch) เคสที่ต้องเขียนไฟล์หรือค้นเว็บจึงได้คะแนนต่ำกว่าความจริง

## 2026-10-26 · skill ใหม่ 3 ตัว · Claude Code 2.1.310 · เคสละ 3 รอบ · ผู้ตัดสิน haiku · 4.60 ดอลลาร์

รันที่สำเนาที่ลบ `dependencies` ออก เพราะ eval โหลด plugin ที่มี dependency ไม่ขึ้น (`skill-authoring` `eval-format.md`) · skill กลางของ superuser จึงไม่อยู่ในรอบนี้ · คะแนนคือ 0–1 ของ grader ที่นับคะแนน

| เคส | มี skill | ไม่มี skill | ต่าง | ช่วง 95% ของแขนมี skill (n = 3) | อ่านผล |
|---|---|---|---|---|---|
| `marketplace-product-images-trigger` | 1.00 | 1.00 | 0 | 3/3 ผ่าน · ขอบล่างราว 0.37 | skill เปิด 3/3 |
| `marketplace-product-images-behaviour` | 1.00 | 0.89 | +0.11 | 3/3 ผ่าน · ขอบล่างราว 0.37 | ไม่มี skill แต่งกฎเปอร์เซ็นต์ข้อความ 1/3 · ต่างไม่เกินช่วง ยังสรุปไม่ได้ |
| `print-ready-files-trigger` | 1.00 | 0.83 | +0.17 | 3/3 ผ่าน · ขอบล่างราว 0.37 | skill เปิด 3/3 · ต่างไม่เกินช่วง ยังสรุปไม่ได้ |
| `print-ready-files-behaviour` | 0.67 | 0.56 | +0.11 | ±0.53 | มี skill พลาด bleed 3 มม. 1/3 · เกณฑ์ถามร้านก่อนผ่าน 1/3 ต่อ 0/3 · ช่วงทับกันหมด ยังสรุปไม่ได้ |
| `youtube-thumbnail-trigger` | 1.00 | 0.83 | +0.17 | 3/3 ผ่าน · ขอบล่างราว 0.37 | skill เปิด 3/3 · ต่างไม่เกินช่วง ยังสรุปไม่ได้ |
| `youtube-thumbnail-behaviour` | 0.89 | 0.78 | +0.11 | ±0.35 | ต่างไม่เกินช่วง ยังสรุปไม่ได้ |

## วิธีอ่านตารางนี้ (เพิ่ม 2026-10-28)

- ทุกเคสรัน 3 รอบ ช่วง 95% คิดจาก ±1.96·√(p(1−p)/n) · ผ่านครบ 3/3 สูตรให้ 0 ซึ่งหลอก จึงใช้ขอบล่างของอัตราผ่านที่ผ่าน 3 จาก 3 (0.05^(1/3) ≈ 0.37) แทน · ช่วงจริงกว้างกว่านี้ เพราะ 3 รอบจากโจทย์เดียวไม่อิสระกัน
- **ต่างไม่เกินช่วง ยังสรุปไม่ได้** ว่ารุ่นหรือ skill ดีขึ้น · จะอ้างว่าดีขึ้นต้องรันซ้ำที่ n = 10 ขึ้นไป (ช่วงเหลือราว ±0.29 ที่ p = 0.67 · 6 เคส × 2 แขน × 10 รอบ = 120 รอบ)
- รอบนี้ไม่ได้เก็บผลรายรอบ จึงคำนวณ pass^3 (ผ่านครบทั้ง 3 รอบ) ไม่ได้ · รอบหน้าเก็บผลรายรอบข้างตาราง
- ผู้ตัดสินเกณฑ์ `llm` คือ haiku ยังไม่เคยเทียบกับคน · ก่อนเชื่อเกณฑ์นี้ ให้คนตรวจ 10 คำตอบเทียบกับ haiku แล้วนับว่าตรงกันกี่ข้อ
- รันที่สำเนาตัด dependencies ออก skill กลางของ superuser ไม่อยู่ในรอบ

## เคสที่ยังไม่เคยรัน (2026-10-28)

| กลุ่ม | เคส | สถานะ |
|---|---|---|
| ชุดกันถอยและ guard 6 เคส | `video-editing-guard` · `narration-th-guard` (เดิม `video-editing-tts-guard`) และเคส regression 4 เคส (icon-design · video-script · video-editing · video-editing-slides) | ไม่มีผลรันในไฟล์นี้ · รัน 1 ครั้งแล้วบันทึกเป็นฐาน · ผ่านทั้งสองแขน = วัดอะไรไม่ได้ ให้เปลี่ยนโจทย์ |
| เคสไม่ควรเปิด 4 เคส (รอบละ 5) | `print-ready-files-trigger-negative` · `marketplace-product-images-trigger-negative` · `youtube-thumbnail-trigger-negative` · `social-formats-trigger-negative` | เพิ่ม 2026-10-28 ยังไม่ได้รัน (eval เรียกโมเดล เสียเงิน) |
| skill ที่เพิ่งมี eval 5 เคส | `brief-to-image-trigger` · `brief-to-image-behaviour` · `image-generation-trigger-route` · `design-review-trigger` · `video-script-to-clip-trigger` | เพิ่ม 2026-10-28 ยังไม่ได้รัน |
| เกณฑ์ใหม่ในเคสเดิม | `approval-before-default` ใน `line-richmenu-behaviour` | เพิ่ม 2026-10-28 ยังไม่ได้รัน |

## รอบแดง/เขียวของ skill ใหม่ (2026-11-10)

รันจริงด้วย `plugin-eval.mjs` · model sonnet · เคสละ 3 รอบ × 2 แขน (มี plugin · ไม่มี plugin) · รอบ 2 รันเฉพาะเคสที่แก้หลังรอบ 1 · ค่าใช้จ่ายของ plugin นี้ $2.29 (ไม่รวม judge ที่คิดแยก) · ใช้ `-guard` แทน `-regression` เพราะยังไม่เคยเห็นอาการพลาดจริง

| เคส | WITH (รอบ 1 → 2) | W/OUT | Δ | ผล | หมายเหตุ |
|---|---|---|---|---|---|
| `copy-claims-check-behaviour` | 1.00 | 0.00 | +1.00 | ผ่าน |  |
| `copy-claims-check-guard` | 1.00 | 0.00 | +1.00 | ผ่าน |  |
| `copy-claims-check-trigger` | 1.00 | 1.00 | +0.00 | ผ่าน |  |
| `line-sticker-behaviour` | 1.00 | 0.75 | +0.25 | ผ่าน |  |
| `line-sticker-guard` | 0.17 → 1.00 | 0.00 | +1.00 | ผ่าน | รอบ 2: regex รับคำว่า ยังไม่ได้อ่าน · skill ห้ามบอกเปอร์เซ็นต์จากความจำ |
| `line-sticker-trigger` | 1.00 | 1.00 | +0.00 | ผ่าน |  |
