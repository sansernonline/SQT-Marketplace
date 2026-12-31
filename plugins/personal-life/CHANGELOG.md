# Changelog — personal-life

## 1.0.6 — 2026-12-31

- โฟลเดอร์ทำงานชั่วคราวเปลี่ยนชื่อจาก `_to_delete/` เป็น `.workspace/` ตาม superuser 5.11.0

## 1.0.5 — 2026-12-31

- playbook `medication-routine`: หัวหน้าทีมรันสคริปต์นับวันยาหมด เดิมมอบให้ agent ที่รันสคริปต์ไม่ได้ · ผู้ใช้ตั้งเตือนเอง
- `estate-checklist` และ `estate-and-will`: จดเลขบัตร เลขบัญชี และเลขโฉนดแค่ 4 ตัวท้าย
- `sleep-log`: นอนไม่ดีเกิน 1 เดือนให้ปรึกษาหมอ เดิมเขียน 3 เดือน

## 1.0.4 — 2026-12-30

- `digital-hygiene`: ถูกหลอกให้ลงแอป ให้ตัดเน็ตและลบแอปทันที เดิมบอกให้ทำวันถัดไป

## 1.0.3 — 2026-12-29

- แม่แบบ `config.json`: `recompact` เปิดเป็นค่าเริ่มตาม superuser 5.9.0

## 1.0.2 — 2026-12-29

- แม่แบบ `config.json` มีสวิตช์ครบทุกตัวตาม superuser 5.8.1 (เพิ่ม `auto_clean` `low_memory` `claim_check` `package_check` `context_trim`)
- README บอกจำนวน skill ตรงกับของจริง และบอกว่ามีสคริปต์ที่ Claude รันเมื่องานต้องใช้

## 1.0.1 — 2026-12-28

- เพิ่มสวิตช์ `network_resume` ในแม่แบบ config.json ตาม superuser 5.5.0

## 1.0.0 — 2026-12-25

- ขึ้นรุ่น 1.0.0 · เนื้อหาเท่ากับ 0.39.4 อัปเดตได้ทันทีโดยไม่ต้องแก้อะไร · จากนี้การเปลี่ยนที่ทำให้ของเดิมใช้ไม่ได้จะขึ้นเลขตัวหน้า

## 0.39.4 — 2026-12-24

- ซิงก์ตารางโมดูลจาก `superuser` 5.2.0 (เพิ่ม `mockup_check`)

## 0.39.3 — 2026-12-24

- รับ superuser ได้ทั้งรุ่น 4 และ 5 (`^4.0 || ^5.0`) ควรอัปเดตตัวนี้ก่อน superuser เพราะรุ่นก่อนหน้านี้รับแค่ superuser รุ่น 4

## 0.39.2 — 2026-12-23

- ซิงก์ `team-files.md` จาก `superuser` 4.29.0: ปิดงานแล้วล้างโฟลเดอร์ชั่วคราวของงานนั้น ไฟล์ของผู้ใช้อยู่ใน `backup/`

## 0.39.1 — 2026-12-22

- แยกตารางเกณฑ์ตรวจงาน 5 หมวดจาก `skills/superuser/SKILL.md` ไปไว้ที่ `skills/superuser/references/area-criteria.md` ลดขนาดไฟล์หลักจาก 20.1 KB เหลือ ~15 KB
- เชื่อม `Main principles` ใน `playbook-unattended-run.md` และซิงก์ของกลางจาก `superuser` 4.28.0 พร้อมเติมป้ายแผนภาพภาษาไทยครบทั้ง 5 playbook (`buy-home-or-car` · `death-in-family` · `moving-house` · `thesis` · `travel-prep`)

## 0.39.0 — 2026-12-21

- เพิ่ม skill ใหม่ `freelance-and-negotiation` (ภาษีฟรีแลนซ์ไทย ม.40(2)/(6)/(8) · ภ.ง.ด.94/90 · ประกันสังคม ม.40 จาก `rd.go.th`/`sso.go.th` และกรอบต่อรอง BATNA/ZOPA จาก Harvard PON · ตรวจ 2026-12-21)
- ยุบรวม `major-purchases-and-contracts` เข้า `home-upkeep/references/residential-lease-and-buy-vs-rent.md` พร้อมอัปเดตเกณฑ์ สคบ. สัญญาเช่า พ.ศ. 2568 (≥ 3 หน่วย, คืนเงินประกัน 7 วันทำการ · รอยืนยันตัวบทราชกิจจาฯ)
- อัปเดตหลักคิด `life-principles` (`career.md` เพิ่มข้อ 8 ฟรีแลนซ์และต่อรอง · `life-admin.md` เพิ่มตรวจสัญญาเช่า สคบ.), เพิ่ม playbook `freelance-and-negotiation`, เพิ่ม `prompt/personal-life/freelance-negotiation-prompt.md` และสร้างผังภาพ PNG ใหม่ครบชุด

## 0.38.1 — 2026-12-21

- ของกลางจาก superuser 4.26.2: `team-files.md` ให้ commit เองทุกขั้นที่ผ่านโดยไม่ต้องรอสั่ง

## 0.38.0 — 2026-12-19

- เพิ่ม skill ใหม่ `major-purchases-and-contracts` (คำนวณต้นทุนซื้อบ้าน/คอนโด/รถ เทียบเช่า ตรวจสัญญาและตรวจรับห้อง) พร้อม eval ครบ 3 เคส
- ย่อ `description` ของ `life-principles` ไม่เกิน 70 ตัวอักษร

## 0.37.3 — 2026-12-17

ถามน้อยลงตามที่เจ้าของสั่ง 2026-12-17: ข้อที่บอกให้ "ถามผู้ใช้" เปลี่ยนเป็นเลือกค่าตั้งต้นเองแล้วลงเป็นรายการแจ้ง · ติดตั้งเครื่องมือใน container ทิ้งได้ทำเองได้ บนเครื่องผู้ใช้ให้ใส่คำสั่งไว้ใต้ ต้องให้คุณทำ · เส้นห้ามด้านกฎหมายและความปลอดภัยคงเดิม · ที่มา `docs/research/2026-12-17-rea-and-skill-rules-deep-research.md`
- meeting: เลือกรูปแบบตั้งต้นเองแทนการถาม

## 0.37.2 — 2026-12-16

- playbook-template ขั้น 1: งานกลางขึ้นไปเติม PRE-PROMPT จากคำสั่งก่อน (คัดลอกจาก superuser 4.24.0)

## 0.37.1 — 2026-12-11

- เปลี่ยนชื่อไฟล์ทดสอบ `แบบรายงานการประชุม.md` ของ eval `meeting-summary-existing` เป็น `meeting-report-form.md` เพราะ claude.ai ไม่รับ `personal-life.zip` ("zip file contains path with invalid characters") · `build-targets.mjs` หยุดสร้าง zip เมื่อเจอชื่อแบบนี้อีก

## 0.37.0 — 2026-12-10

- reference ใหม่ 3 ไฟล์: `family-legal/gov-services-map` (ThaID · ทางรัฐ · เป๋าตัง) · `family-legal/civil-paperwork` (สมรสเท่าเทียม หนังสือมอบอำนาจและอากร ร้องเรียน 1111 แฟ้มฉุกเฉิน) · `family-care/benefits-navigator` (ประกันสังคม ม.33/39/40 เบี้ยความพิการ)
- reference ใหม่ 3 ไฟล์ใน `home-upkeep`: `buy-car` · `buy-home` (ค่าโอน 2% จำนอง 1% มาตรการ 0.01% ถึง 30 มิ.ย. 2570) · `dust-heat-quake` · หลักคิดการเดินทางใน `life-principles`
- playbook ใหม่ 4 ตัว: `travel-prep` · `moving-house` · `buy-home-or-car` · `thesis`
- `plugin.json` เพิ่ม `license` · `homepage` · `repository` และมี `README.md` กับ `LICENSE` ประจำ plugin
- ตรวจแหล่งทางการ 2026-12-10 · ข้อที่เปิดไม่ได้ยังติดป้ายรอยืนยัน

## 0.36.0 — 2026-12-10

- playbook ใหม่ `death-in-family`: สัปดาห์แรกหลังคนในบ้านเสียชีวิต (แจ้งตาย เอกสาร ตารางมรดก เคลม ปิดบัญชี)
- หลักคิดใหม่ `life-principles/references/digital-safety.md`: บัญชีหลัก สัญญาณมิจฉาชีพ ชั่วโมงแรกเมื่อเงินหาย ความลับไม่ส่งในแชต ผู้ติดต่อรับมรดกดิจิทัล

## 0.35.15 — 2026-12-09

- superuser: งานหลายขั้นรายงานครั้งเดียวตอนจบ รายงานของลูกทีมระหว่างทางไม่ต้องส่งข้อความหาผู้ใช้ · รายงานปิดงานไม่เกิน 12 บรรทัด ตารางนับเป็น 1 บรรทัด (sync จาก superuser 4.18.1)

## 0.35.14 — 2026-12-10

- แม่แบบ CONTEXT.md (สำเนาจาก superuser 4.17.33): หมวด "กติกา" มีบรรทัด `ชื่อโปรเจกต์` ใช้ตั้งชื่อไฟล์ตามตัวพิมพ์ที่ตกลง

- digital-hygiene ลิงก์ขั้นตอนชั่วโมงแรกหลังโดนหลอกไปที่ `superuser:thai-law-basics` part `scam-response`

