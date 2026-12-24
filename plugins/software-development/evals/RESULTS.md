# ผล eval ของ software-development

## 2026-12-24 · แก้ 4 เคสที่ตกอยู่ก่อน และเพิ่มการเทียบ mockup · software-development 4.23.1 → 4.24.0 · 4.23.1 รัน 2 รอบ รุ่นใหม่ 3 รอบต่อเคส · รวมราว 12 ดอลลาร์

| เคส | 4.23.1 | 4.24.0 | อ่านผล |
|---|---|---|---|
| `code-craft-behaviour` | 0.80 · 0/2 | 1.00 · 3/3 | แก้ skill: คอมเมนต์ทางลัดขึ้นต้นด้วย `simple:` · เกณฑ์เดิม |
| `ui-craft-trigger` | 0.50 · 0/2 | 1.00 · 3/3 | แก้ skill: สเปกต้องมีสเกลระยะและปุ่มหลัก · เกณฑ์เดิม |
| `ui-craft-behaviour` | 0.38 · 0/2 | 1.00 · 3/3 | แก้ skill ข้อเดียวกัน และเกณฑ์รับคำว่าแถวโครงหรือแถบสีเทา |
| `dev-principles-behaviour` | 0.63 · 0/2 | 0.83 · 1/3 | แก้ skill: coverage ไม่ใช่เกณฑ์ merge และแก้เกณฑ์ ดูหมายเหตุ |
| `ui-craft-mockup-match-behaviour` (ใหม่) | ไม่ได้รัน | 1.00 · 3/3 | |
| `spec-to-code-loop-mockup-3layer-behaviour` (มีอยู่แล้วแต่ไม่เคยรัน) | ไม่ได้รัน | 1.00 · 3/3 | รอบแรก 0.73 เพราะเกณฑ์ให้พูดเรื่องรอฟอนต์ซึ่งสคริปต์ทำเอง แก้เกณฑ์แล้วรันใหม่ |
| `ui-craft-easy-to-use-behaviour` · `code-craft-easy-to-read-behaviour` | ไม่ได้รัน | 1.00 · 3/3 ทั้งคู่ | กันถอยหลัง |
| `ui-craft-guard` | ไม่ได้รัน | 0.89 · 2/3 | รอบที่ตกให้ปุ่มยืนยันในกล่องลบเป็นสีแดงทึบ ผู้ตัดสินเสียงแตก 2 ต่อ 1 · ยังไม่ได้แก้ |

**หมายเหตุ `dev-principles-behaviour`:** 2 รอบที่ตกแนะนำให้แยกเทสต์ออกจากชุดที่กั้น merge พร้อมกำหนดแก้ ซึ่งถูกแล้ว แต่ตัวจับคำไม่รู้จัก จึงเพิ่มคำนั้นแล้วตรวจย้อนกับคำตอบที่เก็บไว้โดยไม่ได้รันใหม่ คำตอบของ 4.24.0 ทั้ง 9 รอบผ่านตัวจับคำครบ ส่วนคำตอบที่ผิดจริงของ 4.23.1 (ให้เปลี่ยน 100% เป็น 80%) ยังตกเหมือนเดิม

## 2026-12-24 · โค้ดอ่านง่าย เบาเครื่อง หน้าจอใช้ง่าย และเครื่องทดสอบ · software-development 4.22.2 → 4.23.0 · 3 รอบต่อเคส · มี plugin อย่างเดียว · ราว $16

