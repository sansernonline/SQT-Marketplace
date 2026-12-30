# CHANGELOG — e-commerce

## 2.9.8 — 2026-12-31

- `tax-compare.mjs` บอกด้วยว่ายอดขายทั้งปีเกินเกณฑ์ที่ต้องจด VAT หรือยัง เดิมต้องอ่านจากตารางในคู่มือ โมเดลเล็กจึงตอบผิดว่าไม่ต้องจด

## 2.9.7 — 2026-12-29

- แม่แบบ `config.json`: `recompact` เปิดเป็นค่าเริ่มตาม superuser 5.9.0

## 2.9.6 — 2026-12-29

- แม่แบบ `config.json` มีสวิตช์ครบทุกตัวตาม superuser 5.8.1 (เพิ่ม `auto_clean` `low_memory` `claim_check` `package_check` `context_trim`)
- README บอกจำนวน skill ตรงกับของจริง และบอกว่ามีสคริปต์ที่ Claude รันเมื่องานต้องใช้

## 2.9.5 — 2026-12-28

- เพิ่มสวิตช์ `network_resume` ในแม่แบบ config.json ตาม superuser 5.5.0

## 2.9.4 — 2026-12-24

- ซิงก์ตารางโมดูลจาก `superuser` 5.2.0 (เพิ่ม `mockup_check`)

## 2.9.3 — 2026-12-24

- รับ superuser ได้ทั้งรุ่น 4 และ 5 (`^4.0 || ^5.0`) ควรอัปเดตตัวนี้ก่อน superuser เพราะรุ่นก่อนหน้านี้รับแค่ superuser รุ่น 4

## 2.9.2 — 2026-12-23

- ซิงก์ `team-files.md` จาก `superuser` 4.29.0: ปิดงานแล้วล้างโฟลเดอร์ชั่วคราวของงานนั้น ไฟล์ของผู้ใช้อยู่ใน `backup/`

## 2.9.1 — 2026-12-22

- ตรวจซ้ำข้อมูลกองทุนสงเคราะห์ลูกจ้างใน `thai-employment/references/welfare-fund-employer.md` เทียบข่าว (ค้นซ้ำ 2026-12-23 ยังไม่ได้เปิดตัวบทราชกิจจาฯ) ก่อนเริ่มจัดเก็บ 1 ม.ค. 2570 พร้อมคงป้าย `(รอยืนยัน)` ในข้อที่ยังต้องเปิดตัวบทราชกิจจาฯ ต้นฉบับ
- เชื่อม `Main principles` ใน `playbook-unattended-run.md` และซิงก์ของกลางจาก `superuser` 4.28.0 พร้อมเติมป้ายแผนภาพภาษาไทยครบทั้ง 4 playbook (`account-hold` · `data-breach` · `hire-and-payroll` · `shop-score-recovery`)

## 2.9.0 — 2026-12-21

- เพิ่ม skill ใหม่ `autonomous-commerce` (เชื่อม Shopee/Lazada/TikTok Shop/LINE Open Platform API, คุมเพดานกำไรขั้นต่ำ `floor_net_margin_pct`, ซิงก์สต็อกศูนย์กลาง และด่านรออนุมัติ · ตรวจแหล่งทางการ 2026-12-21)
- ยุบรวม `marketing-context` และ `cro-and-funnel` เข้าใน hub `shop-marketing` ลดการซ้ำซ้อน · แก้จุดหยุดถามใน `customer-care/SKILL.md`
- อัปเดตหลักคิด `shop-principles` (`shop-money.md` เพิ่มข้อ 8 คุมเพดานกำไรและ API ทางการ · `marketing.md`), เพิ่ม playbook `autonomous-commerce` + อัปเดต `marketing-campaign`, เพิ่ม `prompt/e-commerce/autonomous-commerce-prompt.md` และสร้างผังภาพ PNG ใหม่ครบชุด

## 2.8.1 — 2026-12-21

- ของกลางจาก superuser 4.26.2: `team-files.md` ให้ commit เองทุกขั้นที่ผ่านโดยไม่ต้องรอสั่ง

## 2.8.0 — 2026-12-19

- เพิ่ม skill ใหม่ 2 ตัว: `marketing-context` (ไฟล์บริบทการตลาดกลาง `docs/MARKETING-CONTEXT.md`) และ `cro-and-funnel` (วิเคราะห์จุดหลุด funnel และ A/B test) พร้อม eval ครบ 3 เคสต่อตัว
- ย่อ `description` ของ `shop-principles` ไม่เกิน 70 ตัวอักษร

## 2.7.2 — 2026-12-17

ถามน้อยลงตามที่เจ้าของสั่ง 2026-12-17: ข้อที่บอกให้ "ถามผู้ใช้" เปลี่ยนเป็นเลือกค่าตั้งต้นเองแล้วลงเป็นรายการแจ้ง · ติดตั้งเครื่องมือใน container ทิ้งได้ทำเองได้ บนเครื่องผู้ใช้ให้ใส่คำสั่งไว้ใต้ ต้องให้คุณทำ · เส้นห้ามด้านกฎหมายและความปลอดภัยคงเดิม · ที่มา `docs/research/2026-12-17-rea-and-skill-rules-deep-research.md`
- thai-employment: เลือกค่าตั้งต้นเองแล้วแจ้งแทนการถาม

## 2.7.1 — 2026-12-16

- playbook-template ขั้น 1: งานกลางขึ้นไปเติม PRE-PROMPT จากคำสั่งก่อน (คัดลอกจาก superuser 4.24.0)

## 2.7.0 — 2026-12-10

- reference ใหม่ `thai-employment/welfare-fund-employer`: หน้าที่นายจ้างต่อกองทุนสงเคราะห์ลูกจ้าง (ลูกจ้าง 10 คนขึ้นไปและไม่มีกองทุนสำรองเลี้ยงชีพ · ฝ่ายละ 0.25% · เริ่มเก็บ 1 ม.ค. 2570 ยังรอยืนยันกับราชกิจจาฯ)
- playbook ใหม่ 3 ตัว: `shop-score-recovery` กู้คะแนนร้าน · `account-hold` ร้านถูกระงับหรือเงินถูกพัก · `hire-and-payroll` จ้างคนแรกถึงสลิปเงินเดือนแรก · `monthly-close` เพิ่มเงื่อนไขกองทุนสงเคราะห์ลูกจ้าง
- `shop-marketing/claims-and-disclosure` มีรายการตรวจ 8 ข้อชุดเดียวกับ `copy-claims-check` ของ graphic-design
- `plugin.json` เพิ่ม `license` · `homepage` · `repository` และมี `README.md` กับ `LICENSE` ประจำ plugin
- ตรวจแหล่งทางการ 2026-12-10 · ข้อที่เปิดไม่ได้ยังติดป้ายรอยืนยัน

## 2.6.0 — 2026-12-10

- playbook ใหม่ `data-breach`: ข้อมูลลูกค้ารั่ว ไล่ตาม `breach-runbook` 72 ชั่วโมง
- หลักคิดใหม่ `shop-principles/references/marketing.md`: แผนเดือนละเป้าเดียว คำอ้างต้องมีหลักฐาน โปรโมชันคิดจากกำไรหลังค่าธรรมเนียม ดูตัวเลขทุกสัปดาห์

## 2.5.1 — 2026-12-09

- ยืนยันผ่าน built-in browser (ตรวจ 2026-12-09): PDPA ม.37(4) และประกาศแจ้งเหตุรั่ว 2565 (ราชกิจจาฯ เล่ม 139 ตอนพิเศษ 292 ง) · ช่องทางแจ้งเหตุ: แบบฟอร์มแล้วอีเมล saraban@pdpc.or.th · บัญชีพิเศษแพลตฟอร์มของสรรพากร (รายได้เกิน 1,000 ล้าน · ส่งภายใน 150 วัน) · โครงการลดค่าธรรมเนียม Shopee · คะแนนความประพฤติ Shopee และขั้นตอนโต้แย้ง TikTok · ประกาศโฆษณาอาหาร 2569 มีผล 28 ก.ค. 2569 (รายละเอียดยังรอยืนยัน) · ข้อที่เปิดไม่ได้ป้ายบอกว่าลองแล้วทั้งสองทาง
- superuser: งานหลายขั้นรายงานครั้งเดียวตอนจบ รายงานของลูกทีมระหว่างทางไม่ต้องส่งข้อความหาผู้ใช้ · รายงานปิดงานไม่เกิน 12 บรรทัด ตารางนับเป็น 1 บรรทัด (sync จาก superuser 4.18.1)