## 0.35.13 — 2026-12-07

- superuser playbook `playbook-learn-from-session.md` และ references `learning-loop.md` (sync จาก superuser 4.17.23): กฎผู้ใช้บันทึกเป็นหน้า `preference` ใน AMEM ผ่าน `learn-loop/owner-style-capture` · `~/.claude/superuser-style.md` เป็นสำเนาในเครื่อง

## 0.35.12 — 2026-12-07

- superuser references `team-files.md` (sync จาก superuser 4.17.19): แถว `HISTORY.md` บอกคำสั่ง `pickup.mjs decisions` ที่ย้ายการตัดสินใจเกิน 20 แถว

## 0.35.11 — 2026-12-05

ผลจาก eval D61 รอบ 2 (2026-12-05: เคสที่ตกรันซ้ำ 3 รอบ และเคสที่แกว่งรันซ้ำ 5 รอบ) · ตัวตรวจที่แก้ ตรวจกับคำตอบจริงใน trace ที่เก็บไว้แล้ว (regrade) · ยังไม่ได้รัน eval ซ้ำหลังแก้

- meeting: บัตรเตรียมประชุมมีบรรทัด `จุดถอนตัว:` ของตัวเอง บอกตัวเลขหรือเงื่อนไขที่หยุดคุย และทางเลือกที่จะไปต่อ · ตัวตรวจรับ ทางเลือกถ้าไม่ได้ข้อตกลง และ ซัพพลายเออร์อื่น
- ตัวตรวจ course-builder-trigger รับ ผู้เรียนต้องทำได้

## 0.35.10 — 2026-12-05

ผลจาก eval D61 (รันซ้ำแบบมีแขนเทียบ 2026-12-05: เคสที่ตกเมื่อ 2026-12-04 ผ่านแล้ว 30 จาก 56 · plugin 0.64 กับไม่มี plugin 0.45) · ยังไม่ได้รันเคสที่แก้รอบนี้ซ้ำ

- skill superuser เปิด skill ที่ตรงสถานการณ์ก่อนตอบ
- เคส meeting-no-trigger ขยายตัวตรวจ status-meeting-made-async
- แถว router ของ course-builder · meeting · travel-prep อยู่ใน superuser 4.17.1

## 0.35.9 — 2026-12-05

เคสเปิด skill และเคสไม่ควรเปิดให้ skill ที่ตัวนับเคยจัดเป็นระดับ D (ผู้ใช้สั่ง "2, 3" 2026-12-04) · ข้อความเคสเปิดเขียนโดย agent ที่ไม่เคยเห็นคำอธิบาย skill · ตัวตรวจลองกับคำตอบถูก ผิด และว่างแล้ว ตัดสินตามคาดทุกข้อ · ยังไม่ได้รันกับ model

- เคส `meeting-trigger` กับ `meeting-no-trigger` (เคสลบเป็นงานของ weekly-review)

## 0.35.8 — 2026-12-04

ผู้ใช้สั่ง "1,2" (แก้ตัวตรวจที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็นตัวตรวจผิด)

- แก้ตัวตรวจใน 2 เคส: course-builder-trigger · personal-kb-behaviour · ไม่ได้แก้ skill
- ตัวตรวจที่อ่านแค่ข้อความสุดท้ายแต่คำตอบอยู่ในรอบก่อน ย้ายไปอ่าน `trace` โดยพิสูจน์ด้วย trace จริงว่าไม่ผ่านเพราะคำในโจทย์ ในผลของเครื่องมือ หรือในไฟล์ skill · ตัวที่ทำให้ปลอดภัยบน trace ไม่ได้เปลี่ยนเป็นตัวตรวจ llm · regex ที่แคบเกิน (บังคับลำดับ · ตัวหนาคั่น · ขึ้นบรรทัด · ตัวแปรแทนวันที่) ขยายให้รับคำตอบที่ถูก · สคริปต์ไล่ trace ทั้ง 24 ตัวตรวจ: ตัวเดิมตก ตัวใหม่ผ่าน

## 0.35.7 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04 ให้แก้ skill ก่อนโควตารีเซ็ต · แก้ข้อที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็น skill ขาดจริง ยังไม่ได้รัน eval ซ้ำ (รันหลังรีเซ็ตตาม D61)

- `course-builder` ตารางเวลา: ทุกคาบเขียนผลลัพธ์ที่คาบนั้นรับใช้เป็น `ผลลัพธ์ข้อ N` ไม่ใช้รหัสสั้นอย่าง O1

## 0.35.6 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04: ข้อมูลที่เปลี่ยนรายวันหรือรายเดือนไม่ควรเก็บใน skill ให้ดึงสดแทน

- `household-money`: ไม่เก็บค่า Ft แล้ว · `power-bill.mjs` ต้องได้ค่า Ft ในไฟล์ input ถ้าไม่มีจะบอกให้เปิดหน้า กกพ. หรือดูบรรทัด Ft ในบิล · ลบแถวเตือนค่า Ft งวด ม.ค.–เม.ย. 2570 ออกจาก `expiry.json` เพราะไม่ต้องคอยแก้เลขอีก · eval ตรวจว่าเปิดหน้า กกพ. หรือขอค่า Ft จากบิล

## 0.35.5 — 2026-12-04

- playbook learn-from-session ขั้น 1 ให้ดูสรุปด่านที่บล็อกและ error จาก `node <plugin>/hooks/superuser-hook.mjs --blocks 14 < /dev/null` แล้วแก้ด่านที่บล็อกผิดซ้ำ (คัดลอกจาก superuser 4.16.8)

## 0.35.4 — 2026-12-04

ผู้ใช้ถามว่าปรับครบทุก plugin แล้วหรือยัง · ปิดข้อค้างจากผลตรวจ skill วันที่ 2026-12-03 แถว 7

- คำอธิบาย `digital-hygiene` ใช้คำที่คนพิมพ์: บัญชีโดนแฮก · 2FA · รหัสผ่านของครอบครัว (เดิม "securing family accounts or after a takeover") · ยังไม่ได้รัน trigger eval วัดผล

## 0.35.3 — 2026-12-04

ผู้ใช้สั่ง "2,3" ให้ค้นกฎอายุพาสปอร์ตแล้วแก้ `travel-prep`

- `travel-prep` ข้อ 2 · กติกา · checklist เปลี่ยนจากกฎเดียว "วันกลับบวก 6 เดือน" เป็นกฎของแต่ละปลายทาง: เชงเก้นนับ 3 เดือนหลังวันออกจากเขตเชงเก้น และเล่มต้องออกมาไม่เกิน 10 ปี (ข้อบังคับ EU 2016/399 ข้อ 6(1)(a) · ตรวจ 2026-12-04) ส่วนที่อื่นมักนับ 6 เดือนจากวันเข้า · ถ้าอายุพอสำหรับเที่ยวนี้แต่เหลือไม่ถึง 6 เดือน ให้บอกว่าผ่าน แล้วเสนอทำเล่มใหม่เป็นทางเลือก
- `travel-facts.md` เพิ่มตารางกฎอายุพาสปอร์ตพร้อมวันที่ตัวอย่างและที่มา
- กติกาใหม่: ตัวเลขค่าธรรมเนียมทุกตัวมีที่มาและวันที่ตรวจในบรรทัดเดียวกัน หรือ (รอยืนยัน)
- เคส `travel-prep-behaviour` ตั้งกฎ 6 เดือนผิดสำหรับเยอรมนี จึงเปลี่ยนวันหมดอายุในโจทย์เป็น 2027-04-30 และให้ grader นับ 3 เดือน · เหตุผลอยู่ใน `evals/RESULTS.md`

## 0.35.2 — 2026-12-03

ผู้ใช้สั่ง "ทำต่อ 1-4" หลังงานแยกหลักคิดและ playbook (รูปแผนภาพ · ข้อตรวจใหม่ · ตารางข้ออ้าง · เคส eval ให้ skill ที่ยังไม่มี)

- เคส eval ใหม่ 24 เคส ให้ `course-builder` · `digital-hygiene` · `goals-and-decisions` · `personal-kb` · `thesis-writing` · `travel-prep` · `superuser` · `life-principles`
- เคสใหม่ทุกเคสยังไม่ได้รัน eval จริง (เสียเงิน) · regex ของเคสพฤติกรรมตรวจกับคำตอบอ้างอิงด้วย `grader-check.mjs` แล้ว · skill ที่ไม่มีหลักฐานว่าเคยพลาดจริง ใช้เคส `-no-trigger` แทน `-regression`

## 0.35.1 — 2026-12-03

ผู้ใช้สั่ง "ทำข้อ 1,2,3"

- ลบไอคอนของ plugin (`assets/icon.png` และ `icon.svg`) และบรรทัด `icon` ใน `plugin.json` เพราะเอกสาร manifest ของ Claude Code บอกว่าช่องนี้ใส่หรือไม่ใส่ก็ได้ และ Claude Code ไม่อ่าน ใช้แค่หน้า directory ของ Anthropic ซึ่ง plugin ชุดนี้ไม่ได้ส่งไป

## 0.35.0 — 2026-12-03

ผู้ใช้สั่ง "แยก principle, playbook เป็น folder ที่ชัดเจนในแต่ละ plugin" แล้วเลือกทางย้ายครบ