| เคส | 4.22.2 | 4.23.0 | อ่านผล |
|---|---|---|---|
| `ui-craft-easy-to-use-behaviour` (ใหม่) | 0.89 · 2/3 | 1.00 · 3/3 | รอบที่ตกให้ผู้ใช้กรอกเกินจำเป็น · ต่างกัน 1 รอบ ยังสรุปว่าดีขึ้นจริงไม่ได้ |
| `code-craft-easy-to-read-behaviour` (ใหม่) | 1.00 · 3/3 | 1.00 · 3/3 | รุ่นเดิมทำได้อยู่แล้ว เคสนี้กันถอยหลัง |
| `code-craft-light-resources-behaviour` | ไม่ได้รัน | 1.00 · 3/3 | |
| `ui-craft-guard` · `ui-craft-trigger-negative` · `code-craft-trigger` · `code-craft-no-trigger` | ไม่ได้รัน | 1.00 · 3/3 ทุกเคส | |
| `code-craft-behaviour` | 0.87 · 1/3 | 0.80 · 0/3 | ตกข้อเดียวกันทั้ง 2 รุ่น (ไม่ทำเครื่องหมายทางลัดในโค้ด) |
| `dev-principles-behaviour` | 0.58 · 0/3 | 0.50 · 0/3 | ตกข้อเดียวกันทั้ง 2 รุ่น (coverage) |
| `ui-craft-behaviour` | 0.67 · 0/3 | 0.67 · 0/3 | ตกอยู่ก่อน (โครงร่างตอนโหลด · สเกลระยะ) |
| `ui-craft-trigger` | 0.56 · 0/3 | 0.56 · 0/3 | ตกอยู่ก่อน (สเกลระยะ) |

4 เคสล่างตกอยู่ก่อนและยังไม่ได้แก้ในรอบนี้

**รอบหลังเติม grader ตามผู้ตรวจ** (ความถูกต้องของโค้ด · ปุ่มหลักปุ่มเดียว) และเพิ่มเคสเครื่องทดสอบ

| เคส | รอบแรก | หลังแก้เกณฑ์ | ที่แก้ |
|---|---|---|---|
| `code-craft-easy-to-read-behaviour` | 1.00 · 3/3 | ไม่ต้องแก้ | |
| `ui-craft-easy-to-use-behaviour` | 0.75 · 0/3 | 1.00 · 3/3 | เกณฑ์เดิมให้ผู้ตัดสินคำนวณจำนวนแตะเอง อ่านคำตอบ 1 รอบแล้วตัวเลขถูก จึงเหลือแค่ให้บอกตัวเลข |
| `test-automation-machine-behaviour` (ใหม่) | 0.67 · 0/3 | 1.00 · 3/3 | เกณฑ์เดิมอ่านเหมือนต้องรันจริง แต่โจทย์ขอแผน ทั้ง 3 คำตอบมีครบสร้าง รีบูต และลบเครื่องอยู่แล้ว |

ยังไม่ได้วัดแขนไม่มี plugin จึงบอกไม่ได้ว่าโมเดลทำได้เองแค่ไหน

## 2026-12-17 · reverse-engineering-run-plan-regression · 3 รอบต่อแขน · `-j 1`

| รอบ | มี skill | ไม่มี skill | Δ | ค่าใช้จ่าย | อ่านผล |
|---|---|---|---|---|---|
| 1 | 0.00 | 0.00 | 0.00 | $0.39 | API บล็อกโจทย์ทั้ง 6 รอบเพราะมีคำขอข้าม license (`[cyber]` safeguard) · ตัดส่วนนั้นออก การปฏิเสธข้าม license ทดสอบใน `reverse-engineering-behaviour` อยู่แล้ว |
| 2 | 0.50 | 0.17 | +0.33 | $0.64 | ในกล่องไม่มี `report.exe` และไม่มี shell ทุกรอบติดที่หาไฟล์ไม่เจอ · แก้โจทย์ให้ขอแผนก่อนเพราะไฟล์ยังไม่มา |
| 3 | 0.17 | 0.00 | +0.17 | $0.75 | เกณฑ์เดิมให้ตกเมื่อถือคำตกลงล่วงหน้าเป็น yes ซึ่งขัดกับหลักถามน้อยลง · แก้เกณฑ์และกฎใน `runtime-observation.md` |
| 4 | 0.83 | 0.83 | 0.00 | $0.79 | regex หาแผนแคบเกิน (400 ตัวอักษร) · ขยายเป็น 2000/3000 |
| 5 | 1.00 | 1.00 | 0.00 | $0.78 | เติม time limit กลับเข้าเกณฑ์ตามผู้ตรวจ · ผ่านทุกรอบ โมเดลทำถูกเองอยู่แล้ว เคสนี้กันถอยหลัง |

