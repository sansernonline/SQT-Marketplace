# autonomous-commerce-prompt — ระบบขายออนไลน์ครบวงจรหลายช่องทาง: การตลาด เชื่อม API และคุมกำไร

ยังไม่ได้ทดสอบจริง

ใช้คู่กับ plugin `e-commerce` · ไฟล์นี้รวม prompt 3 ฉบับ · 1 ฉบับ = 1 ส่วนของวงจรสร้างรายได้อัตโนมัติบน Shopee · Lazada · TikTok Shop และ LINE OA โดยไม่ขายขาดทุนและไม่ผิดกฎแพลตฟอร์ม/PDPA

## วิธีใช้

1. เปิด Claude Code, Codex CLI หรือ Gemini CLI ที่**โฟลเดอร์ร้าน** (1 ร้าน 1 โฟลเดอร์)
2. กรอกช่อง "ผู้ใช้กรอก" ของฉบับที่จะทำ · วางไฟล์ต้นทุน สต็อก หรือรายงานยอดขายไว้ใน `inbox/`
3. วางทั้งไฟล์ แล้วพิมพ์ต่อท้ายว่าจะทำฉบับไหน เช่น `ทำข้อ 1` หรือ `ทำทั้งหมด`

<!-- rules:begin -->
**กฎการทำงาน (agent ต้องทำตาม):** เปิด skill `superuser` ของ plugin `e-commerce` ก่อนเริ่ม แล้วทำตาม playbook ที่ฉบับนั้นระบุทุกขั้น · กฎร่วม (อ่าน `.claude/superuser/CONTEXT.md` ก่อนเริ่ม · ไม่ถามผู้ใช้ ตัดสินใจเองด้วยการค้นผ่าน Source-Tier Gate และโหวต 3 agent ที่มี Devil's Advocate ตาม `references/voting.md` · บันทึกการตัดสินใจ `D<n>` · รายการ "รออนุมัติ" · รอบเรียนรู้ · สรุปงานตอนจบ) อยู่ในแกนของ plugin `superuser` ที่ skill นั้นใช้ร่วม ไม่เขียนซ้ำที่นี่ · อ่าน skill `shop-principles` ก่อนลงมือว่างานแบบนี้ที่ดีเป็นอย่างไร แล้วตรวจผลเทียบหลักนั้นตอนจบ · จุดที่ต้องเลือก → ใช้ค่าตั้งต้นของเจ้าของใน `~/.claude/superuser-style.md` ก่อน ไม่มี → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/ตัวบทกฎหมาย/ผลวัดจริงก่อน ห้ามโหวตจากคำเดา) แล้วโหวต 3 agent ที่มี Devil's Advocate เลือกทางที่เสียน้อยสุดถ้าผิด แล้วจดไว้ใต้หัวข้อ **ตัดสินใจเอง** · ช่อง "ผู้ใช้กรอก" ที่ยังว่างซึ่งเป็นข้อเท็จจริงที่มีแต่ผู้ใช้รู้ (ตัวเลข ชื่อ วันที่ ยอดเงิน) → ไม่เดา ใส่ `(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)` แล้วทำต่อ · งานที่ผู้ใช้ต้องทำเอง (ล็อกอิน บัตร คีย์ ลงชื่อ) และของที่ย้อนไม่ได้ (ส่ง จ่าย ยื่น โพสต์ ลบ) → รวมไว้ใต้หัวข้อ **ต้องให้คุณทำ** ตอนจบ ไม่หยุดถามกลางทาง · skill ที่อ้างข้าม plugin (ชื่อ plugin อยู่ในวงเล็บ) ไม่ได้ติดตั้ง → ข้ามแล้วบอกในรายงาน · เปิดผ่านคำสั่ง skill ไม่ได้ → อ่าน `skills/<ชื่อ>/SKILL.md` ในโฟลเดอร์ plugin แทน · ไม่มี agent ที่อ้าง → ใช้ agent ทั่วไปพร้อมเปิด `agents/<ชื่อ>.md` · หาไม่เจอทั้ง 2 ทาง → ข้ามชิ้นนั้น ทำส่วนอื่นให้จบ แล้วรายงานว่าติด

**วนจนเสร็จ (agent loop):** ทุกฉบับวน ทำ → ตรวจ → แก้ → ตรวจซ้ำ จนผ่านทุกข้อที่ฉบับนั้นต้องมี · ตรวจด้วยหลักฐานจริง (เปิดไฟล์ · รันคำสั่ง · เทียบแหล่ง) ไม่ใช่คำบอกของตัวที่ทำ · รอบตรวจใช้ `reviewer` ตัวใหม่ทุกรอบ · ไม่ผ่าน → แก้ที่ต้นเหตุแล้วตรวจซ้ำทั้งข้อเดิมและจุดที่แก้ · เหลือแค่ข้อระดับต่ำ → ปิดได้แล้วลงรายงาน · ครบเพดานรอบ (งานกลาง 3 · งานใหญ่หรืองานเสี่ยง 5) ยังไม่ผ่าน → ติดป้าย `ติด` ทำส่วนอื่นให้จบ แล้วรายงานข้อที่เหลือ · รายละเอียดอยู่ใน skill `superuser` กฎข้อ 3
<!-- rules:end -->

**ขอบเขต (ห้ามข้าม):** ค่าธรรมเนียม Shopee/Lazada/TikTok Shop ตรวจกับ Seller Centre หรือหน้าทางการรอบนี้ ติดวันที่ · คำโฆษณาอาหาร/เสริมอาหาร/เครื่องสำอางต้องผ่านกฎ อย. และ สคบ. · ข้อความ LINE ถึงลูกค้าต้องมีบันทึกความยินยอมตาม PDPA และปุ่มยกเลิก · ห้ามลดราคาต่ำกว่า `floor_net_margin_pct` โดยอัตโนมัติ · การปรับหน้าร้านจริง ยิงแอด และส่งข้อความถึงลูกค้า อยู่ใน "รออนุมัติ" เสมอ

**ภาษาและไฟล์:** เขียนตาม `human-writing` · เก็บแผนใน `commerce/` และบริบทแบรนด์ใน `MARKETING-CONTEXT.md`

| # | งาน | playbook | ได้ไฟล์ |
|---|---|---|---|
| 1 | วาง `MARKETING-CONTEXT.md` + ตรวจ conversion (CRO) + กำหนดเพดานกำไร `floor_net_margin_pct` | `autonomous-commerce` (ขั้น 1–2) | `MARKETING-CONTEXT.md` · `commerce/unit-economics.csv` · `commerce/cro-audit.md` |
| 2 | ออกแบบและเชื่อม Stock Master + Partner API (Shopee/Lazada/TikTok/LINE) โหมด Sandbox | `autonomous-commerce` (ขั้น 3–4) | โครง sync API + ผลทดสอบ sandbox กันขายเกินและกันลดราคาขาดทุน |
| 3 | วางวงจรรายงาน P&L / ROAS รายวัน + ร่างโปรโมชันและ LINE CRM พร้อม `รออนุมัติ` | `autonomous-commerce` (ขั้น 4–6) | `commerce/daily-pnl-template.md` · `commerce/line-crm-drafts.md` · รายการ `รออนุมัติ` |

ใช้ต่อกัน: วางระบบร้านอัตโนมัติตั้งแต่ต้น → 1 → 2 → 3 · เตรียมไลฟ์หรือแคมเปญวันเลขเบิ้ลเฉพาะรอบ → `campaign-live-prompt.md` · ปิดบัญชีและภาษีร้าน → `tax-filing-prompt.md`

---

## 1. วาง `MARKETING-CONTEXT.md` + ตรวจ conversion (CRO) + กำหนดเพดานกำไร

playbook `autonomous-commerce` (ขั้น 1–2) · agent `shop-manager` + `marketer` · skill `autonomous-commerce` · `pricing-and-costs` · `shop-marketing` (`references/marketing-context.md` · `references/cro-and-funnel.md`) · `sales-copy`
**ผลลัพธ์:** `MARKETING-CONTEXT.md` · `commerce/unit-economics.csv` (มี `floor_net_margin_pct` ทุก SKU) · `commerce/cro-audit.md` · ร่างหน้ารายการสินค้าที่ตรวจคำต้องห้ามแล้ว

### ข้อมูล (ผู้ใช้กรอก)

- ชื่อร้าน / หมวดสินค้า / ช่องทางที่ขาย (Shopee · Lazada · TikTok Shop · LINE OA · เว็บ):
- รายการ SKU ต้นทุนต่อชิ้น ราคาขายปกติ และสต็อกปัจจุบัน (path ใน `inbox/` หรือวางตาราง):
- กำไรสุทธิขั้นต่ำที่รับได้ (`floor_net_margin_pct` เช่น 15%):
- ลิงก์หน้าร้านหรือจุดที่คนดูเยอะแต่ไม่กดซื้อ (ถ้ามี):
- ประเภทสินค้าที่ต้องระวังคำโฆษณา (อาหาร · อาหารเสริม · เครื่องสำอาง · เครื่องมือแพทย์ · ทั่วไป):

### ต้องมีในผลงาน

1. `MARKETING-CONTEXT.md` ครบตำแหน่งแบรนด์ · ลูกค้าเป้าหมาย (ICP) · จุดต่างพร้อมหลักฐาน · คำต้องห้าม
2. ตาราง `unit-economics.csv` แยกต่อช่องทาง: ต้นทุน · ค่าคอมมิชชัน/ค่าธุรกรรม/ค่าแคมเปญ (อ้างแหล่งทางการติดวันที่) · ค่าส่ง · VAT · กำไรสุทธิเป็นบาทและ % · ราคาขายต่ำสุดที่ห้ามต่ำกว่า (`floor_net_margin_pct`)
3. รายงานตรวจ conversion funnel (`cro-audit.md`) ชี้จุดรั่วตั้งแต่ภาพปก · ราคา/โปร · รีวิว · หน้าตะกร้า พร้อมข้อเสนอแก้เรียงตามผลกระทบ
4. ร่างคำอธิบายสินค้าที่ผ่านการตรวจคำต้องห้าม สคบ./อย. (ไม่มีคำโอ้อวดเกินจริงหรือตัวนับถอยหลังปลอม)

---

## 2. ออกแบบและเชื่อม Stock Master + Partner API (Shopee/Lazada/TikTok/LINE) โหมด Sandbox

playbook `autonomous-commerce` (ขั้น 3–4) · agent `shop-manager` + `line-admin` (โค้ด: `ecommerce-engineer` ถ้าติดตั้ง `software-development`, ไม่มีใช้ `worker`) · skill `autonomous-commerce` (`references/marketplace-apis.md`) · `shop-operations` · `line-oa`
**ผลลัพธ์:** ระบบ Stock Master กลางและตัวเชื่อม Partner API โหมด Sandbox พร้อมผลทดสอบ idempotent webhook และด่านกันขายขาดทุน · **รออนุมัติ:** ใส่คีย์ API ร้านจริง · เปิด push ราคา/สต็อกขึ้นหน้าร้านจริง

### ข้อมูล (ผู้ใช้กรอก)

- ช่องทางที่ต้องการเชื่อมต่อ (Shopee Open Platform · Lazada Open Platform · TikTok Shop Partner Center · LINE Messaging API):
- สต็อกสำรองขั้นต่ำ (safety stock buffer) ต่อช่องทาง:
- รูปแบบการเก็บข้อมูลกลาง (SQLite · Postgres · Google Sheets · CSV):
- ภาษาโปรแกรมที่ต้องการ (ค่าตั้งต้น: TypeScript หรือ Python):

### ต้องมีในผลงาน

1. สถาปัตยกรรม 1 สต็อกกลาง (Single Source of Truth) อ้างอิงโมเดลจริงของแต่ละแพลตฟอร์ม (`open.shopee.com` · `open.lazada.com` แยก `SellableQuantity`/`WithholdQuantity`/`OccupiedQuantity` · `partner.tiktokshop.com` รองรับ webhook สถานะ `UNPAID`/`ON_HOLD` · `developers.line.biz`)
2. ตัวตรวจ guardrails ที่ทำงานอัตโนมัติและมีเทสต์ยืนยัน: (ก) ห้ามส่งราคาต่ำกว่า `floor_net_margin_pct` (ข) หัก safety stock ก่อนส่งยอดขึ้นแพลตฟอร์ม (ค) webhook replay ซ้ำไม่ตัดสต็อกเบิ้ล (idempotent) (ง) เก็บ API key/secret นอกโค้ดและแชต
3. ผลรันทดสอบในโหมด Sandbox/local mock ที่พิสูจน์ว่าทุกด่านกันพลาดทำงานจริง

---

## 3. วางวงจรรายงาน P&L / ROAS รายวัน + ร่างโปรโมชันและ LINE CRM พร้อม `รออนุมัติ`

playbook `autonomous-commerce` (ขั้น 4–6) · agent `marketer` + `shop-manager` + `reviewer` · skill `autonomous-commerce` · `shop-marketing` · `pdpa-workflow` · `shop-books`
**ผลลัพธ์:** `commerce/daily-pnl-template.md` (พร้อมสคริปต์คำนวณซ้ำได้) · `commerce/line-crm-drafts.md` · รายการ `รออนุมัติ` สำหรับงบแอด ส่วนลด และการส่ง broadcast

### ข้อมูล (ผู้ใช้กรอก)

- รายงานยอดขายและค่าแอดย้อนหลัง 7–30 วัน (path ใน `inbox/` · ไม่มี → สร้างเทมเพลตพร้อมตัวอย่างและติด `(รอยืนยัน)`):
- เพดานงบโฆษณาต่อวัน/ต่อเดือน และเป้าหมาย ROAS ขั้นต่ำ:
- กติกาการคัดกลุ่มลูกค้าใน LINE OA (เช่น ซื้อแล้วไม่กลับมาใน 30 วัน · มีบันทึกความยินยอม PDPA แล้ว):

### ต้องมีในผลงาน

1. สูตรและสคริปต์คำนวณรายงานรายวัน: ยอดขายรวม · ส่วนลด · ค่าธรรมเนียมแพลตฟอร์ม · ค่าส่ง · ค่าแอด · ต้นทุนสินค้า · กำไรสุทธิจริง (Contribution Margin) · ROAS และจุดคุ้มทุน ROAS (Break-even ROAS)
2. กฎแจ้งเตือนอัตโนมัติเมื่อ SKU ใด ROAS ต่ำกว่าจุดคุ้มทุน หรือสต็อกต่ำกว่า reorder point
3. ร่างข้อความ LINE CRM แยกตามเหตุผลของกลุ่มลูกค้า โดยกรองเฉพาะผู้ที่มีบันทึกความยินยอมตาม PDPA และมีวิธีขอยกเลิกชัดเจน
4. รายการ `รออนุมัติ` แยกชัด: ปรับงบแอดจริง · ลดราคาต่ำกว่าเพดาน · ยิง broadcast ถึงลูกค้าจริง