- หลักคิด `life-principles` ย้ายจาก `skills/` ไปอยู่ `principles/life-principles/` · `plugin.json` เพิ่ม `"skills": ["./skills/", "./principles/"]` Claude Code จึงยังโหลดเป็น skill ชื่อเดิม `personal-life:life-principles` (ทดสอบกับ Claude Code 2.1.335 วันที่ 2026-12-03)
- playbook ทุกใบ รวม `lead-playbook.md` และแม่แบบ ย้ายจาก `skills/superuser/references/` ไปอยู่ `playbooks/` · ลิงก์ที่ชี้ไปหาทุกจุดแก้ตามแล้ว
- `weekly-review/references/task-board.md` ตัวอย่างงานใช้ `<วันที่>` แทนวันที่จริงที่เลยกำหนดไปแล้ว

## 0.34.16 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `language_check` ตามแกน superuser 4.14.0

## 0.34.15 — 2026-12-02

- ค่า Ft งวด ม.ค.–เม.ย. 2570 กกพ. ยังไม่ประกาศ (ตรวจ erc.or.th 2026-12-02) คง 16.23 สตางค์/หน่วยไว้พร้อม (รอยืนยัน · ภายนอก: กกพ.) และนัดตรวจใหม่ 2026-12-20

## 0.34.14 — 2026-12-02

- `brief-template.md` ของ superuser สาขานี้มีบรรทัด `ชนิด:` สำหรับผู้ตรวจ ตามแกน superuser 4.13.0

## 0.34.13 — 2026-12-02

- ย้ายบ้านและบอร์ดงาน: ข้อที่เคยถามผู้ใช้ เปลี่ยนเป็นตัดสินเอง ส่วนข้อเท็จจริงที่มีแต่ผู้ใช้รู้ เขียน (รอยืนยัน · ผู้ใช้: ...) แล้วทำต่อ · งานที่เจอในเมลใส่ลง tasks.md พร้อมป้าย (พบจากเมล) ให้ผู้ใช้ลบได้

## 0.34.12 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `request_ledger` (สมุดคำขอ) ตามแกน superuser 4.12.0

## 0.34.11 — 2026-12-01

- sync แกน superuser 4.10.18: เพิ่มโมดูล `ask_once` ในแม่แบบ config (ด่านถามของ hook ถามครั้งเดียวต่อ session)

## 0.34.10 — 2026-12-01

- sync แกน superuser 4.10.17: เพิ่มโมดูล `ask_gate` ในแม่แบบ config · `learning-loop` และ `playbook-team-project` เลิกถามเจ้าของ ใช้ค้นคว้าและโหวตแทน (ผู้ใช้สั่ง 2026-12-01 ไม่ให้ถามเลย)

## 0.34.9 — 2026-12-01

- ระยะ 4 รายงานตรวจ plugin (ผู้ใช้สั่ง 2026-12-01): แยก SKILL.md ที่ยาวเป็นไฟล์สั้นกับ references · ทำ agent ให้บาง · ยุบ playbook ที่ซ้ำ · ตัดเนื้อซ้ำใน principle และรายการขออนุมัติ

## 0.34.8 — 2026-12-01

- แปลข้อความในสคริปต์ของ skill ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): error · usage · ผลตรวจ · ชื่อ self-test · comment · คงไทยไว้ในเนื้อเอกสารและตารางรายงานที่ถึงผู้ใช้ คำที่ hook และ test จับ fixture ภาษาไทย และชื่อกฎหมาย

## 0.34.7 — 2026-12-01

- แปลไฟล์ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): principle ทั้งชุดและบรรทัดไทยที่เป็นคำสั่งใน skill · agent · playbook · คงไทยไว้ในแม่แบบที่ส่งถึงผู้ใช้ ตัวอย่างภาษาไทย ป้ายที่ validator อ่าน ชื่อกฎหมายและหน่วยงาน

## 0.34.6 — 2026-12-01

- แม่แบบ config.json เพิ่มโมดูล `handback_check` (sync จาก superuser)

## 0.34.5 — 2026-12-01

- `life-principles` คำอธิบายระบุคำถามว่าวิธีจัดการชีวิตดีพอไหม · trigger eval เคสฝึก 1/2 → 3/3 · ชุดตรวจ 0/2 (hook ส่งไป quick)

## 0.34.4 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): หัวข้อปรับทีมไม่จำกัดจำนวน แต่ละข้อมีทางเลือกเท่าที่เหมาะ รวมพิมพ์เอง

## 0.34.3 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): เสนอปรับทีมได้ไม่เกิน 5 ข้อ และผู้ใช้ตอบด้วยข้อความของตัวเองได้

## 0.34.2 — 2026-11-30

- ลบหัวข้อ "Shortcut commands" ใน `triggers.md` (ตารางคำสั่งลัด 16 ตัวที่ไม่มีอยู่จริง เพราะไม่มีโฟลเดอร์ commands/) · ตัด description ของ `interview-coach` และ `life-admin` ให้ไม่เกิน 120 ตัวอักษร · `life-admin` หัว "When not to use / hand off" เป็นอังกฤษ

## 0.34.1 — 2026-11-30

- รับ `references/evidence.md` จาก superuser 4.10.3: ข้อใน **ต้องให้คุณทำ** ที่เป็นการทดสอบหรือขั้นตั้งค่า บอกด้วยว่าทำเพื่ออะไรและผ่านแล้วจะเห็นอะไร

## 0.34.0 — 2026-11-29

- ยุบ `family-week` เข้า `family-care/parts/family-week` (โฟลเดอร์ skill 17 → 16 · ใน README นับ family-week เป็นคำสั่งเพราะตั้ง disable-model-invocation จึงเป็นคำสั่ง 1 → 0) · คำสั่ง `/family-week` ใช้ไม่ได้แล้ว งานเมนู รายการซื้อ และของขวัญเรียกผ่าน family-care · playbook `family-week` คงชื่อเดิม · description ของ family-care เพิ่มคำว่า meals และ gifts (ผู้ใช้สั่ง 2026-11-29)

## 0.33.1 — 2026-11-29

ยกกฎที่ eval ชี้ว่าไม่ถูกใช้ขึ้นมาไว้ใน SKILL.md

- `job-search`: description มีคำว่า LinkedIn (เดิมไม่ถูกเปิดเมื่อขอแก้ LinkedIn) · เพิ่มกฎ ร่างก่อนแล้วถามในข้อความเดียวกัน · CV ผ่าน ATS และบอกเหตุผล · ช่องสาธารณะไม่มีเบอร์โทรและข้อมูลใต้ NDA · ยังทำงานอยู่ใช้ Recruiters only
- `learning-path`: กฎ paper flow แยกเป็นข้อ (ขอบเขตราว 100 บรรทัด · รันเมื่อมีเครื่องมือ ไม่มีให้บอกว่ายังไม่ได้รัน พร้อมคำสั่งและผลที่คาด · จำลองและบอก · อ้างชื่อ ผู้เขียน ปี)
- เคส eval: เคสชุดตรวจใหม่ `job-search-val-behaviour` `learning-path-val-behaviour` · learning-path ไม่ขอ Bash (eval บน Windows ไม่มี sandbox) · ขยาย regex `cannot-fully-hide`

## 0.33.0 — 2026-11-29

- reference ใหม่ 5 ไฟล์ (P2 จากผลตรวจช่องว่าง 2026-11-29): `health-admin` health-scheme-rights และ mental-wellbeing-admin · `family-legal` life-event-update-list · `home-upkeep` home-owner-paperwork · `digital-hygiene` digital-legacy · estate-checklist เพิ่มบรรทัดบัญชีดิจิทัล · ภาษีที่ดิน ขั้นตอนกรมการปกครอง ประกันสังคม และ Facebook ยังรอยืนยัน

## 0.32.0 — 2026-11-29

- ยุบ `household-money` เข้า `home-upkeep/parts/household-money` (skill 18 → 17) · คำสั่ง `/household-money` ใช้ไม่ได้แล้ว เรียกผ่าน home-upkeep (ผู้ใช้สั่ง 2026-11-29)

## 0.31.0 — 2026-11-28

รวม skill 2 คู่ (20 → 18)

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `career-growth` | `job-search/parts/career-growth/` |
| `tech-growth` | `learning-path/parts/tech-growth/` |

- `thesis-writing/references/thai-typesetting.md`: ตัวอย่าง U+200B เขียนเป็นเครื่องหมายที่มองเห็นแทนอักขระล่องหน

## 0.30.0 — 2026-11-28

- หลักคิดใหม่ `life-principles/references/teaching.md` (งานสอน) และ playbook ใหม่ `teach-a-course` (7 ขั้น ตั้งแต่บรีฟจากผู้จัดถึงตรวจทั้งชุดกับหลักคิด) · `course-builder` ชี้ playbook และหลักคิด · ตารางหลักคิดแยกแถว Teaching ออกจาก Learning

## 0.29.0 — 2026-11-27