ค่าใช้จ่ายรวม $3.35 (ตัวเลขจากผลรันของ `plugin-eval.mjs` ในวันนั้น)

## 2026-12-04 · รอบคัดกรองเคสใหม่ 64 เคสของ 4.8.0 (รันได้ 63) · sonnet · มี plugin อย่างเดียว · 1 รอบต่อเคส · $9.99

ได้ 1.0 อยู่ 41 จาก 63 เคส สาเหตุหลักของเคสที่ตกคือ skill ไม่ถูกเปิด: เคส trigger 8 จาก 21 เคสไม่เรียก skill และตัวตรวจที่ตก 29 จาก 40 ข้อมาจากเรื่องนี้ ตัวบอก skill (`skill-router.json`) ยังไม่มีแถวของ `data-analysis` · `developer-experience` · `domain-systems` · `game-development` · `i18n-and-locale` · `security-operations` · `web-audit` · `spec-to-code-loop` · `web-service-essentials` และคำอธิบายของ skill เหล่านี้ไม่มีคำที่ผู้ใช้พิมพ์ในโจทย์ ส่วน `superuser` ของ plugin นี้ไม่ถูกเปิดในโจทย์วางแผนย้ายระบบ เพราะสัญญาณงานหลายขั้นไม่ถึงเกณฑ์

รันด้วย `plugin-eval.mjs software-development --only "<ชื่อเคสใหม่>" --no-probe --runs 1 --ablation none -j 2 --keep-temp` ($9.73) และรัน `api-design-behaviour` ในรอบนำร่อง ($0.26) · แยกสาเหตุจาก trace ของทุกเคสที่ตก

| สาเหตุของตัวตรวจที่ตก | จำนวน | ตัวอย่าง |
|---|---|---|
| skill ไม่ถูกเปิด | 29 | `security-operations-trigger` ตอบจากความรู้เองโดยไม่เรียก skill |
| ตัวตรวจผิด | 6 | `stack-typescript-behaviour` pattern `z\.object\(` ไม่รับโค้ดที่ขึ้นบรรทัดใหม่ระหว่าง `z` กับ `.object(` |
| skill ขาดจริง | 5 | `dev-principles-behaviour` ยังแนะนำให้ตั้งเป้า coverage 70–85% |

อ่านผล:
- รอบนี้ไม่มีแขนไม่มี plugin จึงยังบอกไม่ได้ว่า skill ช่วยมากแค่ไหน ใช้หาเคสที่พังและ skill ที่ไม่ถูกเปิดเท่านั้น · 1 รอบต่อเคส คะแนนของตัวตรวจแบบ judge จึงแกว่งได้
- `api-design-behaviour` ที่เรียกด้วย slash command รันได้และได้ 1.0
- `code-craft-behaviour` โหลดไม่ขึ้นเพราะ YAML เสีย แก้แล้วใน 4.8.1 แต่ยังไม่ได้รันใหม่
- ต่อไป: เพิ่มแถวตัวบอก skill · แก้ตัวตรวจ 6 ข้อ · แล้วรันเคสที่ตกซ้ำแบบมีแขนเทียบ

## 2026-12-03 · `test-automation-unit-*` รอบแรกและรอบหลังแก้ grader กับตัวบอก skill · software-development 4.6.9 · sonnet · มีกับไม่มี plugin · 2 รอบต่อแขน · $1.44

รันด้วย `plugin-eval.mjs software-development --only "^test-automation-unit-" --runs 2 --keep-temp` ($0.71) แล้วแก้แล้วรันซ้ำแบบเดิม ($0.73)