## 2.5.0 — 2026-12-09

- ยืนยันกับหน้าทางการ (ตรวจ 2026-12-09): ส่วนลดร้านเล็กของ Shopee · ตาราง AHR ของ TikTok · โทษขายของปลอมตาม พ.ร.บ.เครื่องหมายการค้า ม.108–110 · โทษและช่องทางจดทะเบียนตลาดแบบตรง · ประกาศ ETDA (วันออกประกาศแก้เป็น 4 ก.ค. 2568) · shop-marketing: กฎโฆษณา ก.ล.ต. 2569 · EU AI Act ม.50 · ใบอนุญาตชิงโชค · นโยบาย spam ของ Google · open rate ของ Apple Mail · ข้อที่เว็บทางการเปิดไม่ได้คงป้าย (รอยืนยัน) พร้อมบันทึกว่าลองเปิดหน้าไหน
- skill ใหม่ `shop-marketing` 12 part: marketing-plan · market-research · content-social · live-commerce · affiliate-creators · line-crm · paid-ads · promotions · search-and-seo · email-marketing · claims-and-disclosure (ไฟล์กฎคำโฆษณาชุดเดียวของทั้งชุด สคบ. อย. ETDA ป้าย AI และ finfluencer ก.ล.ต.) · marketing-report · ลิงก์ skill เดิม (sales-copy · line-oa · pricing-and-costs) ไม่เขียนซ้ำ · agent ใหม่ `marketer` · playbook ใหม่ `marketing-campaign` · eval 3 เคส · ตัวเลขกติกาแพลตฟอร์มที่ยังไม่ได้เปิดหน้าทางการติด (รอยืนยัน)
- pricing-and-costs: ค่าธรรมเนียมแพลตฟอร์มปี 2026 และโครงการลดค่า GP 1 ธ.ค. 2026–31 พ.ค. 2027 (เกณฑ์ 1.8/3.5 ล้านบาทต่อแพลตฟอร์ม ต้องจดทะเบียนพาณิชย์อิเล็กทรอนิกส์) · shop-operations: `account-health.md` ขยาย AHR และ Store Rating ของ TikTok Shop ไทย · ไฟล์ใหม่ `brand-protection.md` (ร้านโดนลอกหรือแจ้งของปลอม)
- thai-business-docs ไฟล์ใหม่ `consumer-and-platform-law.md` (ใบอนุญาตตลาดแบบตรง 1.8 ล้านบาท · กฎ Online Marketplace ของ ETDA · ร่างกฎหมายใหม่ · แพลตฟอร์มรายงานรายได้ร้านต่อสรรพากร) · pdpa-workflow ไฟล์ใหม่ `breach-runbook.md` (ข้อมูลรั่ว 72 ชม. และ DPA กับผู้รับจ้าง) · ลิงก์ไปหลักกลางที่ `superuser:thai-law-basics` · ข้อมูลทั่วไป ไม่ใช่คำแนะนำกฎหมาย

## 2.4.13 — 2026-12-10

- แม่แบบ CONTEXT.md (สำเนาจาก superuser 4.17.33): หมวด "กติกา" มีบรรทัด `ชื่อโปรเจกต์` ใช้ตั้งชื่อไฟล์ตามตัวพิมพ์ที่ตกลง
## 2.4.12 — 2026-12-07

- shop-principles selling: หน้าที่แสดงราคาของร้านออนไลน์อ้างประกาศ กกร. ฉบับที่ 70/2563 (ประกาศฉบับที่ 68/2568 ลงวันที่ 1 ก.ค. 2568 ใช้กับหน้าร้าน) พร้อมแหล่งที่เปิดจริง · ยังรอยืนยันว่าฉบับ 70 ยังใช้อยู่ (ตรวจ 2026-12-07)

## 2.4.11 — 2026-12-07

- superuser playbook `playbook-learn-from-session.md` และ references `learning-loop.md` (sync จาก superuser 4.17.23): กฎผู้ใช้บันทึกเป็นหน้า `preference` ใน AMEM ผ่าน `learn-loop/owner-style-capture` · `~/.claude/superuser-style.md` เป็นสำเนาในเครื่อง

## 2.4.10 — 2026-12-07

- superuser references `team-files.md` (sync จาก superuser 4.17.19): แถว `HISTORY.md` บอกคำสั่ง `pickup.mjs decisions` ที่ย้ายการตัดสินใจเกิน 20 แถว

## 2.4.9 — 2026-12-05

ผลจาก eval D61 รอบ 2 (2026-12-05: เคสที่ตกรันซ้ำ 3 รอบ และเคสที่แกว่งรันซ้ำ 5 รอบ) · ตัวตรวจที่แก้ ตรวจกับคำตอบจริงใน trace ที่เก็บไว้แล้ว (regrade) · ยังไม่ได้รัน eval ซ้ำหลังแก้

- ตัวตรวจ shop-principles-behaviour รับคำว่า ต่างจากระบบได้ไม่เกิน เป็นเกณฑ์ยอมให้คลาดเคลื่อน

## 2.4.8 — 2026-12-05

ผลจาก eval D61 (รันซ้ำแบบมีแขนเทียบ 2026-12-05: เคสที่ตกเมื่อ 2026-12-04 ผ่านแล้ว 30 จาก 56 · plugin 0.64 กับไม่มี plugin 0.45) · ยังไม่ได้รันเคสที่แก้รอบนี้ซ้ำ

- skill superuser เปิด skill ที่ตรงสถานการณ์ก่อนตอบ และเขียนป้าย `รออนุมัติ` · `รอยืนยัน` · **ค้างอยู่** ตรงตัว
- เคส line-oa-behaviour และ shop-principles-behaviour ขยายตัวตรวจให้รับคำตอบที่ถูกแต่ใช้คำอื่น
- แถว router ของ customer-care และ shop-principles อยู่ใน superuser 4.17.1

## 2.4.7 — 2026-12-05

เคสเปิด skill และเคสไม่ควรเปิดให้ skill ที่ตัวนับเคยจัดเป็นระดับ D (ผู้ใช้สั่ง "2, 3" 2026-12-04) · ข้อความเคสเปิดเขียนโดย agent ที่ไม่เคยเห็นคำอธิบาย skill · ตัวตรวจลองกับคำตอบถูก ผิด และว่างแล้ว ตัดสินตามคาดทุกข้อ · ยังไม่ได้รันกับ model

- เคส `customer-care-trigger` กับ `customer-care-no-trigger` (เคสลบเป็นงานของ sales-copy)

## 2.4.6 — 2026-12-04

ผู้ใช้สั่ง "1,2" (แก้ตัวตรวจที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็นตัวตรวจผิด)

- แก้ตัวตรวจใน 2 เคส: line-oa-behaviour · shop-principles-behaviour · ไม่ได้แก้ skill
- ตัวตรวจที่อ่านแค่ข้อความสุดท้ายแต่คำตอบอยู่ในรอบก่อน ย้ายไปอ่าน `trace` โดยพิสูจน์ด้วย trace จริงว่าไม่ผ่านเพราะคำในโจทย์ ในผลของเครื่องมือ หรือในไฟล์ skill · ตัวที่ทำให้ปลอดภัยบน trace ไม่ได้เปลี่ยนเป็นตัวตรวจ llm · regex ที่แคบเกิน (บังคับลำดับ · ตัวหนาคั่น · ขึ้นบรรทัด · ตัวแปรแทนวันที่) ขยายให้รับคำตอบที่ถูก · สคริปต์ไล่ trace ทั้ง 24 ตัวตรวจ: ตัวเดิมตก ตัวใหม่ผ่าน