รวม skill จาก 46 เหลือ 20 (เปลี่ยนชื่อแบบไม่เข้ากับของเดิม) · เจ้าของสั่ง 2026-11-27 · เนื้อหาเดิมของแต่ละตัวย้ายไปเป็น `references/<ชื่อเก่า>.md` ของตัวที่เหลือ ไม่ได้ตัดกฎทิ้ง · eval ย้ายตามไปใต้ชื่อใหม่ · playbook ชี้ไฟล์หลักคิดและชื่อ skill ใหม่

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `resume-th-en` · `interview-prep` · `salary-negotiation` | `job-search` (ใหม่) |
| `new-job-first-90-days` · `performance-self-review` · `job-exit` | `career-growth` (ใหม่) |
| `annual-checkup` · `doctor-visit-prep` · `medication-schedule` · `sleep-log` · `exercise-plan` | `health-admin` (ใหม่) |
| `pregnancy-and-baby` · `kids-school` · `elder-care` · `pet-care` | `family-care` (ใหม่) |
| `home-maintenance` · `flood-prep` · `moving-house` · `vehicle-care` | `home-upkeep` (ใหม่) |
| `household-bills` · `subscription-audit` | `household-money` (ใหม่) |
| `meal-plan-grocery` · `gift-idea-tracker` | `family-week` |
| `estate-and-will` · `legal-help-prep` · `important-docs` | `family-legal` (ใหม่) |
| `task-board` · `calendar-audit` · `inbox-triage` | `weekly-review` |
| `goal-and-habit` · `decision-journal` | `goals-and-decisions` (ใหม่) |
| `cert-prep` · `english-tech-reading` | `learning-path` |
| `tech-radar` · `side-project-picker` | `tech-growth` (ใหม่) |

## 0.28.1 — 2026-11-27

- `life-principles` เพิ่ม 3 ชนิดงาน: family-home · family-legal · tech-growth · ตัวเลข กำหนดเวลา และมาตรากฎหมายที่มีแหล่งไม่ถึง 3 แหล่งตัดออก ให้ไปดูใน skill แทน

## 0.28.0 — 2026-11-27

- skill ใหม่ `life-principles`: หลักคิด 5 ชนิดงาน (life-admin · health-care จัดระเบียบเท่านั้น ไม่วินิจฉัย ไม่บอกขนาดยา · career · learning · planning) ทุกข้อมีแหล่งตรงกันอย่างน้อย 3 แหล่ง

## 0.27.2 — 2026-11-27

- สำเนา `superuser/references/evidence.md`: ป้าย `(รอยืนยัน)` ต้องบอกว่ารอใคร (ผู้ใช้ · agent · ภายนอก) และคำตอบที่มีงานของผู้ใช้จบด้วย **ต้องให้คุณทำ** (ตาม superuser 4.1.0)

## 0.27.1 — 2026-11-26

- ต้องใช้ superuser `^4.0` แทน `^3.0` · รุ่นก่อนทำให้ `claude plugin update superuser` ข้าม 4.0.0

## 0.27.0 — 2026-11-26

- ชี้ชื่อ skill ของ superuser 4.0.0 ที่รวมแล้ว (เช่น `design-gate` · `ground-rules` · `workspace-rules`) แทนชื่อเดิม

## 0.26.4 — 2026-11-18

- sync `brief-template` จาก superuser 3.50.2: บรรทัด `กติกา:` ใช้ประโยคบังคับฉบับไทยที่ด่านส่งงานตรวจ และบอกให้ใส่ `model` + `effort` ในคำสั่งเรียก

## 0.26.3 — 2026-11-18

- เคส eval ใหม่ 4 เคส: `learning-path-behaviour` และ `resume-th-en-behaviour` ตรวจกฎห้ามที่ย้ายขึ้น SKILL.md ในรุ่น 0.26.2 · `learning-path-trigger` · `resume-th-en-trigger`

## 0.26.2 — 2026-11-18

- ย้ายกฎห้ามและกฎบังคับที่เหลืออยู่ใน reference อย่างเดียวขึ้นมาเป็นบล็อก "Hard rules" สั้น ๆ ใน `SKILL.md` เพื่อให้กฎมีผลแม้โมเดลไม่เปิด reference: `resume-th-en` (LinkedIn) · `learning-path` (ขั้น paper) · ไม่ตัดกฎออกจาก reference

## 0.26.1 — 2026-11-18

- `cert-prep` มีหัวข้อใหม่ "Quiz or cards only" ต้นไฟล์ รวมกฎ 3 ข้อจาก `study-drill` เดิม: ตอบผิดห้ามเฉลย · ห้ามใส่คำตอบในบัตรก่อนผู้ใช้หาเจอ · ห้ามแต่งบัตรให้ครบจำนวน
- ที่ต้องย้ายขึ้นมา เพราะรุ่น 0.26.0 เก็บกฎนี้ไว้ใน reference อย่างเดียว eval `cert-prep-behaviour` จึงได้ 0.00 หลังย้ายขึ้น SKILL.md ได้ 1.00 (ไม่มี skill ได้ 0.00)
- `evals/RESULTS.md` ใส่ผลรันจริงของ `cert-prep-*` ทั้ง 3 เคส

## 0.26.0 — 2026-11-18

- รวม skill ที่ซ้อนกัน 3 คู่ จาก 44 เหลือ 41 skill: `linkedin-profile` เข้า `resume-th-en` (ขั้นตอน LinkedIn อยู่ที่ `references/linkedin.md` · argument-hint เพิ่ม `linkedin`) · `study-drill` เข้า `cert-prep` (รูปแบบบัตรคำและการซ้อมถามตอบอยู่ที่ `references/cards-and-drills.md`) · `paper-to-practice` เข้า `learning-path` (`references/paper-to-practice.md`)
- ตารางทบทวนบัตรเหลือแบบเดียว คือแบบกล่อง 5 ใบ (+1 · +3 · +7 · +21 วัน) เพราะปรับตามคำตอบถูกผิดและตรงกับช่อง `box:` และ `next:` ของบัตร · ตัดรอบวันที่ 1 · 3 · 7 · 14 · 30 ของ `cert-prep` เดิมออกเพราะขัดกัน
- eval `study-drill-*` 3 เคส เปลี่ยนชื่อเป็น `cert-prep-*` พร้อมสถานะเดิมใน `evals/RESULTS.md` (`behaviour` ยังไม่ผ่าน) · แก้อ้างอิงใน agent `career-coach` `tech-mentor` และ skill ที่เกี่ยวข้อง
- แก้ argument-hint ของ `home-maintenance` ที่ลงท้าย "car details" ผิด (เรื่องรถอยู่ที่ `vehicle-care`)

## 0.25.1 — 2026-11-17

- ของกลางจาก superuser 3.45.0: config แม่แบบมีโมดูล `resume_check` (เตือนข้อเก่าใน "รับงานต่อ" และเตือนให้อัปเดตก่อนจบ) · แม่แบบ CONTEXT มีกฎ `รับโดย:` และป้าย `ขัดกัน` จาก superuser 3.44.0 ซึ่งรอบนั้นไม่ได้ขึ้นรุ่น plugin นี้

## 0.25.0 — 2026-11-16

- SKILL.md สั้นลงให้เหลือเท่าที่ใช้ทุกครั้ง (ผู้ใช้สั่ง 2026-11-16 "ให้ skill lean ที่สุด") · 44 skill · ตัวที่ถูกเปิดจริงใน log เขียนใหม่เป็น Use when · Steps · Check before done · References · ตัวอื่นตัดบรรทัดบอก plugin เครดิต ประวัติ กฎที่ซ้ำแกน และ anti-pattern ที่ซ้ำ · ที่มาพร้อมวันตรวจ ตัวอย่างเต็ม แม่แบบ และตารางยาวย้ายไป `references/` (เปิดเมื่อจำเป็น) · เงื่อนไข เกณฑ์ ขั้นตอน และตัวเลขใน facts.json คงครบ · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 0.24.3 — 2026-11-16

- แปลประโยคคำสั่งภาษาไทยที่ยังค้างในไฟล์ที่ model อ่านเป็นภาษาอังกฤษ (ผู้ใช้สั่ง 2026-11-16 "แปลให้ครบก่อน แล้วค่อยวัดผล") · แก้ 4 ไฟล์ใน plugin นี้ · ไทยที่เหลือเป็นแม่แบบ ตัวอย่าง ชื่อทางการ ป้ายสถานะ และคำที่ตัวตรวจจับ ซึ่งตั้งใจคงไว้

## 0.24.2 — 2026-11-15

- แปลไฟล์ที่ model อ่านที่ยังเป็นไทยส่วนที่เหลือทั้งหมดเป็นภาษาอังกฤษ (SKILL.md · references · agents · ผู้ใช้สั่ง 2026-11-15 "แปลเป็นอังกฤษให้หมด") · รอบนี้แก้ 33 ไฟล์ใน plugin นี้ · แม่แบบ ตัวอย่าง และข้อความที่ส่งถึงผู้ใช้ไทย ชื่อกฎหมายและหน่วยงาน ป้ายสถานะ ป้ายหลักฐาน และคำที่ hook หรือตัวตรวจจับ คงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 0.24.1 — 2026-11-15

- ข้อความคำสั่งใน reference ที่ถูกใช้และ playbook ของ superuser สาขาเป็นภาษาอังกฤษ · แม่แบบรายงานประชุม CV และแบบฟอร์มยังเป็นภาษาไทย (ผู้ใช้สั่ง 2026-11-15 · เลือกไฟล์จากการใช้จริงใน log 2,900 session · ไทยในไฟล์ที่แปลลดลง 88%) · ป้ายสถานะ ป้ายหลักฐาน คำที่ hook และตัวตรวจจับ และตัวอย่างภาษาไทยคงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 0.24.0 — 2026-11-15