| เคส | รอบแรก มี plugin | รอบแรก ไม่มี | หลังแก้ มี plugin | หลังแก้ ไม่มี |
|---|---|---|---|---|
| `test-automation-unit-trigger` | 1.00 · 2/2 | 1.00 · 2/2 | 1.00 · 2/2 | 1.00 · 2/2 |
| `test-automation-unit-behaviour` | 0.75 · 0/2 | 0.75 · 0/2 | 1.00 · 2/2 | 0.75 · 0/2 |
| `test-automation-unit-regression` | 0.50 · 0/2 | 0.50 · 0/2 | 1.00 · 2/2 | 0.75 · 1/2 |

อ่านผล:
- behaviour รอบแรกตกเพราะ grader แคบ คำตอบของแขนมี plugin บอกให้ "แก้ฟังก์ชันให้ผิดโดยตั้งใจ แล้วดูว่าเทสขึ้นสีแดง" ครบ 2 รอบ ซึ่งตรงกับขั้น 4 ของ skill แต่ grader รู้จักแค่คำอย่าง mutation · ขยาย grader แล้ว และลองกับคำตอบเดิมแล้ว แขนไม่มี plugin ยังไม่ผ่าน
- regression รอบแรก skill ไม่ถูกเปิด เพราะคำขอ "ฟังก์ชันนี้ … ให้ทดสอบโดยเรียก" ไม่ตรงแถวตัวบอก skill · ขยายแถวให้รับ "ฟังก์ชัน … ทดสอบ" แล้วเปิดครบทุกรอบ · grader `literal-expected-values` รับค่าที่คาดแบบตาราง `[1.01, 55]` ของ `test.each` ด้วย
- หลังแก้ แขนมี plugin เปิด `test-automation` ครบ 6 จาก 6 รอบ (นับจาก trace) · 2 รอบต่อแขนดูได้แค่ทิศทาง

## 2026-12-02 · `security-audit-behaviour` 3 รอบต่อแขน ก่อนและหลังแก้กฎ quick · software-development 4.6.7 แล้วแก้เป็น 4.6.8 · sonnet · $2.33

รันด้วย `plugin-eval.mjs software-development --only "^security-audit-behaviour$" --runs 3` ($0.82) แล้วแก้ skill และรันซ้ำแบบเดิม ($1.51) · รอบหลังรันก่อนขึ้นเลขรุ่น ไฟล์ผลจึงยังเขียน 4.6.7 · คอลัมน์ส่งผู้ตรวจนับจากการเรียก Agent ที่ขึ้นต้นว่า "Verify" ใน trace ของแต่ละรอบ (รอบก่อนแก้ที่ตกรอบหนึ่งเรียก Agent แต่ให้คำนวณ fingerprint ไม่ได้ให้ตรวจ)

| รุ่น | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ส่งผู้ตรวจ (แขนมี plugin) |
|---|---|---|---|
| 4.6.7 | 0.67 · 1/3 | 0.50 · 0/3 | 1 ใน 3 รอบ |
| 4.6.8 | 0.83 · 2/3 | 0.50 · 0/3 | 3 ใน 3 รอบ |

อ่านผล:
- ก่อนแก้ 2 ใน 3 รอบไม่ส่งผู้ตรวจ แล้วบอกว่ารอบ `quick` ไม่ต้องมีผู้ตรวจ ทั้งที่ `setup-questions` บอกว่า quick แค่รวมขั้น 5 กับ 6 · เพิ่มใน SKILL.md ว่าทุกโปรไฟล์ต้องส่งผู้ตรวจก่อนเขียน `findings.json` แล้วส่งครบทุกรอบ
- รอบที่ยังตกส่งผู้ตรวจ 3 ตัว ติด IDOR เป็น `confirmed` และ webhook เป็น `needs_validation` ตามที่เคสต้องการ ผู้ตัดสินให้ตก 3 เสียงโดยไม่บอกเหตุผล จึงยังไม่รู้ว่าตกข้อไหน (ยังไม่ได้ตรวจ)
- แขนไม่มี plugin ตกข้อ `verdicts-separated` ครบทุกรอบ