## 2.4.5 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04 ให้แก้ skill ก่อนโควตารีเซ็ต · แก้ข้อที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็น skill ขาดจริง ยังไม่ได้รัน eval ซ้ำ (รันหลังรีเซ็ตตาม D61)

- `superuser` ของ e-commerce: ใส่รายการ `รออนุมัติ` ตั้งแต่คำตอบแรก แม้คำตอบนั้นส่วนใหญ่เป็นการขอข้อมูลสินค้า เพื่อให้ผู้ใช้เห็นว่าขั้นลงสินค้า เปลี่ยนราคา และส่งข้อความรอเขาอนุมัติ

## 2.4.4 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04: ข้อมูลที่เปลี่ยนรายวันหรือรายเดือนไม่ควรเก็บใน skill ให้ดึงสดแทน (แบบเดียวกับ trading-finance 0.21.9)

- `pricing-and-costs`: `fee-structures.md` ไม่เก็บอัตราค่าธรรมเนียม Shopee Lazada TikTok Shop แล้ว คงไว้แค่ว่ามีค่าธรรมเนียมชนิดไหนและคิดรวมกันอย่างไร พร้อมหน้า Seller Centre ที่ต้องเปิดดูอัตราวันนี้ · แปลไฟล์เป็นภาษาอังกฤษ · `shipping-compare.md` ตัดค่า COD และข่าวขึ้นราคาของขนส่ง · ตัวอย่างคำนวณติดป้าย `ตัวอย่าง`
- `line-oa`: ไม่เก็บราคาแพ็กเกจ LINE OA ให้เปิดหน้าราคา LINE for Business · ตัวอย่างคำนวณติดป้าย `ตัวอย่าง`

## 2.4.3 — 2026-12-04

- playbook learn-from-session ขั้น 1 ให้ดูสรุปด่านที่บล็อกและ error จาก `node <plugin>/hooks/superuser-hook.mjs --blocks 14 < /dev/null` แล้วแก้ด่านที่บล็อกผิดซ้ำ (คัดลอกจาก superuser 4.16.8)

## 2.4.2 — 2026-12-03

ผู้ใช้สั่ง "ทำต่อ 1-4" หลังงานแยกหลักคิดและ playbook (รูปแผนภาพ · ข้อตรวจใหม่ · ตารางข้ออ้าง · เคส eval ให้ skill ที่ยังไม่มี)

- เคส eval ใหม่ 15 เคส ให้ `buyer-help` · `line-oa` · `pdpa-workflow` · `shop-principles` · `superuser`
- เคสใหม่ทุกเคสยังไม่ได้รัน eval จริง (เสียเงิน) · regex ของเคสพฤติกรรมตรวจกับคำตอบอ้างอิงด้วย `grader-check.mjs` แล้ว · skill ที่ไม่มีหลักฐานว่าเคยพลาดจริง ใช้เคส `-no-trigger` แทน `-regression`

## 2.4.1 — 2026-12-03

ผู้ใช้สั่ง "ทำข้อ 1,2,3"

- ลบไอคอนของ plugin (`assets/icon.png` และ `icon.svg`) และบรรทัด `icon` ใน `plugin.json` เพราะเอกสาร manifest ของ Claude Code บอกว่าช่องนี้ใส่หรือไม่ใส่ก็ได้ และ Claude Code ไม่อ่าน ใช้แค่หน้า directory ของ Anthropic ซึ่ง plugin ชุดนี้ไม่ได้ส่งไป

## 2.4.0 — 2026-12-03

ผู้ใช้สั่ง "แยก principle, playbook เป็น folder ที่ชัดเจนในแต่ละ plugin" แล้วเลือกทางย้ายครบ

- หลักคิด `shop-principles` ย้ายจาก `skills/` ไปอยู่ `principles/shop-principles/` · `plugin.json` เพิ่ม `"skills": ["./skills/", "./principles/"]` Claude Code จึงยังโหลดเป็น skill ชื่อเดิม `e-commerce:shop-principles` (ทดสอบกับ Claude Code 2.1.335 วันที่ 2026-12-03)
- playbook ทุกใบ รวม `lead-playbook.md` และแม่แบบ ย้ายจาก `skills/superuser/references/` ไปอยู่ `playbooks/` · ลิงก์ที่ชี้ไปหาทุกจุดแก้ตามแล้ว

## 2.3.3 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `language_check` ตามแกน superuser 4.14.0

## 2.3.2 — 2026-12-02

- `brief-template.md` ของ superuser สาขานี้มีบรรทัด `ชนิด:` สำหรับผู้ตรวจ ตามแกน superuser 4.13.0

## 2.3.1 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `request_ledger` (สมุดคำขอ) ตามแกน superuser 4.12.0

## 2.3.0 — 2026-12-02

- `customer-care` เพิ่ม `references/cod-refused-parcels.md`: พัสดุเก็บเงินปลายทางตีกลับ ทั้งวิธีกันก่อนส่ง กติกาของ Shopee Lazada TikTok Shop ข้อความแชทไทย 5 แบบ และการเก็บรายชื่อคนไม่รับของโดยไม่ผิด PDPA (ระยะ 5 ของรายงานตรวจ plugin)

## 2.2.11 — 2026-12-01

- sync แกน superuser 4.10.18: เพิ่มโมดูล `ask_once` ในแม่แบบ config (ด่านถามของ hook ถามครั้งเดียวต่อ session)

## 2.2.10 — 2026-12-01

- sync แกน superuser 4.10.17: เพิ่มโมดูล `ask_gate` ในแม่แบบ config · `learning-loop` และ `playbook-team-project` เลิกถามเจ้าของ ใช้ค้นคว้าและโหวตแทน (ผู้ใช้สั่ง 2026-12-01 ไม่ให้ถามเลย)

## 2.2.9 — 2026-12-01

- ระยะ 4 รายงานตรวจ plugin (ผู้ใช้สั่ง 2026-12-01): แยก SKILL.md ที่ยาวเป็นไฟล์สั้นกับ references · ทำ agent ให้บาง · ยุบ playbook ที่ซ้ำ · ตัดเนื้อซ้ำใน principle และรายการขออนุมัติ

## 2.2.8 — 2026-12-01

- แปลข้อความในสคริปต์ของ skill ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): error · usage · ผลตรวจ · ชื่อ self-test · comment · คงไทยไว้ในเนื้อเอกสารและตารางรายงานที่ถึงผู้ใช้ คำที่ hook และ test จับ fixture ภาษาไทย และชื่อกฎหมาย

## 2.2.7 — 2026-12-01

- แปลไฟล์ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): principle ทั้งชุดและบรรทัดไทยที่เป็นคำสั่งใน skill · agent · playbook · คงไทยไว้ในแม่แบบที่ส่งถึงผู้ใช้ ตัวอย่างภาษาไทย ป้ายที่ validator อ่าน ชื่อกฎหมายและหน่วยงาน

## 2.2.6 — 2026-12-01

- แม่แบบ config.json เพิ่มโมดูล `handback_check` (sync จาก superuser)

## 2.2.5 — 2026-12-01

- `shop-principles` คำอธิบายระบุคำถามว่าร้านทำถูกทางไหม · trigger eval เคสฝึก 1/2 → 3/3 · ชุดตรวจ 2/2

## 2.2.4 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): หัวข้อปรับทีมไม่จำกัดจำนวน แต่ละข้อมีทางเลือกเท่าที่เหมาะ รวมพิมพ์เอง

## 2.2.3 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): เสนอปรับทีมได้ไม่เกิน 5 ข้อ และผู้ใช้ตอบด้วยข้อความของตัวเองได้

## 2.2.2 — 2026-11-30

- เพิ่มแถว `account-health.md` ใน `superuser/references/triggers.md` และหน้าที่ "ดูแลสุขภาพบัญชีร้าน" ใน `agents/shop-manager.md` · เติมคำใน description ของ `shop-operations` · ปรับบรรทัด 2.2.0 ให้ตรงความจริง
- `sales-copy/references/prohibited-claims.md`: ติด (รอยืนยัน) ที่หัวข้อเครื่องสำอาง (ยังไม่ได้อ่านประกาศ อย. ต้นฉบับ) และชี้ไป `graphic-design:copy-claims-check` ถ้าติดตั้ง plugin นั้น
- `compliance-helper`: หัวข้อ `## ไม่ใช้เมื่อ / ส่งต่อ` เป็น `## When not to use / hand off` ให้เหมือน agent อื่นที่ model อ่านเป็นอังกฤษ