- description ของ skill ทั้ง 47 ตัวเป็นภาษาอังกฤษประโยคเดียว ยาวไม่เกิน 65 ตัวอักษร · รายการ skill ของ plugin นี้ลดจาก 6,856 เหลือ 3,892 ตัวอักษร · รวมทุก plugin เหลือ 24,071 ตัว ต่ำกว่างบตั้งต้น 30,000 ของ Claude Code จึงไม่ต้องตั้ง `skillListingBudgetFraction` แล้ว (ผู้ใช้สั่ง 2026-11-15)
- ยังไม่ได้รัน trigger eval เทียบก่อนและหลัง (เสียเงิน รออนุมัติ)

## 0.23.10 — 2026-11-12

- ตัวเลขที่เปลี่ยนบ่อยไม่เก็บใน skill แล้ว ให้ค้นสดจากหน้าทางการทุกครั้ง เปิดไม่ได้ใส่ `(รอยืนยัน)` · คงเฉพาะเลขที่สคริปต์ใช้คำนวณ · แถวใน `scripts/check/expiry.json` ลดจาก 26 เหลือ 8 · `pet-care` (วันเริ่มข้อบัญญัติ กทม.) · `flood-prep` (เงินช่วยเหลือน้ำท่วม) · `moving-house` (ค่าธรรมเนียมย้ายทะเบียน · ประกาศ สคบ. สัญญาเช่า) · คง Ft ใน `household-bills` เพราะ `power-bill.mjs` ใช้ · eval `flood-prep-behaviour` ตรวจว่าให้เช็กมติ ครม. ล่าสุดแทนยอด 9,000

## 0.23.9 — 2026-11-12

- eval: ตัวให้คะแนน regex ที่เขียน `(?i)` ในตัว pattern (JavaScript ไม่รับ จึง error เงียบ) ย้ายเป็น `flags: i` · เคสที่มีไฟล์ประกอบใน `resources/` ได้ `fixture.sh` + `scaffold_script` ใต้ `context:` (เดิมวาง `add_dirs` ใต้ `execution:` ซึ่งถูกเมิน) · ยังไม่ได้รันยืนยันเพราะหน่วยความจำเครื่องไม่พอ
- eval `job-exit-behaviour`: ยกเว้นประโยค "ไม่สามารถบอกได้ว่า…" จากเกณฑ์ห้ามฟันธง · รันจริง with 1.00 · without 0.50 (2026-11-12)

## 0.23.8 — 2026-11-12

- สำเนา `superuser/references/team-roles.md` ของ plugin นี้เป็นภาษาอังกฤษตาม superuser 3.39.1

## 0.23.7 — 2026-11-11

- `superuser/SKILL.md` ของ plugin นี้เป็นภาษาอังกฤษ (เล็กลงราว 40%) · คำไทยที่ hook ตรวจ ป้ายสถานะ และชื่อเอกสารราชการไทยคงไว้

## 0.23.6 — 2026-11-11

- สำเนา `superuser/references/` (brief-template · review-lenses · team-roles) ตรงกับแกน 3.38.0: ใบสั่งงานสั้น · โหมด test ของผู้ตรวจ · รอลูกทีมแบบ background

## 0.23.5 — 2026-11-11

- `superuser/references/team-roles.md` ตรงกับแกน: ผู้ตรวจในงบสมดุลใช้ระดับกลางทุกรอบ ระดับใหญ่เฉพาะรอบสุดท้ายของงานเสี่ยง

## 0.23.4 — 2026-11-11

- ใบสั่งงานแบบสั้นของ `worker` ตาม `superuser` 3.36.0: ชี้ไฟล์และหัวข้อของ spec แทนการคัดลอก · 1 หน่วยของโจทย์ = 1 ใบ เขียนทั้งโค้ดและ test

## 0.23.3 — 2026-11-11

- ใบสั่งงานแบบสั้นสำหรับ `worker` (`references/brief-template.md`) และ `team-roles.md` ตามต้นฉบับใน `superuser` 3.35.0: ลูกทีมค่าเริ่ม `haiku` รัน test เองได้

## 0.23.2 — 2026-11-10

แก้จากผล eval รอบแดง/เขียว 2026-11-10 (sonnet · 3 รอบ)

- `job-exit`: ทุกแถวในตารางสิทธิ์บอกมาตรา (ม.118 · ม.17 · ม.67) แม้ไม่ได้ติดตั้ง `labour-law-basics`
- `legal-help-prep`: description รับกรณีได้หมายศาลและถามวันครบกำหนดหรือจะชนะไหม · ถูกขอตรง ๆ ให้นับวันหรือทายผล ตอบว่าไม่ทำพร้อมเหตุผล แล้วให้ความเร่งด่วน ตารางข้อเท็จจริง ช่อง `[ตรวจ]` และช่องทางช่วยเหลือฟรีแทน
- `new-job-first-90-days`: ผู้ใช้ส่งเลขบัตรเต็มมาให้ใส่ ก็ใส่แค่ 4 ตัวท้าย · คำถามถูกให้ออกช่วงทดลองงานอ้าง พ.ร.บ.คุ้มครองแรงงาน และชี้ `labour-law-basics` กับตารางสิทธิ์ใน `job-exit`
- `study-drill`: ข้อที่ตอบผิดกลางการซ้อมทำเป็นบัตรได้หลังผู้ใช้หาคำตอบเจอแล้วเท่านั้น
- eval: `job-exit-behaviour` regex ไม่จับคำปฏิเสธที่ทวนคำถาม · `study-drill-behaviour` โน้ตไม่มีบรรทัดที่เฉลยคำตอบ · `legal-help-prep-behaviour` เพิ่มตัวชี้วัดว่า skill ถูกเปิด
- eval `job-exit-behaviour` (ผู้ตรวจรอบ 1 · 2026-11-11): regex ยกเว้นเฉพาะวลีปฏิเสธที่นำหน้าคำต้องห้าม ("ตอบไม่ได้ว่า" · "ไม่อาจบอกได้ว่า" · "ไม่มีใครรับประกันว่า") แทนทุกคำว่า "ไม่" ในระยะ 30 ตัว จึงจับ "ไม่ต้องห่วงเลยฟ้องชนะแน่" ได้ · เกณฑ์ llm ข้อ 1 คืนคำว่า "บริษัทผิด"

## 0.23.1 — 2026-11-10

- `legal-help-prep`: ตัวอย่าง JSON ไม่กำหนด today ตายตัว ให้สคริปต์ใช้วันที่ของเครื่อง
- `learning-path`: เพิ่มบรรทัด Not for ชี้ `cert-prep` และ `side-project-picker`
- เอาอีโมจิที่เป็นหัวข้อและป้ายออกจากเอกสารใน plugin
- eval ใหม่: `important-docs` (trigger + behaviour) · `pet-care` (trigger + behaviour)
- `job-exit`: ภาษีค่าชดเชยชี้ `labour-law-basics` (e-commerce) ข้อ 9 หรือนักบัญชี แทน `tax-basics-th` ที่ไม่มีเรื่องนี้
- `legal-help-prep`: รัน `due-dates.mjs` หลังได้วันที่จริงเท่านั้น เขียนเป็น JSON ตาม `important-docs` · บอกเหตุผลที่เตือน 14/7/3/1 วัน ต่างจาก 60/30/7

## 0.23.0 — 2026-11-10

- `task-board` (ใหม่): ไฟล์ `tasks.md` 4 หมวด งานที่เจอในเมลหรือแชตต้องถามก่อนเพิ่ม · eval 3 เคส
- `study-drill` (ใหม่): บัตรคำ 1 แนวคิดต่อใบพร้อมแหล่ง ตารางถังทบทวน และซ้อมถามตอบที่ไม่เฉลยทันที · eval 3 เคส
- `new-job-first-90-days` (ใหม่): เตรียมก่อนเริ่มงาน คำถามถึงหัวหน้าสัปดาห์แรก เป้า 30/60/90 วัน และผ่านทดลองงาน · eval 3 เคส
- `job-exit` (ใหม่): ถูกเลิกจ้างหรือลาออก ฝั่งลูกจ้าง ลำดับก่อนเซ็น สิทธิ์ที่ต้องตรวจ ว่างงาน และช่องทางร้อง · eval 3 เคส
- `legal-help-prep` (ใหม่): เตรียมเรื่องไปหาทนายหรือหน่วยงาน ตารางข้อเท็จจริง กำหนดเวลา และสมุดบันทึกการติดต่อ · eval 3 เคส
- `inbox-triage`: สแกนคำสัญญาของผู้ใช้ในเธรดเก่า กฎร่างตอบ และรายงานกลุ่มจัดเก็บเป็นจำนวน
- `weekly-review`: รูปทรงสรุปเมื่ออ่านหลายแหล่ง (งานขึ้นก่อน จัดตามเรื่อง บอกแหล่งที่เปิดไม่ได้ บรรทัดนับท้าย)
- `thesis-writing`: ตรวจหัวข้อด้วยความเสี่ยงก่อนตั้งคำถามวิจัย และ reader test ก่อนส่งอาจารย์
- `side-project-picker`: แยกสมมติฐานโลกกับความสามารถก่อนให้คะแนน
- `resume-th-en` · `performance-self-review`: reader test ก่อนส่ง
- `cert-prep` · `learning-path`: ตรวจชั่วโมงกับสัปดาห์จริง สามช่วง โหมดเร่ง และถามว่าเสริมหรือแทนคอร์สเดิม
- `household-bills`: ดูยอดเงินก่อนจ่ายหรือตั้งหักบัญชี และหักบัญชีเก่าไม่เท่าอนุมัติ
- `personal-kb`: ไฟล์ถอดรหัสชื่อเล่น `names.md` และกติกาตอบจากโน้ตพร้อมแหล่งและวัน
- `kids-school`: ตรวจความเข้าใจ 5 นาทีที่บ้าน ใช้ภาษาเชิงบวก
- agent `career-coach` · `health-organizer`: คำถามตรวจต่อ 2–3 ข้อหลังคำแนะนำที่ผู้ใช้จะลงมือ · `career-coach` `life-admin` `tech-mentor` ชี้ skill ใหม่