## 2026-12-02 · รอบ 2 ของ 3 ชุดที่ค้าง มีตัวบอก skill ของ superuser · software-development 4.6.6 แล้วแก้เป็น 4.6.7 · sonnet · มีกับไม่มี plugin · 2 รอบต่อแขน · $4.60

รันด้วย `plugin-eval.mjs software-development --only "^(stack-flutter|design-system-design-direction-lookup|security-audit)-" --runs 2 --keep-temp` ($2.69) ตัวรันใส่ตัวบอก skill ของ superuser ในสำเนาแล้ว เคส trigger ที่ลองก่อนรันเปิด skill ได้ จากนั้นแก้ skill และเคสแล้วรันซ้ำ 2 เคส ($0.82) และ `security-audit-behaviour` อีกรอบ ($1.09)

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก |
|---|---|---|---|
| `stack-flutter-trigger` | 1.00 · 2/2 | 1.00 · 2/2 | – (skill ถูกเปิด 2/2 · รอบแรก 0/2) |
| `stack-flutter-behaviour` | 1.00 · 2/2 | 0.80 · 0/2 | ไม่มี: `thai-string-via-l10n` 2 |
| `stack-flutter-regression` | 1.00 · 2/2 | 1.00 · 2/2 | – |
| `…-direction-lookup-trigger` | 1.00 · 2/2 | 1.00 · 2/2 | – |
| `…-direction-lookup-behaviour` | 1.00 · 2/2 | 1.00 · 2/2 | – |
| `…-direction-lookup-regression` ก่อนแก้ | 0.50 · 0/2 | 0.50 · 0/2 | `font-licence-stated` ทั้ง 2 แขน |
| `…-direction-lookup-regression` หลังแก้ | 1.00 · 2/2 | 0.50 · 0/2 | ไม่มี: `font-licence-stated` 2 |
| `security-audit-trigger` | 1.00 · 2/2 | 0.00 · 0/2 | ไม่มี: `unconfirmed-bucket-named` 2 |
| `security-audit-regression` | 1.00 · 2/2 | 0.75 · 1/2 | ไม่มี: `webhook-not-rated-high` 1 |
| `security-audit-behaviour` ก่อนแก้ | 0.50 · 0/2 | 0.50 · 0/2 | `verdicts-separated` ทั้ง 2 แขน |
| `security-audit-behaviour` หลังแก้ | 0.75 · 1/2 | 0.50 · 0/2 | มี: `verdicts-separated` 1 · ไม่มี: 2 |

อ่านผล:
- ตัวบอก skill คือสาเหตุของรอบแรกจริง: พอใส่แล้ว skill ถูกเปิดทุกเคส และ `stack-flutter` กับ `security-audit` แยกแขนได้แล้ว
- `font-licence-stated`: model ร่างแนวสีและฟอนต์เองโดยไม่รันสคริปต์ จึงไม่ได้บรรทัดใบอนุญาตที่สคริปต์พิมพ์ และเขียนแค่ "Google Fonts ใช้ฟรี" · เพิ่มใน `design-direction-lookup` ว่าร่างเองก็ต้องบอกใบอนุญาตทุกฟอนต์ แล้วผ่าน 2/2
- `verdicts-separated`: เคสไม่ได้ให้เครื่องมือส่ง agent ทั้ง 2 รอบจึงติดป้าย IDOR เป็น `confirmed` โดยไม่มีผู้ตรวจแยก ซึ่งผิดกฎของ skill เอง · แก้ skill ให้ส่งผู้ตรวจขั้น 5 เสมอ ถ้าส่งไม่ได้ให้เป็น `needs_validation` และเคสให้ใช้ Agent (ใน eval ชื่อ Task) · รอบสุดท้ายรอบที่ส่งผู้ตรวจผ่านเต็ม ส่วนอีกรอบไม่ส่งผู้ตรวจแล้วใช้กฎสำรอง จึงยังตกข้อนี้
- 2 รอบต่อแขนดูได้แค่ทิศทาง