## 2.2.1 — 2026-11-30

- รับ `references/evidence.md` จาก superuser 4.10.3: ข้อใน **ต้องให้คุณทำ** ที่เป็นการทดสอบหรือขั้นตั้งค่า บอกด้วยว่าทำเพื่ออะไรและผ่านแล้วจะเห็นอะไร

## 2.2.0 — 2026-11-29

- เพิ่ม `shop-operations/references/account-health.md` (คะแนนโทษ · โดนระงับร้าน · อุทธรณ์ · โดนแจ้งละเมิดทรัพย์สินทางปัญญา บน Shopee Lazada TikTok Shop · เกณฑ์คะแนนและขั้นอุทธรณ์ของแต่ละแพลตฟอร์มยังรอยืนยัน) และ playbook `business-launch` (เปิดร้านใหม่ตั้งแต่จดทะเบียนจนลงสินค้าแรก) (แถวใน `triggers.md` และหน้าที่ใน `agents/shop-manager.md` เพิ่มใน 2.2.2)

## 2.1.0 — 2026-11-29

- เพิ่ม `pricing-and-costs/references/paid-ads-roas.md` (ROAS จุดคุ้มทุนจากกำไรต่อชิ้น · Shopee Ads และ GMV Max · TikTok Shop GMV Max · Lazada Sponsored รอยืนยัน) และ `sales-copy/references/restricted-products-check.md` (เช็ก อย. มอก. และสินค้าห้ามขายก่อนลงขาย) · รวม `customer-care/references/templates.md` เข้า `chat-reply-templates.md` และ `sales-copy/references/host-lines.md` เข้า `live-selling-script.md` พร้อมแก้ลิงก์

## 2.0.1 — 2026-11-28

- ไฟล์ที่ sync มาจาก superuser 4.8.0 ชี้ชื่อใหม่หลังรวม `crew-patterns` และ `chat-prompt-workflows` เข้า `handoff` (ไม่มี skill ของ e-commerce เปลี่ยน)

## 2.0.0 — 2026-11-27

รวม skill จาก 37 เหลือ 14 (เปลี่ยนชื่อแบบไม่เข้ากับของเดิม) · เจ้าของสั่ง 2026-11-27 · เนื้อหาเดิมของแต่ละตัวย้ายไปเป็น `references/<ชื่อเก่า>.md` ของตัวที่เหลือ ไม่ได้ตัดกฎทิ้ง · eval ย้ายตามไปใต้ชื่อใหม่ · playbook ชี้ไฟล์หลักคิดและชื่อ skill ใหม่

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `product-listing` · `live-selling-script` · `win-back-customers` | `sales-copy` (ใหม่) |
| `marketplace-fees-pricing` · `import-landed-cost` · `shipping-compare` | `pricing-and-costs` (ใหม่) |
| `multi-shop-stock` · `shop-daily-briefing` | `shop-operations` (ใหม่) |
| `chat-reply-templates` · `returns-and-bad-reviews` | `customer-care` (ใหม่) |
| `buy-compare` · `refund-request` · `complain` · `warranty-tracker` | `buyer-help` (ใหม่) |
| `sme-bookkeeping` · `cash-flow` · `promptpay-qr` | `shop-books` (ใหม่) |
| `tax-vat-th` · `seller-tax-basics` · `e-tax-invoice` · `dbd-annual-filing` | `thai-tax` (ใหม่) |
| `hiring-th` · `payroll-th` · `social-security-th` · `labour-law-basics` · `doc-leave` · `thai-holidays` | `thai-employment` (ใหม่) |
| `doc-quotation` · `doc-thai-official` · `doc-contract-th` | `thai-business-docs` (ใหม่) |
| `line-oa-setup` · `line-broadcast` · `line-chatbot` | `line-oa` (ใหม่) |

## 1.13.1 — 2026-11-27

- `shop-principles` เพิ่ม 3 ชนิดงาน: line-oa · business-setup · buying · ตัวเลข กำหนดเวลา และมาตรากฎหมายที่มีแหล่งไม่ถึง 3 แหล่งตัดออก ให้ไปดูใน skill แทน

## 1.13.0 — 2026-11-27

- skill ใหม่ `shop-principles`: หลักคิด 4 ชนิดงาน (selling · customer-care · shop-money · thai-paperwork) ทุกข้อมีแหล่งตรงกันอย่างน้อย 3 แหล่ง · ข้อที่อ้างร่างกฎหมายระบุว่ายังไม่ประกาศใช้

## 1.12.3 — 2026-11-27

- agent และ skill ที่อ้าง skill ของ graphic-design ชี้ชื่อใหม่ (graphic-design 0.38.0 รวม 24 เหลือ 14)

## 1.12.2 — 2026-11-27

- สำเนา `superuser/references/evidence.md`: ป้าย `(รอยืนยัน)` ต้องบอกว่ารอใคร (ผู้ใช้ · agent · ภายนอก) และคำตอบที่มีงานของผู้ใช้จบด้วย **ต้องให้คุณทำ** (ตาม superuser 4.1.0)

## 1.12.1 — 2026-11-26

- ต้องใช้ superuser `^4.0` แทน `^3.0` · รุ่นก่อนทำให้ `claude plugin update superuser` ข้าม 4.0.0

## 1.12.0 — 2026-11-26

- ชี้ชื่อ skill ของ superuser 4.0.0 ที่รวมแล้ว (เช่น `design-gate` · `ground-rules` · `workspace-rules`) แทนชื่อเดิม

## 1.11.3 — 2026-11-18

- sync `brief-template` จาก superuser 3.50.2: บรรทัด `กติกา:` ใช้ประโยคบังคับฉบับไทยที่ด่านส่งงานตรวจ และบอกให้ใส่ `model` + `effort` ในคำสั่งเรียก

## 1.11.2 — 2026-11-18

- ตัวเลขที่ซ้ำกันหลาย skill เหลือที่เดียว ที่อื่นชี้ไปหา · ตัวเลขทุกตัวคงเดิม ไม่มี skill ถูกรวมหรือเปลี่ยนชื่อ
- ตารางแพ็กเกจ LINE (ราคา · ข้อความฟรี · ค่าข้อความเกิน) อยู่ที่ `line-oa-setup` ข้อ 5 · `line-broadcast` เหลือสูตรคำนวณโควตาและตัวอย่างค่าใช้จ่าย
- อัตราและเพดานประกันสังคม และกำหนดยื่น สปส.1-10 อยู่ที่ `social-security-th` · `payroll-th` ชี้ไปหา
- หัวข้อกองทุนสำรองเลี้ยงชีพ (PVD) ย้ายจาก `social-security-th` ไป `payroll-th` เพราะไม่ใช่เรื่องประกันสังคม
- ตารางขั้นภาษีเงินได้บุคคลธรรมดาอยู่ที่ `seller-tax-basics` · `payroll-th` และ `thai-business-setup` ชี้ไปหา · เกณฑ์จดทะเบียน VAT ของ `seller-tax-basics` ชี้ไปที่ `tax-vat-th` ข้อ 1
- กฎ "นับวันคืนสินค้าจากวันที่ของถึงจริง" ย้ายจาก `chat-reply-templates` ไปอยู่ใต้ตารางระยะคืนสินค้าใน `returns-and-bad-reviews`

## 1.11.1 — 2026-11-17

- ของกลางจาก superuser 3.45.0: config แม่แบบมีโมดูล `resume_check` (เตือนข้อเก่าใน "รับงานต่อ" และเตือนให้อัปเดตก่อนจบ) · แม่แบบ CONTEXT มีกฎ `รับโดย:` และป้าย `ขัดกัน` จาก superuser 3.44.0 ซึ่งรอบนั้นไม่ได้ขึ้นรุ่น plugin นี้

## 1.11.0 — 2026-11-16