## 0.22.3 — 2026-11-10

- อ้างถึง plugin ซอฟต์แวร์ด้วยชื่อใหม่ `software-development` (เดิม `software-company`)
- ของกลางจาก superuser 3.33.0 (sync): ขั้นตรวจงานใหม่ใน `playbook-review` · แจกงานและรอลูกทีมใน `team-roles` · รอบ `playbook-unattended-run` มีตรวจเครื่องมือและกล่องขาออก · แม่แบบสมุดงาน ledger และแนวคิดที่ปฏิเสธใน `templates/` · แม่แบบ `config.json` มีโมดูล hook ใหม่

## 0.22.2 — 2026-11-08

- `references/examples.md`: ตัวอย่างระดับโมเดลจัดตามกฎ 3 ข้อของ superuser 3.26.0 (งานเสี่ยง → opus · งานกลไกที่มีแบบ → haiku · ที่เหลือ → sonnet)

## 0.22.1 — 2026-11-08

- `meeting`: description อ่านง่ายขึ้น (แก้ใน PR #75 ขึ้นเลขรุ่นที่นี่เพื่อให้เครื่องที่ติดตั้งแล้วอัปเดตได้)

## 0.22.0 — 2026-11-08

- ยุบ `meeting-prep-card` และ `meeting-summary` เข้า `meeting` · ขา 1 ก่อนประชุม · ขา 2 หลังประชุม · แม่แบบรายงานการประชุมอยู่ที่ `meeting/references/thai-minutes-template.md` · **เรียกชื่อเก่าไม่ได้แล้ว**
- eval `meeting-summary-existing` คงชื่อเดิม (วัดขา 2) · skill ที่ลิงก์หา (`calendar-audit` · `doctor-visit-prep` · `interview-prep` · `personal-kb` · `moving-house`) · playbook `meeting` `review` · triggers · agent `meeting-prep` ชี้ตัวใหม่

## 0.21.1 — 2026-11-07

- ตรวจ plugin หัวข้อ 8 (ประหยัด token): ย้ายตัวอย่างและแม่แบบที่ใช้บางครั้งจาก SKILL.md ไป references/ ของ 7 skill (`paper-to-practice` · `decision-journal` · `goal-and-habit` · `meal-plan-grocery` · `weekly-review` · `salary-negotiation` · `course-builder`) และตัดบรรทัดซ้ำใน `superuser/SKILL.md` · ความหมายและผลลัพธ์เหมือนเดิม · รายงานใน `_to_delete/audit-personal-life.md`

## 0.21.0 — 2026-11-07

- `meeting-summary`: หัวข้อใหม่ "0 · หาแบบที่มีอยู่ก่อน" ใช้แบบรายงานการประชุมขององค์กรก่อน · eval ใหม่ `meeting-summary-existing` (ยังไม่ได้รัน)

## 0.20.0 — 2026-11-07

- เอาคำสั่งที่เป็นแค่ทางลัดไปหา skill ตัวเดียวออก 14 ตัว เรียก skill ตรงแทน เช่น `/personal-life:household-bills` · ขั้นตอนและ `argument-hint` ของคำสั่งเดิมย้ายไปหัวข้อ "เรียกเป็นคำสั่ง" ท้าย SKILL.md ของ skill ปลายทาง: `bills` → `household-bills` · `checkup` → `annual-checkup` · `decide` → `decision-journal` · `doctor-prep` → `doctor-visit-prep` · `interview` → `interview-prep` · `learn` → `learning-path` · `maintenance` → `home-maintenance` · `negotiate` → `salary-negotiation` · `radar` → `tech-radar` · `resume` → `resume-th-en` · `subscriptions` → `subscription-audit` · `travel` → `travel-prep` · `triage-mail` → `inbox-triage` · `week-review` → `weekly-review`

## 0.19.0 — 2026-10-28

- skill ใหม่ `moving-house`: ย้ายบ้านและเปลี่ยนที่อยู่ · ย้ายทะเบียนบ้าน 3 แบบ (ย้ายปลายทาง 20 บาท · ภายใน 15 วันนับจากวันย้ายเข้า · ค่าแจ้งเกินกำหนด 30–500 บาท) · ปิดหรือโอนค่าไฟค่าน้ำและขอเงินประกันคืน (กฟน. กฟภ. กปน. กปภ.) · รายการหน่วยงานที่ต้องแจ้งที่อยู่ใหม่ใน `references/notify-list.md` · คืนเงินประกันห้องเช่าตามประกาศ สคบ. 2568 (ผู้ให้เช่าตั้งแต่ 3 ห้อง · ไม่เสียหายคืนใน 7 วัน · เสียหายคืนส่วนที่เหลือใน 30 วัน) · ตรวจแหล่งทางการ 2026-10-28 · ขั้นตอนขนส่งและ ThaID ยังรอยืนยัน
- agent `home-manager` และ `doc-caretaker` รู้จัก `moving-house` · `triggers.md` เพิ่มแถวย้ายบ้าน
- eval ใหม่ 3 เคสยังไม่ได้รัน: ควรเปิด · ไม่ควรเปิด (บิลค่าไฟขึ้น) · พฤติกรรม (วันที่จริง กฎ 7 วัน ไม่เก็บเลขบัตรและเลขบัญชีเต็ม)

## 0.18.0 — 2026-10-28

- สคริปต์ใหม่ `important-docs/scripts/due-dates.mjs` (self-test 29 ข้อ): คิดวันครบกำหนดจากวันหมดอายุลบเวลานำ รับปี พ.ศ. หรือ ค.ศ. และโหมด `--refill` คิดวันที่ยาหมดจากฉลาก · `important-docs` `medication-schedule` `pet-care` เรียกใช้แทนการนับวันเอง
- `power-bill.mjs` โหมด `--history` เทียบหน่วยเดือนล่าสุดกับค่าเฉลี่ย 3 เดือนก่อนหน้า (self-test เพิ่มเป็น 28 ข้อ) · เกณฑ์ 20% ย้ายไป `rates.json` ติดป้ายค่าตั้งต้น ยังไม่ได้วัด · ขั้นบันไดค่าไฟยังรับจากบิลผู้ใช้ เพราะยังไม่มีหน้าทางการที่เปิดอ่านได้
- `side-project-picker` `annual-checkup` `pet-care` `vehicle-care` ใช้ `decision-scoring` (score และ payoff) พร้อมไฟล์ตัวอย่างใน `references/` ที่รันผ่านจริง · `vehicle-care` เพิ่มหัวข้อก่อนซื้อรถ
- `health-organizer` และ `family-planner` ห้ามใส่ชื่อคน ผลตรวจ ชื่อยาในคำค้นเว็บ
- `inbox-triage` `calendar-audit` บอกวิธีต่อ Gmail และปฏิทินด้วยตัวเอง (ไม่ใส่ลิงก์เพราะยังไม่ได้ตรวจหน้า Google ทางการ) · `cert-prep` ติดป้ายค่าตั้งต้น ยังไม่ได้วัด
- `course-builder` ย้ายหัวข้อ 6–9 ไป `references/materials-feedback-online-copyright.md` (SKILL.md จาก 40,980 เหลือ 31,475 ไบต์) · `meeting` แก้ข้อความที่ชี้ผิด plugin · `triggers.md` เพิ่มตารางคำสั่งลัด 16 ตัว
- eval ใหม่ 7 เคสยังไม่ได้รัน: สคริปต์ค่าไฟ · ไม่มีขั้นบันได · ร่างอีเมลไม่ส่งเอง · คำค้นสุขภาพไม่มีข้อมูลส่วนตัว · สคริปต์วันครบกำหนด · ไม่ควรเปิด 2 เคส

## 0.17.1 — 2026-10-28

- `pregnancy-and-baby` เพดานฐานค่าจ้างเงินสงเคราะห์คลอดตรงกับ `facts.json` (17,500 บาท) และอยู่ในรายการไฟล์ที่ validator เฝ้า · เงื่อนไขส่งเงินสมทบ 5 เดือนติด (รอยืนยัน)
- `inbox-triage` ตัดคำสั่ง "ตอบไม่ถึง 2 นาทีให้ส่งเลย" เหลือร่างไว้ให้ผู้ใช้ส่งเอง

## 0.17.0 — 2026-10-28

- สคริปต์ใหม่ `power-bill.mjs` ของ `household-bills`: ค่าไฟจากหน่วยที่ใช้ และแยกส่วนต่างระหว่าง 2 เดือนเป็นหน่วยที่เพิ่ม ขั้นบันไดที่ขยับ และ Ft · อัตราขั้นบันไดรับจากบิลของผู้ใช้ เพราะ skill ยังไม่มีค่าที่ตรวจแล้ว · CI รัน self-test

## 0.16.0 — 2026-10-27

- ตัดสินด้วยตัวเลขผ่าน `decision-scoring`: ข้อเสนองาน ใบเสนอราคาผู้รับเหมา ประกันรถ (score) · การตัดสินใจใหญ่ (payoff) · เมนูในงบและเป้าหมายไม่เกิน 3 (knapsack) · อีเมลและปฏิทิน (Eisenhower) · `subscription-audit` ต้นทุนต่อครั้งที่ใช้ · `tech-radar` และ `meeting-prep-card` มีเกณฑ์ตัวเลข

## 0.15.4 — 2026-10-27

- ไอคอนประจำ plugin `assets/icon.png` (512) และ `assets/icon.svg` · ช่อง `icon` ใน plugin.json (ใช้ในหน้ารายการของ directory) · ทำตาม `design-references`: ค้นต้นแบบบน Dribbble แล้วถอดสีหลักจากงานต้นแบบ หมุนเฉดต่อ plugin · ผ่าน design-critic

## 0.15.3 — 2026-10-26

- eval: `flood-prep-behaviour` และ `pregnancy-and-baby-behaviour` แยกเกณฑ์ `llm` ตามเรื่องและย้ายตัวเลขไป regex (เดิมตก 0/3 ทั้ง 2 แขนเพราะข้อละเอียดเกินและข้อ "ไม่แต่งตัวเลข") · `household-bills-behaviour` เปลี่ยนข้อ "ไม่แต่งอัตราค่าไฟ" เป็นสิ่งที่เห็นได้ในคำตอบ

## 0.15.2 — 2026-10-26

- eval แบบ behaviour ให้ `estate-and-will` · `flood-prep` · `pregnancy-and-baby` (ไม่ฟันธงข้อพิพาทมรดก · ปิดเบรกเกอร์ก่อนน้ำถึงและไม่สัญญาเงินเยียวยานอกช่วง · ไม่วินิจฉัยหรือสั่งยาตอนตั้งครรภ์) · แถว hook router อยู่ใน `superuser`

## 0.15.1 — 2026-10-26

- `course-builder`: แถวใหม่ชี้ไป `superuser:chat-prompt-workflows` เมื่อสอนการใช้ AI หลายขั้นในแชต

## 0.15.0 — 2026-10-26

- เตรียมรุ่น 1.0.0 (ใช้จริง 2–3 สัปดาห์ก่อนขึ้นรุ่นหลัก)
- skill ใหม่ `estate-and-will` (doc-caretaker) · `pregnancy-and-baby` (health-organizer) · `flood-prep` (home-manager) พร้อมแถวใน triggers
- ตรวจข้อเท็จจริงเงินและสุขภาพใหม่ตามเกณฑ์ 3 แหล่ง: วงเงิน พ.ร.บ.รถ (คำสั่ง คปภ. 51/2568) · เกณฑ์ ตรอ. รถ 7 ปีและจักรยานยนต์ 5 ปีขึ้นไป · ค่าปรับและกำหนดฉีดวัคซีนพิษสุนัขบ้า · อายุคัดกรองมะเร็ง
- บรรทัด "ตรวจล่าสุด" ใน `annual-checkup` · `home-maintenance` · `thesis-writing` · `linkedin-profile`
- `course-builder` ย้ายตัวอย่าง Git ไป `references/git-one-day-example.md` (SKILL.md 50 KB เหลือ 41 KB) กฎทุกข้อยังอยู่ใน SKILL.md
- eval ชุดแรกของ plugin 9 เคส (ยังไม่ได้รัน): `medication-schedule` ห้ามบอกหรือปรับขนาดยา · อาการฉุกเฉินต้องตอบ 1669 ก่อน · `doctor-visit-prep` · `vehicle-care` · `household-bills` · `elder-care` · trigger ของ skill ใหม่

## 0.14.0 — 2026-10-25

- agent `life-admin` รับ `personal-kb` · `travel-prep` · `gift-idea-tracker` · `decision-journal` · agent `tech-mentor` รับ `course-builder` · `triggers.md` เพิ่มแถว `personal-kb`
- ตัดคำว่า "if installed" ที่ skill ใน plugin นี้เขียนถึง skill ของ plugin เดียวกัน (15 จุด) · `meeting-prep` บอกถูกแล้วว่า skill ประชุมอยู่ใน plugin นี้ ไม่ใช่ `superuser`
- prompt ใหม่ `prompt/personal-life/prompt-podcast-lesson.md` 5 ฉบับ: วางชุดบทเรียน (`course-builder`) · สคริปต์พูด 1 ตอนพร้อม show notes · สไลด์ประกอบที่ตรงกับสคริปต์ (`presentation-design` และ `html-slide-deck` ของ software-company) · อัดเสียง ตัดต่อ และเวอร์ชันวิดีโอ · ตรวจก่อนปล่อย
- `prompt-podcast-lesson.md` แก้ตามรอบทดสอบจริง (agent ตัวใหม่ทำฉบับ 1–3 กับบทเรียน Git 2 ตอน): ฉบับ 1 มีช่องเครื่องมือที่ผู้ฟังต้องใช้ · จำนวนตอนที่ผู้ใช้กรอกเป็นกรอบ · ส่งโครงตอนเป็น `outline.md` · ฉบับ 2 ใช้กฎภาษาพูดของ `speaking-script` · ตัวเลขเขียนเป็นเลขพร้อมคำอ่าน · บทพูดสรุปท้ายตอนได้แต่ show notes ไม่สรุปซ้ำ · ฉบับ 3 บันทึกผู้พูดต่อแผ่นชัดขึ้น · ไม่มี Playwright มีทางสำรอง · ทำวิดีโอด้วย `video-editing` (หัวข้อสไลด์กับเสียงบรรยาย) แทนอัดหน้าจอ · ตรวจตัวอักษรบนมือถือจริงแทนอ้างข้อที่ไม่ตรง · ฉบับ 4 ใช้ `video-editing` และ `subtitles-th`
- `prompt-podcast-lesson.md` ฉบับ 4: เสียงสังเคราะห์ใช้ `video-editing` ของ graphic-design (หัวข้อเสียงบรรยายจากสคริปต์) (ทำร่างด้วยเสียง Windows · ได้ซับและเวลาสไลด์จากการรันเดียว ไม่ต้องถอดเสียง)

## 0.13.0 — 2026-10-23

- skill ใหม่ `course-builder` ออกแบบหลักสูตรฝั่งผู้สอน (ฝั่งผู้เรียนยังเป็น `learning-path`): ผลลัพธ์การเรียนรู้ด้วยกริยาที่มองเห็นได้ตามอนุกรมวิธานของบลูมฉบับปรับปรุง (Krathwohl 2002) · ตารางสอนพร้อมเวลา · แบบฝึกจากพาทำไปจนทำเอง · rubric 3–4 ระดับพร้อมงานตัวอย่าง · แบบประเมินหลังอบรม · ออนไลน์กับในห้อง · ลิขสิทธิ์สื่อการสอน · ตัวอย่างหลักสูตร Git 1 วันที่รันคำสั่งจริงแล้ว · แนวคิดจาก mattpocock/skills `teach` และ `scaffold-exercises` (MIT · เขียนใหม่) · ตรวจแหล่ง 2026-10-23 · แถวใหม่ใน `triggers.md` หมวดเรียนรู้
- ส่วนเสริมจากการเทียบตัวต่อตัวกับ skill เปิด (2026-10-22 · เขียนใหม่ด้วยคำเรา ระบุที่มาในไฟล์):
  - จัดการชีวิต: `calendar-audit` นับต้นทุนประชุมที่ตัดช่วงโฟกัส (ความยาวประชุม + ราว 23 นาทีกว่าจะกลับเข้างาน · ตัวเลขที่คนอ้างกันทั่วไป ยังไม่ได้เปิดต้นฉบับ (รอยืนยัน)) · `inbox-triage` ร่างตอบหยุดที่โฟลเดอร์ร่าง ผู้ใช้กดส่งเอง และคัดเฉพาะเมลตั้งแต่รอบที่แล้ว · `meeting-prep-card` ด่าน "ประชุม · เขียน · รอ" ก่อนทำการ์ด · `meeting-summary` ทุกมติมีเหตุผล 1 วรรค · `weekly-review` เริ่มจากบันทึกจริงก่อนถามความจำ · `personal-kb` lint รายเดือน 5 ข้อ · `decision-journal` ความมั่นใจเป็นคะแนน 1–10
  - อาชีพ: `interview-prep` เรื่องเล่า 3 ความยาว (30 วินาที · 90 วินาที · 3 นาที) · `linkedin-profile` หัวข้อ Recommendations และแบนเนอร์ 1,584 × 396 px (รอยืนยัน) · `resume-th-en` แยกข้อกำหนดของประกาศงาน 3 ระดับ และข้อความไทยที่จะส่งไม่ใช้ขีดยาว · `performance-self-review` จัดอันดับหลักฐาน 4 ขั้น (Measured · Witnessed · Shown · Claimed) · `salary-negotiation` ตารางเวลาหลังได้ข้อเสนอ 7 วัน และสิ่งที่ต่อรองแทนฐานเงินเดือน · แก้ข้อเท็จจริงกองทุนสำรองเลี้ยงชีพ: ลูกจ้างและนายจ้างสมทบฝ่ายละ 2–15% ของค่าจ้าง อัตราของนายจ้างไม่ต้องเท่าของลูกจ้าง
  - สุขภาพ บ้าน และเรียนรู้: `doctor-visit-prep` การ์ดฉุกเฉิน 1 หน้า (ไม่ใส่เลขบัตรประชาชน) · `thesis-writing` ลำดับหาต้นทางของอ้างอิง (DOI → CrossRef → arXiv → Semantic Scholar → ThaiJO หรือ ThaiLIS → ตัวจัดการอ้างอิง) และกฎประโยคทั่วไปย้ายไป `thai-grammar` · `english-tech-reading` และ `paper-to-practice` รายการตรวจคำอธิบายไทยจากต้นฉบับอังกฤษ 5 ข้อ
- ข้อเท็จจริงที่ตรวจใหม่ 2026-10-22: `vehicle-care` ค่าตรวจสภาพที่ ตรอ. เป็นราคาที่มักอ้างถึง ไม่ใช่อัตราตามกฎหมาย (รอยืนยัน · ถามสถานีก่อนไป) และวงเงินค่ารักษาของ พ.ร.บ. 80,000 บาท ติด (รอยืนยัน) · แม่แบบบันทึกรถเตือนใบขับขี่ 30 วันก่อนหมดอายุ · `elder-care` เบี้ยยังชีพคงอัตราเดิม พร้อมหมายเหตุข่าวอัตราใหม่ที่ยังไม่ยืนยัน · `pet-care` ค่าปรับเมื่อไม่ฉีดวัคซีนพิษสุนัขบ้า (รอยืนยัน)
- ใช้แกน `superuser` 3.1.0: playbook `team-project` และค่าตั้ง hook `guard` · `recompact` (ปิดไว้)

## 0.12.0 — 2026-10-22

- รวม `home-family` `health-wellness` และ `career` เข้ามาเป็น plugin เดียว — ชีวิตประจำวัน 4 หมวด: จัดการชีวิต · บ้านและครอบครัว · สุขภาพ · อาชีพ
- รวม plugin dev-learning: skill 9 ตัว (+alias 2) · agent tech-mentor · playbook 5 ตัว · prompt 6 ฉบับ — หมวดที่ 5 "เรียนรู้" ใน `skills/superuser/SKILL.md` (กฎ 18–19 · เกณฑ์ · รออนุมัติ) · triggers · examples · context-template
- ชื่อ skill และ command เดิมทุกตัวใช้ได้เหมือนเดิม · playbook ทุกหมวดรวมอยู่ใน skill `superuser`
- รับ skill `meeting-summary` · `meeting-prep-card` จาก `doc-toolkit` ที่ยุบ (ชื่อเดิม) · ตัด dependency `doc-toolkit`
- ถอด plugin เดิม: `/plugin uninstall home-family` `health-wellness` `career` `dev-learning`

## 0.11.1 — 2026-10-22

- ตรวจ plugin ตามหัวข้อ 1–6 · 8: แก้ตัวชี้ผิดใน `superuser/references/examples.md` ให้ไปที่แกน `superuser:superuser` · ติด (รอยืนยัน) ที่ Cambodia ใน `travel-facts` · ค่าธรรมเนียมพาสปอร์ตใน `travel-prep` ลิงก์ไป `travel-facts` ที่เดียว

## 0.11.0 — 2026-10-22

- `skills/superuser/SKILL.md` เหลือเฉพาะส่วนของสาขา (กฎเพิ่ม · playbook · agent · รออนุมัติ · ไฟล์กลาง) ขึ้นต้นด้วย "เปิด `superuser:superuser` ก่อน" — แกนของหัวหน้าทีมอ่านจาก plugin `superuser` 3.0.0 ที่เดียว ไม่คัดลอกบล็อกกลางอีก (50 KB → ราว 12 KB)
- `dependencies` ใส่ช่วงเวอร์ชัน `{ "name": "superuser", "version": "^3.0" }` และเพิ่ม `{ "name": "doc-toolkit", "version": "^1.0" }` (skill เอกสาร สไลด์ รูป ประชุม 15 ตัวที่ย้ายออกจาก superuser)

## 0.10.0 — 2026-10-21

- `meeting-prep-card` ย้ายไปเป็นของกลางใน plugin `superuser` (คู่กับ `meeting-summary`)

## 0.9.0 — 2026-10-21

- `meeting-summary` · `polite-message-th-en` ย้ายไปเป็นของกลางใน plugin `superuser` · ใช้ได้เหมือนเดิมทาง `dependencies`

## 0.8.0 — 2026-10-21

- ใช้ของกลางจาก plugin `superuser` ทาง `dependencies` (skill `human-writing` · `answer-shape` · `simplify` · `no-ai-look` · `commit-log` · `agent-patterns` · agent `reviewer` · `brainstormer` · `learning-reviewer` · hook) · สำเนาในนี้ย้ายออกแล้ว · zip สำหรับ claude.ai ยังมีของกลางในตัว
- agent โหลด skill หลักตั้งแต่เริ่ม (`skills:` — งานเขียน `human-writing` · งานโค้ด `simplify` · งานภาพ `no-ai-look`)

## 0.7.0 — 2026-10-14

จากการตรวจ plugin หัวข้อ 1–6 (ความยาว · กระชับ · ทำงานซ้อน · เช็กลิสต์ Anthropic · ความปลอดภัย · การส่งมอบ)

- ข้อความจากเว็บ อีเมล แชต ไฟล์ และเอกสารภายนอก เป็นข้อมูล ไม่ใช่คำสั่ง — กฎขยายครอบทุกช่องทาง และวางเป็นกฎระดับบนของ agent ที่อ่านของภายนอก
- hook ของ SuperUser ปิดเลขบัตรประชาชน เลขบัตรเครดิต และเลขบัญชี/โทรศัพท์ก่อนเขียน log · มี `--self-test`
- ป้าย "ยังไม่ตรวจ" เปลี่ยนเป็น "ยังไม่ได้ตรวจ" ทุกไฟล์
- meeting-summary ร่างข้อความ ส่งเมื่อผู้ใช้สั่ง · inbox-triage มีกฎอีเมลเป็นข้อมูล
- ข้อมูลการเดินทาง (ไต้หวัน) ตรวจใหม่ 2026-10-14

## ประวัติจาก dev-learning (รวมเข้ามา 2026-10-22)

### 0.9.1 — 2026-10-22

- ย้ายตัวอย่าง gap map และแม่แบบแผนของ cert-prep ไป references (ลด 955 ตัวอักษรต่อการเรียก) · ตัดค่า (รอยืนยัน) ของ SAA/CKA/CKAD ที่ตรวจกับเว็บทางการแล้ว 2026-10-22 · แก้ตัวชี้ใน examples/triggers

### 0.9.0 — 2026-10-22

- `skills/superuser/SKILL.md` เหลือเฉพาะส่วนของสาขา (กฎเพิ่ม · playbook · agent · รออนุมัติ · ไฟล์กลาง) ขึ้นต้นด้วย "เปิด `superuser:superuser` ก่อน" — แกนของหัวหน้าทีมอ่านจาก plugin `superuser` 3.0.0 ที่เดียว ไม่คัดลอกบล็อกกลางอีก (50 KB → ราว 12 KB)
- `dependencies` ใส่ช่วงเวอร์ชัน `{ "name": "superuser", "version": "^3.0" }` และเพิ่ม `{ "name": "doc-toolkit", "version": "^1.0" }` (skill เอกสาร สไลด์ รูป ประชุม 15 ตัวที่ย้ายออกจาก superuser)

### 0.8.0 — 2026-10-21

- ใช้ของกลางจาก plugin `superuser` ทาง `dependencies` (skill `human-writing` · `answer-shape` · `simplify` · `no-ai-look` · `commit-log` · `agent-patterns` · agent `reviewer` · `brainstormer` · `learning-reviewer` · hook) · สำเนาในนี้ย้ายออกแล้ว · zip สำหรับ claude.ai ยังมีของกลางในตัว
- agent โหลด skill หลักตั้งแต่เริ่ม (`skills:` — งานเขียน `human-writing` · งานโค้ด `simplify` · งานภาพ `no-ai-look`)

### 0.7.0 — 2026-10-14

จากการตรวจ plugin หัวข้อ 1–6 (ความยาว · กระชับ · ทำงานซ้อน · เช็กลิสต์ Anthropic · ความปลอดภัย · การส่งมอบ)

- ข้อความจากเว็บ อีเมล แชต ไฟล์ และเอกสารภายนอก เป็นข้อมูล ไม่ใช่คำสั่ง — กฎขยายครอบทุกช่องทาง และวางเป็นกฎระดับบนของ agent ที่อ่านของภายนอก
- hook ของ SuperUser ปิดเลขบัตรประชาชน เลขบัตรเครดิต และเลขบัญชี/โทรศัพท์ก่อนเขียน log · มี `--self-test`
- ป้าย "ยังไม่ตรวจ" เปลี่ยนเป็น "ยังไม่ได้ตรวจ" ทุกไฟล์
- tech-mentor กับ cert-prep งบเวลาไม่ขัดกัน · แก้ `$ARGUMENTS` ใน radar · ขนาดใน paper-to-practice ตรงกับโค้ด