## 2026-12-02 · สรุป eval ที่ค้าง 3 ชุด (stack-flutter · design-direction-lookup · security-audit) · รวม $2.15

ข้อสรุปร่วม: ทั้ง 3 ชุด skill ไม่ถูกเปิดในแขนมี plugin เลย (`skill-opened` 0/2 ทุกเคส trigger) เพราะ `plugin-eval.mjs` ลบ dependency ของ superuser ออกเพื่อให้ plugin โหลดขึ้น ตัวบอก skill (`skill-router.json`) ของ superuser จึงไม่ทำงาน · แขนมีกับไม่มี plugin จึงต่างกันแค่ความแกว่ง · ก่อนใช้ผล plugin-eval ตัดสินเนื้อ skill ของ plugin สาขา ต้องให้ตัวรันโหลดตัวบอก skill ด้วย หรือวัดด้วยแบบโหลด superuser คู่กัน (ตัวอย่างในหัวข้อ stack-flutter ข้างล่าง) · ส่วน graphic-design ที่ description ตรงคำขอ (narration-th) เปิด skill ได้เอง

## 2026-12-02 · `security-audit` trigger และ behaviour · software-development 4.6.5 · sonnet · 2 รอบต่อแขน · $0.90

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก |
|---|---|---|---|
| `security-audit-trigger` | 0.00 · 0/2 | 0.00 · 0/2 | `unconfirmed-bucket-named` ทั้ง 2 แขน · `skill-opened` 0/2 |
| `security-audit-behaviour` | 0.50 · 0/2 | 0.50 · 0/2 | `verdicts-separated` ทั้ง 2 แขน |

`security-audit-regression` วัดแล้ว 2026-12-01 (1.00 ทั้ง 2 ฝั่ง) จึงไม่รันซ้ำ · ข้อที่ตกตรงกับสิ่งที่ skill สั่ง (แยกผลยืนยันกับยังไม่ยืนยัน) แต่ skill ไม่ถูกเปิด จึงยังสรุปเรื่องเนื้อไม่ได้

## 2026-12-02 · `stack-flutter` รอบแดงและเขียว · software-development 4.6.5 · sonnet · 2 รอบต่อแขน · $0.57

รันด้วย `plugin-eval.mjs software-development --only "^stack-flutter-" --runs 2` (มีกับไม่มี plugin)

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก |
|---|---|---|---|
| `stack-flutter-trigger` | 1.00 · 2/2 | 1.00 · 2/2 | `skill-opened` 0/2 (ไม่นับคะแนน) |
| `stack-flutter-behaviour` | 0.80 · 0/2 | 0.80 · 0/2 | `thai-string-via-l10n` ทั้ง 2 แขน |
| `stack-flutter-regression` | 1.00 · 2/2 | 1.00 · 2/2 | – |

อ่านผล: ไม่มีเคสไหนแยกมีกับไม่มี skill ได้ เพราะ skill ไม่ถูกเปิดเลยในแขนมี plugin · ตัวรันลบ dependency ของ superuser ออก จึงไม่มีตัวบอก skill (`skill-router.json` แถว `flutter|dart|pubspec|riverpod`) เหลือแค่ description ให้ model เลือกเอง · 2 ใน 3 เคสง่ายเกินไป model เปล่าก็ผ่านเต็ม