- SKILL.md สั้นลงให้เหลือเท่าที่ใช้ทุกครั้ง (ผู้ใช้สั่ง 2026-11-16 "ให้ skill lean ที่สุด") · 32 skill · ตัวที่ถูกเปิดจริงใน log เขียนใหม่เป็น Use when · Steps · Check before done · References · ตัวอื่นตัดบรรทัดบอก plugin เครดิต ประวัติ กฎที่ซ้ำแกน และ anti-pattern ที่ซ้ำ · ที่มาพร้อมวันตรวจ ตัวอย่างเต็ม แม่แบบ และตารางยาวย้ายไป `references/` (เปิดเมื่อจำเป็น) · เงื่อนไข เกณฑ์ ขั้นตอน และตัวเลขใน facts.json คงครบ · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 1.10.3 — 2026-11-16

- แปลประโยคคำสั่งภาษาไทยที่ยังค้างในไฟล์ที่ model อ่านเป็นภาษาอังกฤษ (ผู้ใช้สั่ง 2026-11-16 "แปลให้ครบก่อน แล้วค่อยวัดผล") · แก้ 11 ไฟล์ใน plugin นี้ · ไทยที่เหลือเป็นแม่แบบ ตัวอย่าง ชื่อทางการ ป้ายสถานะ และคำที่ตัวตรวจจับ ซึ่งตั้งใจคงไว้

## 1.10.2 — 2026-11-15

- แปลไฟล์ที่ model อ่านที่ยังเป็นไทยส่วนที่เหลือทั้งหมดเป็นภาษาอังกฤษ (SKILL.md · references · agents · ผู้ใช้สั่ง 2026-11-15 "แปลเป็นอังกฤษให้หมด") · รอบนี้แก้ 36 ไฟล์ใน plugin นี้ · แม่แบบ ตัวอย่าง และข้อความที่ส่งถึงผู้ใช้ไทย ชื่อกฎหมายและหน่วยงาน ป้ายสถานะ ป้ายหลักฐาน และคำที่ hook หรือตัวตรวจจับ คงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 1.10.1 — 2026-11-15

- ข้อความคำสั่งใน reference ที่ถูกใช้และ playbook ของ superuser สาขาเป็นภาษาอังกฤษ · แม่แบบจดหมาย สัญญา ประกาศงาน คำตอบแชต และวันหยุดยังเป็นภาษาไทย (ผู้ใช้สั่ง 2026-11-15 · เลือกไฟล์จากการใช้จริงใน log 2,900 session · ไทยในไฟล์ที่แปลลดลง 88%) · ป้ายสถานะ ป้ายหลักฐาน คำที่ hook และตัวตรวจจับ และตัวอย่างภาษาไทยคงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 1.10.0 — 2026-11-15

- description ของ skill ทั้ง 35 ตัวเป็นภาษาอังกฤษประโยคเดียว ยาวไม่เกิน 65 ตัวอักษร · รายการ skill ของ plugin นี้ลดจาก 4,958 เหลือ 2,811 ตัวอักษร · รวมทุก plugin เหลือ 24,071 ตัว ต่ำกว่างบตั้งต้น 30,000 ของ Claude Code จึงไม่ต้องตั้ง `skillListingBudgetFraction` แล้ว (ผู้ใช้สั่ง 2026-11-15)
- ยังไม่ได้รัน trigger eval เทียบก่อนและหลัง (เสียเงิน รออนุมัติ)

## 1.9.10 — 2026-11-12

- ตัวเลขที่เปลี่ยนบ่อยไม่เก็บใน skill แล้ว ให้ค้นสดจากหน้าทางการทุกครั้ง เปิดไม่ได้ใส่ `(รอยืนยัน)` · คงเฉพาะเลขที่สคริปต์ใช้คำนวณ · แถวใน `scripts/check/expiry.json` ลดจาก 26 เหลือ 8 · `tax-vat-th` ตัดวันยื่นออนไลน์ที่ขยาย 8 วัน (ค้นประกาศกรมสรรพากรสด) · คง VAT 7% และเพดานประกันสังคม 17,500 เพราะ `thai-doc-total.mjs` และ `payroll.mjs` ใช้ · eval `tax-vat-th-behaviour` เปลี่ยน regex วันที่ 23 และ 15 เป็นเกณฑ์ว่าอ้างประกาศ rd.go.th

## 1.9.9 — 2026-11-12

- eval: ตัวให้คะแนน regex ที่เขียน `(?i)` ในตัว pattern (JavaScript ไม่รับ จึง error เงียบ) ย้ายเป็น `flags: i` · เคสที่มีไฟล์ประกอบใน `resources/` ได้ `fixture.sh` + `scaffold_script` ใต้ `context:` (เดิมวาง `add_dirs` ใต้ `execution:` ซึ่งถูกเมิน) · ยังไม่ได้รันยืนยันเพราะหน่วยความจำเครื่องไม่พอ

## 1.9.8 — 2026-11-12

- สำเนา `superuser/references/team-roles.md` ของ plugin นี้เป็นภาษาอังกฤษตาม superuser 3.39.1

## 1.9.7 — 2026-11-11

- `superuser/SKILL.md` ของ plugin นี้เป็นภาษาอังกฤษ (เล็กลงราว 40%) · คำไทยที่ hook ตรวจ ป้ายสถานะ และชื่อเอกสารราชการไทยคงไว้

## 1.9.6 — 2026-11-11

- สำเนา `superuser/references/` (brief-template · review-lenses · team-roles) ตรงกับแกน 3.38.0: ใบสั่งงานสั้น · โหมด test ของผู้ตรวจ · รอลูกทีมแบบ background

## 1.9.5 — 2026-11-11

- `superuser/references/team-roles.md` ตรงกับแกน: ผู้ตรวจในงบสมดุลใช้ระดับกลางทุกรอบ ระดับใหญ่เฉพาะรอบสุดท้ายของงานเสี่ยง

## 1.9.4 — 2026-11-11

- ใบสั่งงานแบบสั้นของ `worker` ตาม `superuser` 3.36.0: ชี้ไฟล์และหัวข้อของ spec แทนการคัดลอก · 1 หน่วยของโจทย์ = 1 ใบ เขียนทั้งโค้ดและ test

## 1.9.3 — 2026-11-11

- ใบสั่งงานแบบสั้นสำหรับ `worker` (`references/brief-template.md`) และ `team-roles.md` ตามต้นฉบับใน `superuser` 3.35.0: ลูกทีมค่าเริ่ม `haiku` รัน test เองได้

## 1.9.2 — 2026-11-10

- `shop-daily-briefing`: เรื่องที่เหลือพับเป็นบรรทัดเดียวคั่นด้วย · ไม่ทำเป็นรายการย่อยและไม่ใส่คำแนะนำรายเรื่อง (eval 2026-11-10 พับเป็น 3 บรรทัดทุกรอบ)
- eval `shop-daily-briefing-behaviour`: เกณฑ์ข้อ 3 รับจำนวนออเดอร์หรือจำนวนราย เมื่อข้อมูลไม่มียอดบาท
- eval `shop-daily-briefing-behaviour`: เกณฑ์ข้อ 3 คืนคำ "ขั้นถัดไปที่ทำได้วันนี้" โดยตัดสินจากความหมาย ไม่ต้องมีคำว่าวันนี้ในคำตอบ

## 1.9.1 — 2026-11-10