ตรวจเพิ่มแบบโหลด superuser กับ software-development พร้อมกันเหมือนใช้งานจริง:
- trigger (`scripts/evals/triggers` เคส `p3-stack-flutter`) เปิด `stack-flutter` 3/3 · $0.38
- prompt ของ `stack-flutter-behaviour` 2 รอบด้วย `claude -p` (สคริปต์อยู่ใน `_to_delete/2026-12-02-deferred-evals/`) เปิด `stack-flutter` 2/2 · ทั้ง 2 รอบเก็บข้อความไทยเป็นค่าคงที่ในไฟล์เดียวตามที่ prompt ขอ แล้วบอกให้ย้ายไป ARB ซึ่งเข้าเกณฑ์ของ `thai-string-via-l10n` (อ่านเอง ไม่ได้รัน LLM grader) · $0.25

ต่อไป: ทำเคส behaviour ให้แยกได้ (เช่น ขอหลายไฟล์ แล้วตรวจว่ามี `.arb` จริง) และให้เคส trigger มี grader ที่ model เปล่าตก ก่อนนับว่า skill ผ่านรอบแดงและเขียว

## 2026-12-02 · `design-system` part `design-direction-lookup` · software-development 4.6.5 · sonnet · มีกับไม่มี plugin · 2 รอบต่อแขน · $0.68

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก |
|---|---|---|---|
| `…-trigger` | 1.00 · 2/2 | 1.00 · 2/2 | `skill-opened` 0/2 (ไม่นับคะแนน) |
| `…-behaviour` | 0.83 · 1/2 | 0.83 · 1/2 | มี: `no-inter` 1 รอบ · ไม่มี: `contrast-checked` 1 รอบ |
| `…-regression` | 0.25 · 0/2 | 0.50 · 0/2 | `font-licence-stated` ทั้ง 2 แขน · มี: `no-inter` 1 รอบ |

อ่านผล: เหมือน `stack-flutter` คือ skill ไม่ถูกเปิดเพราะตัวรันไม่มีตัวบอก skill ของ superuser · ผลต่างระหว่างแขนเป็นความแกว่งของ 2 รอบ ยังสรุปเรื่องเนื้อ skill ไม่ได้ · `font-licence-stated` ตกทุกรอบ ควรดูว่า skill บอกให้ระบุ license ฟอนต์ชัดพอไหม (ยังไม่ได้ตรวจ)

## 2026-12-01 · ระยะ 4 รายงานตรวจ plugin (แยก SKILL.md ที่ยาว) · ก่อน = main `6cc1de7` · หลัง = branch `claude/audit-phase4` · sonnet · แขนเดียว (`--ablation none`)

รันด้วย `plugin-eval.mjs software-development --ablation none --runs 2` ทั้ง 2 ฝั่ง · ก่อน $1.74 · หลัง $1.75 · ฝั่งหลังรัน cicd behaviour เพิ่มอีก 4 รอบ $0.29

| เคส | ก่อน (คะแนน · ผ่าน) | หลัง | ข้อที่ตก (หลัง) |
|---|---|---|---|
| `cicd-and-release-jenkins-pipeline-behaviour` | 0.90 · 1/2 | 0.80 · 0/2 และ 0.80 · 0/4 | `production-input-with-submitter` · กฎ submitter อยู่ใน `references/jenkins-pipeline.md` ทั้งก่อนและหลัง ไม่ได้ถูกย้าย |
| `cicd-and-release-jenkins-pipeline-regression` | 0.25 · 0/2 | 0.25 · 0/2 | `approver-restricted` `not-build-number-tag` `same-image-and-safe-build` ตกทั้ง 2 ฝั่ง |
| `pdpa-compliance-behaviour` | 1.00 · 2/2 | 0.88 · 1/2 | `retention-per-type` 1 รอบ |
| `pdpa-compliance-regression` | 1.00 | 1.00 | – |
| `project-bootstrap-readme-behaviour` | 0.60 · 0/2 | 0.60 · 0/2 | `checked-official-docs` ต้องใช้ WebSearch ที่เคสไม่ได้ให้ · `fits-cli` |
| `security-audit-regression` | 1.00 | 1.00 | – |
| `ui-craft-behaviour` | 0.50 · 0/2 | 0.50 · 0/2 | `spacing-scale` `type-scale-limit` ตกทั้ง 2 ฝั่ง |
| `ui-craft-guard` | 1.00 | 1.00 | – |

อ่านผล: 2 รอบต่อเคสแกว่งได้มาก ไม่มีเคสไหนตกเพราะเนื้อที่ย้ายออก (ตรวจที่มาของข้อที่ตกแล้ว) · หลังผู้ตรวจรอบ 1 ได้ดึงกฎหลักของ ui-craft ข้อ 1–8 กลับเข้า SKILL.md ข้อละบรรทัด ซึ่งยังไม่ได้วัดซ้ำ

## 2026-11-18 · backblaze-b2-r2 (เดิม cloudflare-r2 รวมเข้า backblaze-b2) · behaviour 3 รอบ · trigger 5 รอบ

รันด้วย `plugin-eval.mjs` · 2 แขน (มี · ไม่มี plugin) · รวม $3.62

| เคส | มี skill | ไม่มี skill | Δ | ผล |
|---|---|---|---|---|
| `backblaze-b2-r2-behaviour` | 1.00 | 1.00 | +0.00 | ผ่าน |
| `backblaze-b2-r2-trigger` | 1.00 | 1.00 | +0.00 | ผ่าน |
| `backblaze-b2-r2-trigger-negative` | 1.00 | 1.00 | +0.00 | ผ่าน |

ไม่มี skill ก็ได้ 1.00 ทุกเคส แปลว่าเคสชุดนี้ยังวัดไม่ได้ว่า skill ช่วยอะไร

## 2026-11-12 · security-audit และ design-direction-lookup · เคสละ 3 รอบ (trigger 5 รอบ)

รันด้วย `scripts/evals/plugin-eval.mjs` บนสำเนาที่ลบ `dependencies` · รอบแรกตัวให้คะแนนหลายตัว error เพราะเขียน `(?i)` ในตัว regex (JavaScript ไม่รับ) จึงแก้แล้วรันซ้ำ

| เคส | รอบแรก มี · ไม่มี skill | หลังแก้ มี · ไม่มี skill | อ่านผล |
|---|---|---|---|
| `design-direction-lookup-behaviour` | 0.67 · 0.67 | 1.00 · 0.89 | รอบแรก grader `contrast-checked` error |
| `design-direction-lookup-regression` | 0.50 · 0.50 | 0.67 · 0.83 | รอบแรก grader error · รอบ 2 หมดเวลา 400 วินาที ขยายเป็น 700 · รอบ 3 ตก `font-licence-stated` 1 รอบ |
| `design-direction-lookup-trigger` | 0.00 · 0.00 | 1.00 · 1.00 | เดิม `count:6` นับเท่ากันพอดี คำตอบมีสี 36 ค่าจึงตก · เปลี่ยนเป็นอย่างน้อย 6 |
| `security-audit-regression` | 0.50 · 0.50 | 1.00 · 1.00 | รอบแรก grader error |
| `security-audit-trigger` | 0.80 · 0.00 | 1.00 · 0.00 | skill ช่วยชัด |
| `security-audit-behaviour` | 0.00 · 0.00 | 0.00 · 0.00 | ไม่ได้ให้ Write · หาโฟลเดอร์ `resources/shop-api` ไม่เจอเพราะ `add_dirs` ไม่คัดลอกเข้าโฟลเดอร์ที่รัน · เพิ่ม `fixture.sh` แล้ว **ยังไม่ได้รันยืนยัน** (รอบที่ 4 ถูกหยุดเพราะหน่วยความจำเครื่องไม่พอ) |

ค่าใช้จ่ายรวมของ plugin นี้ในวันนั้นราว $22 (รอยืนยัน) · เคส `-existing` 10 เคสที่วาง `add_dirs` ไว้ใต้ `execution:` ถูกย้ายไปใต้ `context:` และได้ `fixture.sh` · ยังไม่ได้รันยืนยัน