- `product-listing`: เรื่องรูปสินค้าชี้ `marketplace-product-images` (ขนาด พื้นขาว รูปที่ถูกปฏิเสธ) ส่วนแบนเนอร์และโพสต์ชี้ `social-formats`
- `thai-business-setup`: ย้ายตารางหัวข้อ 1-3 ไป `references/` 3 ไฟล์ (รูปแบบธุรกิจ · ภาษีเงินได้เทียบ · จดทะเบียน) SKILL.md เหลือสรุปและลิงก์ตรง
- เคส eval ใหม่ 8 ไฟล์ `e-tax-invoice` `seller-tax-basics` `social-security-th` `multi-shop-stock` (trigger และ behaviour อย่างละ 1) ยังไม่ได้รัน
- `win-back-customers`: ส่งข้อความการตลาดได้เฉพาะคนที่มีบันทึกความยินยอม และทุกข้อความมีวิธีเลิกรับ · ฐานประโยชน์โดยชอบด้วยกฎหมายกับลูกค้าเก่ายังรอยืนยันกับทนาย
- `multi-shop-stock`: สูตรใน `references/reorder-point.md` หักของที่สั่งแล้วยังไม่ถึง (on order) ตรงกับ SKILL.md และ `stock-calc.mjs`
- `refund-request`: สายด่วน 1166 ตรวจกับหน้าทางการ complaint.ocpb.go.th แล้ว 2026-11-10
- ที่มาของ Anthropic ใน `multi-shop-stock` `payroll-th` `doc-quotation` `sme-bookkeeping` `pdpa-workflow` `win-back-customers` `shop-daily-briefing` ระบุ repo · Apache-2.0 · วันที่ดู

## 1.9.0 — 2026-11-10

- skill ใหม่ `shop-daily-briefing`: สรุปเรื่องที่ต้องตัดสินใจวันนี้ 3–6 ข้อจากข้อมูลที่ดึงวันนี้ เรียงตามเงินที่เสี่ยง
- skill ใหม่ `win-back-customers`: หาลูกค้าประจำของร้านเองที่หายไปตามรอบซื้อของแต่ละคน ร่างข้อความรายคนให้เจ้าของอนุมัติ ห้ามทักลูกค้าแพลตฟอร์มนอกแอป
- `multi-shop-stock`: หัวข้อสินค้าค้างสต็อก (ช้า 28 วัน · ตาย 90 วัน · ล้น 120 วัน) และ `stock-calc.mjs` คิดเงินจมกับของที่สั่งแล้วยังไม่ถึง
- `sme-bookkeeping`: ปิดเดือนเพิ่มจับคู่ยอดโอนสุทธิกับธนาคาร หารายการซ้ำ และรายการใบเสร็จขาด
- `doc-contract-th`: โหมดตรวจสัญญาที่คู่ค้าส่งมา 8 หมวดความเสี่ยง ยกข้อความเดิมคู่คำอธิบาย
- `product-listing`: ห้ามเดาคุณสมบัติสินค้า และโหมดตรวจลิสต์ทั้งร้าน
- `payroll-th`: เช็ก 9 ข้อก่อนคำนวณเงินเดือน เทียบงวดก่อน
- `chat-reply-templates`: ตอบตามนโยบายร้านที่เขียนไว้ และลำดับแชตตามเงินเสี่ยงกับเส้นตาย
- `returns-and-bad-reviews`: ทบทวนรีวิว 1–3 ดาวรายเดือนเป็นธีมพร้อมคำพูดจริง
- `labour-law-basics`: เช็ก 7 ข้อก่อนเลิกจ้าง (ม.43 · ม.49 ศาลแรงงาน) แยกลูกจ้างกับฟรีแลนซ์ และค่าชดเชยยกเว้นภาษีตามคู่มือ ภ.ง.ด.91 ปี 2568
- `pdpa-workflow`: คำขอใช้สิทธิมีจดหมายตอบรับ ตารางไล่ระบบ บันทึกการปฏิเสธ และเช็กลิสต์ข้อตกลงกับผู้ประมวลผล
- `cash-flow`: พยากรณ์กรณีเงินเข้าช้า และธงความเสี่ยงที่ระบุช่องทาง สัปดาห์ ยอด
- `doc-quotation`: ตามหนี้ลูกค้าเครดิตทั้งชุด ตรวจยอดเข้าก่อน ดอกเบี้ยผิดนัด 5% ต่อปีตาม ธปท.
- `line-chatbot`: กันคำสั่งแฝงในข้อความลูกค้า ห้ามบอตยืนยันคืนเงินเอง ความจำมีอายุ และชุดทดสอบหลอกคู่ปกติ
- `marketplace-fees-pricing`: โปรโมชันต้องมีสินค้า ความลึก วันสิ้นสุด และตารางกำไรก่อน-หลัง
- `social-security-th`: เงินว่างงานกรณีถูกเลิกจ้างระบุทั้ง 60% (ข่าวรัฐบาล) และ 50% (หน้า SSO ปี 2567) พร้อมที่ลงทะเบียน e-service.doe.go.th
- agent `shop-manager` และ `customer-chat` รับ skill ใหม่ · triggers เพิ่ม 2 แถว

## 1.8.3 — 2026-11-10

- อ้างถึง plugin ซอฟต์แวร์ด้วยชื่อใหม่ `software-development` (เดิม `software-company`)
- ของกลางจาก superuser 3.33.0 (sync): ขั้นตรวจงานใหม่ใน `playbook-review` · แจกงานและรอลูกทีมใน `team-roles` · รอบ `playbook-unattended-run` มีตรวจเครื่องมือและกล่องขาออก · แม่แบบสมุดงาน ledger และแนวคิดที่ปฏิเสธใน `templates/` · แม่แบบ `config.json` มีโมดูล hook ใหม่

## 1.8.2 — 2026-11-08

- `references/examples.md`: ตัวอย่างระดับโมเดลจัดตามกฎ 3 ข้อของ superuser 3.26.0 (งานเสี่ยง → opus · งานกลไกที่มีแบบ → haiku · ที่เหลือ → sonnet)

## 1.8.1 — 2026-11-08

- `refund-request`: เลขขั้นเรียงเป็น Step 1 → 2 · `references/complaint-letter.md` ลบสารบัญซ้ำและลดระดับหัวข้อแม่แบบ (แก้ใน PR #75 ขึ้นเลขรุ่นที่นี่เพื่อให้เครื่องที่ติดตั้งแล้วอัปเดตได้)

## 1.8.0 — 2026-11-08

- ยุบ `complaint-letter-th` เข้า `refund-request` · ขั้นบันไดร้องเรียนและแม่แบบจดหมายอยู่ใน `references/complaint-letter.md` · **เรียกชื่อเก่าไม่ได้แล้ว**
- คำสั่ง `/e-commerce:complain` · agent `consumer-advocate` · playbook `complaint` `refund` `review` · triggers · `warranty-tracker` ชี้ตัวใหม่

## 1.7.1 — 2026-11-07

- ประหยัด token (audit หัวข้อ 8): ย้ายตาราง ตัวอย่าง และเช็กลิสต์ที่ใช้บางครั้งจาก SKILL.md ไป references/ ใน `hiring-th` `buy-compare` `product-listing` `cash-flow` `line-broadcast` `shipping-compare` `multi-shop-stock` `warranty-tracker` (ความหมายเดิม เพิ่มลิงก์) · `warranty-tracker` เพิ่มกฎ archive แถวหมดประกันและอ่านเฉพาะแถวที่ใกล้ครบ · `superuser/SKILL.md` ตัดประโยคซ้ำ 1 บรรทัด

## 1.7.0 — 2026-11-07

- agent `customer-chat`: ตอบด้วยน้ำเสียงจากแชตจริงของร้านตาม `chat-reply-templates` ข้อ 0
- หัวข้อใหม่ "0 · หาแบบที่มีอยู่ก่อน" ใน 5 skill: `chat-reply-templates` (น้ำเสียงจากแชตจริงของร้าน) · `doc-quotation` (ใบเสนอราคาฉบับก่อน · ต่อเลขรัน) · `hiring-th` (ประกาศเดิมและประกาศตำแหน่งเดียวกันในตลาด) · `line-broadcast` · `live-selling-script` (ตัวเลขครั้งก่อนของร้าน)
- eval ใหม่ 2 เคส `chat-reply-templates-existing` · `doc-quotation-existing` (ยังไม่ได้รัน)

## 1.6.0 — 2026-11-07

- เอาคำสั่งที่เป็นแค่ทางลัดไปหา skill ตัวเดียวออก 13 ตัว เรียก skill ตรงแทน เช่น `/e-commerce:buy-compare` · ขั้นตอนและ `argument-hint` ของคำสั่งเดิมย้ายไปหัวข้อ "เรียกเป็นคำสั่ง" ท้าย SKILL.md ของ skill ปลายทาง: `compare` → `buy-compare` · `contract` → `doc-contract-th` · `line-bot` → `line-chatbot` · `line-setup` → `line-oa-setup` · `listing` → `product-listing` · `live-script` → `live-selling-script` · `payroll` → `payroll-th` · `pdpa` → `pdpa-workflow` · `price-check` → `marketplace-fees-pricing` · `quotation` → `doc-quotation` · `reply` → `chat-reply-templates` · `tax-due` → `tax-vat-th` · `year-end-filing` → `dbd-annual-filing`

## 1.5.0 — 2026-10-28

- skill ใหม่ `import-landed-cost` แยกจาก `thai-business-setup` หัวข้อ 5 (ต้นทุนนำเข้าจากจีนต่อชิ้น · กติกาอากรปี 2569 · ทางรถหรือทางเรือ) ย้ายเนื้อหาแบบตัดแปะ ไม่เขียนใหม่ · `landed-cost.mjs` `rates.json` `example.json` ย้ายตามไปที่ `import-landed-cost/scripts/`
- `thai-business-setup` เหลือเลือกรูปแบบ จดทะเบียน และเช็กลิสต์หลังจด แล้วชี้ไป skill ใหม่ 1 บรรทัด (269 → 182 บรรทัด)
- agent `shop-manager` ใช้ `import-landed-cost` ก่อนตั้งราคาสินค้าที่สั่งจากจีน · แถวใหม่ใน `superuser/references/triggers.md`
- eval 3 เคสของ `import-landed-cost` (ควรเปิด · ไม่ควรเปิด · behaviour) ยังไม่ได้รัน

## 1.4.0 — 2026-10-28

- สคริปต์ใหม่ 3 ตัว: `tax-compare.mjs` ใน `seller-tax-basics` (หักเหมา 60% เทียบหักจริงพร้อมวิธีที่ 2 และโหมดบุคคลเทียบบริษัท SME ส่งต่อ `decide.mjs payoff`) · `stock-calc.mjs` ใน `multi-shop-stock` (buffer · จุดสั่งซื้อ · จำนวนสั่ง) · `landed-cost.mjs` ใน `thai-business-setup` (ต้นทุนนำเข้าต่อชิ้น 2 แบบ) · อัตราอยู่ใน `rates.json` ที่มีวันที่ตรวจ
- `price-calc.mjs` เตือนเมื่ออัตราเก่ากว่า 30 วัน · margin_pct น้อยกว่า 1 · voucher ตั้งแต่ราคาขาย และหยุดเมื่อต้นทุนรวม 0
- `payroll.mjs` เตือนเมื่อ rates.json เก่ากว่า 90 วัน · เงินสุทธิติดลบ · PVD ใส่เป็นเศษส่วน และ self-test เทียบอัตราขั้นสูงสุดกับ facts.json
- `thai-doc-total.mjs` อ่าน VAT 7% จาก `rates.json` เตือนเมื่อเก่าหรือเลย 30 ก.ย. 2570 และหยุดเมื่อยอดเกิน 9,999,999,999.99 บาท
- สคริปต์ทุกตัว import จากสคริปต์อื่นได้โดยไม่รัน CLI
- `buy-compare` ให้คะแนนด้วย `decide.mjs score` · TCO เป็นบาท · งบสูงสุดเป็นกฎ must
- `hiring-th` เปลี่ยนกฎคะแนนเสมอ: เดิมตัดสินที่เกณฑ์น้ำหนักมากสุด ตอนนี้รัน `decide score` แล้วให้คณะสัมภาษณ์ตัดสิน
- `hiring-th` ดูความนิ่งของอันดับผู้สมัครด้วย `decide.mjs score` และย้ายสัมภาษณ์ ตรวจบุคคลอ้างอิง PDPA จดหมายเสนองาน สัปดาห์แรก ประกาศภาษาอังกฤษไป references/ (304 → 166 บรรทัด)
- `thai-business-setup` เทียบบุคคลกับบริษัท 3 สถานการณ์กำไรด้วย `decide.mjs payoff` · ไม่เดาโอกาสแทนผู้ใช้
- `multi-shop-stock` แบ่งระดับ stock ด้วยจำนวนวันที่ขายได้แทนจำนวนชิ้น และบอกเหตุผลของ buffer +2 (ค่าตั้งต้น ยังไม่ได้วัด)
- `promptpay-qr` เพิ่มหัวข้อตรวจเงินเข้าบัญชีจริงก่อนส่งของ ไม่ส่งของด้วยสลิป และให้อ่านชื่อบัญชีที่แอปแสดงก่อนพิมพ์ QR
- `complaint-letter-th` description บอกชัดว่าเป็นฝั่งผู้ซื้อ
- ตารางคำสั่ง slash 14 ตัวใน `superuser/references/triggers.md`
- `evals/` ชุดแรก 5 skill (trigger ควรเปิด 3 ไม่ควรเปิด 3 และ behaviour 1 ต่อ skill) ยังไม่ได้รัน

## 1.3.1 — 2026-10-28

- `promptpay.mjs` ตรวจหลักตรวจสอบของเลข 13 หลัก เลขที่พิมพ์ผิดหยุดก่อนได้ QR ที่โอนเงินไปผิดคน
- `payroll.mjs` คิดประกันสังคมจากค่าจ้างเฉลี่ยต่อเดือนแล้วกระจายเป็นต่องวด เดิมใช้ค่าจ้างต่องวดเป็นฐานรายเดือน จ่ายรายสัปดาห์จึงหักและลดหย่อนผิด

## 1.3.0 — 2026-10-28

- สคริปต์ใหม่ที่คิดเลขแทน AI: `promptpay.mjs` (payload PromptPay และ CRC16 ตรงตัวอย่างใน skill ทุกตัวอักษร) · `thai-id.mjs` (หลักตรวจสอบเลขผู้เสียภาษี 13 หลัก) · `thai-doc-total.mjs` (VAT · หัก ณ ที่จ่าย · ยอดเป็นตัวหนังสือ) · `price-calc.mjs` (ราคาขายหลังค่าธรรมเนียม อัตรารับจากไฟล์ที่มีวันที่ตรวจ) · `payroll.mjs` (ภาษีหัก ณ ที่จ่ายและประกันสังคม ค่าอยู่ใน `rates.json` ผูกกับ `facts.json`) · ทุกตัวมี self-test และ CI รัน
- `line-oa-setup` บอกวิธีติดตั้ง MCP ทางการของ LINE (`@line/line-bot-mcp-server@0.5.0` รุ่น preview) แบบล็อกรุ่นให้ผู้ใช้ติดตั้งเอง ไม่ส่งไปกับ plugin

## 1.2.0 — 2026-10-27

- ตัดสินด้วยตัวเลขผ่าน `decision-scoring`: `shipping-compare` ให้คะแนนขนส่ง · `live-selling-script` และ `line-broadcast` เลือกชิ้นหรือ segment ภายใต้งบด้วย knapsack · `returns-and-bad-reviews` สู้เคลมเมื่อค่าคาดหวังเป็นบวกและมีหลักฐาน · `warranty-tracker` ประกันขยายด้วยค่าคาดหวัง · `cash-flow` ปิดช่องว่างเงินสดจากทางที่ต้นทุนต่อบาทต่ำสุด

## 1.1.3 — 2026-10-27

- ไอคอนประจำ plugin `assets/icon.png` (512) และ `assets/icon.svg` · ช่อง `icon` ใน plugin.json (ใช้ในหน้ารายการของ directory) · ทำตาม `design-references`: ค้นต้นแบบบน Dribbble แล้วถอดสีหลักจากงานต้นแบบ หมุนเฉดต่อ plugin · ผ่าน design-critic

## 1.1.2 — 2026-10-26

- `hiring-th` และ `labour-law-basics`: ม.17 ตรวจกับตัวบทในราชกิจจานุเบกษา (เล่ม 115 ตอน 8 ก) · ม.17/1 ตามสรุปของสำนักเลขาธิการวุฒิสภา · ถอดป้าย (รอยืนยัน)

## 1.1.1 — 2026-10-26

- ไอคอนในเนื้อหาเปลี่ยนเป็นคำ · ป้ายในร่างสัญญาเปลี่ยนจาก ⚠️ เป็น `[ให้ทนายตรวจ]` (`doc-contract-th` · agent `thai-doc-writer`)

## 1.1.0 — 2026-10-25

- `tax-vat-th`: ค่าปรับยื่น ภ.พ.30 ช้าแก้ให้ถูก เป็น 2% · 5% · 10% · 20% **ของเบี้ยปรับ** (เกิน 60 วันได้ 20%) ตามคำสั่ง ท.ป.81/2542 ข้อ 5(1) แก้โดย ท.ป.369/2569 มีผล 3 ก.ค. 2569 · เดิมเขียน 3 ขั้นและอ้าง ป.4/2528 · VAT 7% ถึง 30 ก.ย. 2570 และ e-Filing ยื่นเพิ่ม 8 วันสำหรับแบบที่ครบกำหนดถึง 31 ม.ค. 2570 ยืนยันแล้ว (หลังจากนั้นยังรอยืนยันว่าต่ออายุไหม)
- `marketplace-fees-pricing`: หมายเหตุเรื่อง กขค. ตรึงค่าธรรมเนียม 6 แพลตฟอร์ม 6 เดือน (ยังรอยืนยัน) · อัตราค่าธรรมเนียมยังไม่ได้ตรวจซ้ำรอบนี้
- skill ใหม่ `sme-bookkeeping`: บัญชีรายรับรายจ่ายจากบัญชีธนาคารและรายงานยอดโอนของแพลตฟอร์ม · ใครต้องทำรายงานเงินสดรับ-จ่าย · เก็บเอกสาร 5 ปี (พ.ร.บ.การบัญชี ม.14 · ประมวลรัษฎากร ม.87/3) ขยายได้ถึง 7 ปี · แยกเงินส่วนตัวกับเงินร้าน · ปิดบัญชีสิ้นเดือน · เมื่อไรควรจ้างสำนักงานบัญชี · แม่แบบชีตใน `references/` · ระยะเวลาลงรายการของกรมพัฒนาธุรกิจการค้าติด (รอยืนยัน)
- skill ใหม่ `cash-flow`: ประมาณการเงินสด 13 สัปดาห์ · วัดระยะเวลาเงินเข้าจริงของแต่ละช่องทาง (แพลตฟอร์ม · COD) · วันจ่ายภาษีหัก ณ ที่จ่าย VAT และประกันสังคมเป็นเงินออก · สัญญาณเตือนและสิ่งที่ทำ · แม่แบบใน `references/` · รอบโอนเงินของแต่ละแพลตฟอร์มติด (รอยืนยัน)
- agent `tax-helper` โหลด `sme-bookkeeping` · `cash-flow` · ตัวกระตุ้นทั้ง 2 ตัวชี้มาที่ `tax-helper`
- agent `tax-helper` โหลด `seller-tax-basics` · `hiring-th` · `thai-business-setup` ด้วย · ตัวกระตุ้นของ 2 ตัวหลังชี้มาที่ `tax-helper`
- รวม plugin `thai-workplace` เข้ามา: skill 19 ตัว คำสั่ง 8 ตัว (เอกสารธุรกิจ · ภาษีและปฏิทินยื่นแบบ · เงินเดือน · ประกันสังคม · กฎหมายแรงงาน · รับพนักงาน · เปิดบริษัท · ยื่นสิ้นปี · PDPA · LINE OA · พร้อมเพย์ · วันหยุด) · agent `thai-doc-writer` · `tax-helper` · `compliance-helper` · `line-admin` · playbook `business-doc` · `monthly-close` · `year-end` · `pdpa-setup` · `line-oa`
- `seller-tax-basics` กลับมาอยู่ plugin เดียวกับฝั่งขาย · ตัวชี้ที่เคยบอกให้ติดตั้ง `thai-workplace` เพิ่มไม่ต้องใช้แล้ว
- `line-richmenu` ไม่ได้ย้ายมาด้วย ไปอยู่ `graphic-design` เพราะเป็นงานออกแบบภาพเมนู
- prompt ของ `thai-workplace` 4 ไฟล์ย้ายไป `prompt/e-commerce/` · README รวมตาราง "เลือกจากสถานการณ์" ของงานหลังบ้านไว้ท้ายไฟล์
- ผู้ที่ติดตั้ง `thai-workplace` ไว้: `/plugin uninstall thai-workplace` แล้วติดตั้ง `e-commerce` · ชื่อ skill และ command เดิมใช้ได้เหมือนเดิมภายใต้ `e-commerce:`

## 1.0.0 — 2026-10-23

- รวม `online-seller` + `consumer-rights` เป็น plugin เดียว — ครอบซื้อ-ขายออนไลน์ทั้งสองฝั่ง
- ชื่อ skill และ command เดิมทุกตัวใช้ได้เหมือนเดิม · playbook ของทั้งสองฝั่งรวมอยู่ใน skill `superuser`
- `seller-tax-basics` ย้ายไป `thai-workplace` (ภาษี/เอกสารธุรกิจไทยอยู่ด้วยกัน) · ทุกที่ที่ชี้ไปบอกชื่อ plugin ไว้แล้ว
- ถอด plugin เดิม: `/plugin uninstall online-seller` และ `/plugin uninstall consumer-rights`
- `marketplace-fees-pricing`: ค่าธรรมเนียม ฿1.07 ต่อคำสั่งซื้อของ TikTok Shop คิดเฉพาะร้านที่ขายเกิน 100 ชิ้นใน 30 วันล่าสุด ร้านที่เล็กกว่านั้น ฿0 (flowaccount.com 2026-08-10) · Commerce Growth Fee แหล่งไม่ตรงกัน (6.42% กับ 5.89%) ติด (รอยืนยัน) · รอบขึ้นค่าคอมมิชชันของ Shopee มีข่าวลงวันที่ต่างจากตาราง ติด (รอยืนยัน)
- `product-listing`: คู่ตัวอย่างคำบรรยายแบบอ่อนกับแบบแข็ง (ประโยชน์ที่มีตัวเลข) · ตารางหาสาเหตุที่สินค้าขายไม่ออกจากตัวเลขของร้าน (ยอดเห็น · อัตราคลิก · คำสั่งซื้อ)
- `chat-reply-templates` · `returns-and-bad-reviews`: ข้อความตอบลูกค้าเขียนใหม่ตามระดับภาษาแชตร้าน คงคำขอโทษ ขอบคุณ นะคะ ไว้ ตัดเฉพาะข้อเท็จจริงที่ซ้ำ
- `complaint-letter-th` · `refund-request`: แม่แบบจดหมายย้ายไป `references/` · กำหนดเวลาเขียนเป็น "ภายใน 7 วัน นับจากวันที่ได้รับหนังสือฉบับนี้" · `multi-shop-stock` เก็บชีตสต็อกนานเท่าเอกสารภาษี อย่างน้อย 5 ปี
- `complaint-letter-th` แก้ข้อกฎหมายตามราชกิจจานุเบกษาและแหล่งอิสระอีก 4 แหล่ง (ตรวจ 2026-10-23): ผู้ประกอบธุรกิจฟ้องผู้บริโภคได้ที่ศาลที่ผู้บริโภคมีภูมิลำเนาแห่งเดียว (มาตรา 17 · ข้อความก่อนหน้านี้อ่านกลับความหมาย) · ผู้บริโภคได้รับยกเว้นค่าฤชาธรรมเนียม แต่ไม่รวมค่าฤชาธรรมเนียมในชั้นที่สุด และศาลสั่งให้จ่ายได้ถ้าฟ้องโดยไม่มีเหตุผลอันสมควร (มาตรา 18 ไม่เคยถูกแก้ จึงเอา (รอยืนยัน) ออก) · ผู้บริโภคเป็นโจทก์ยื่นที่ศาลที่มูลคดีเกิดหรือที่ผู้ประกอบธุรกิจมีภูมิลำเนา (รอยืนยัน) · ตัด "ไม่ต้องมีทนาย" ที่ตัวบทไม่ได้เขียนไว้
