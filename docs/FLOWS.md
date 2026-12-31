# ผังการทำงานของ SQT-Marketplace (Project Flows)

เอกสารนี้สรุปผังการทำงานจริงทั้งระบบของ `SQT-Marketplace` ทั้ง 6 plugin ตั้งแต่สถาปัตยกรรมกลาง ระบบตัดสินใจอัตโนมัติแบบไม่ต้องหยุดถาม ไปจนถึงผังงานปลายทางของแต่ละสายงาน รูปภาพ PNG ทั้งชุดสร้างจากไฟล์จริงใน `plugins/` ด้วย `scripts/diagrams/make.py` และอัปเดตล่าสุดเมื่อ 2026-12-21

- ดูรูปทั้งหมดแยกตาม plugin และ playbook: [`docs/plugins/README.md`](plugins/README.md)
- ดูชุดคำสั่งพร้อมวาง (Pre-prompts): [`prompt/README.md`](../prompt/README.md)
- ดูคู่มือการใช้งานหลัก: [`docs/USAGE.md`](USAGE.md)

---

## 1. สถาปัตยกรรมภาพรวมและท่อส่งออก (Build & Sync Pipeline)

ทุก plugin สาขาพึ่งพาแกนกลาง `superuser` ผ่าน `dependencies` โดยต้นฉบับอยู่ที่ `plugins/` เท่านั้น เอกสาร ตัวนับ รูปภาพ และชุดแจกจ่าย (`dist/`) สำหรับ Claude Code · Codex CLI · Gemini CLI · Google Antigravity · claude.ai ล้วนสร้างออกจากต้นฉบับด้วยสคริปต์อัตโนมัติ

![ภาพรวม marketplace](plugins/marketplace-overview.png)

```mermaid
flowchart LR
  SRC["plugins/ (ต้นฉบับ 6 plugins)"] --> SYNC1["sync-superuser.mjs (คัดลอกของกลาง)"]
  SYNC1 --> SYNC2["sync-prompt-rules.mjs (ซิงค์กฎ prompt)"]
  SYNC2 --> SYNC3["sync-docs.mjs + sync-file-map.mjs"]
  SYNC3 --> DIAG["scripts/diagrams/make.py (สร้าง PNG + docs/plugins/)"]
  DIAG --> BUILD["build-targets.mjs (สร้าง dist/ ทุกแพลตฟอร์ม)"]
  BUILD --> VAL["validate-marketplace.mjs (ตรวจ 0 error)"]
  VAL --> PR["Branch งาน → PR → Merge เข้า main"]
```

---

## 2. ผังการตัดสินใจอัตโนมัติของ `superuser` (Source-Tier Gate + โหวต 3 Agent)

เป้าหมายของ `superuser` คือทำงานต่อจนจบได้โดยไม่หยุดถามกลางทาง ยกเว้น 2 กรณีที่เป็นการแจ้ง (ไม่ใช่คำถาม): (1) งานที่ต้องใช้มือเจ้าของเท่านั้น (คีย์ รหัสผ่าน บัตร ลงนามทางกฎหมาย ล็อกอิน) และ (2) งานที่ย้อนกลับไม่ได้ซึ่งวางไว้ใต้ `รออนุมัติ`

![ผังการตัดสินใจของ SuperUser](plugins/superuser/flow/4-decide.png)

```mermaid
flowchart TD
  IN["รับคำสั่งงาน / ข้อความจากผู้ใช้"] --> HOOK["Hook ตรวจภาษา · Router เลือก skill · อ่าน CONTEXT.md"]
  HOOK --> SIZE["เขียน 3 บรรทัด (เป้า · เสร็จเมื่อ · เสี่ยง) + จัดขนาดงาน"]
  SIZE --> FORK{"ต้องตัดสินใจกลางงาน?"}
  FORK -->|"ย้อนกลับได้และเล็ก"| DO["ทำเลยทางที่ย้อนง่ายสุด"]
  FORK -->|"กระทบงาน · สเปก · เงิน · กฎหมาย"| TIER["Source-Tier Gate (Tier 1 ทางการ/ตัวบท/ผลวัดจริงก่อน)"]
  TIER --> VOTE["โหวต 3 Agent (รวมบทบาท Devil's Advocate)"]
  VOTE --> PAY{"แตะเงิน · กฎหมาย · ย้อนไม่ได้?"}
  PAY -->|"ใช่"| PAYOFF["ทำตาราง Payoff (decision-scoring)"]
  PAY -->|"ไม่"| APPLY["เลือกเสียงข้างมาก (เสียงแตกเลือกทางเสียน้อยสุด)"]
  PAYOFF --> APPLY
  FORK -->|"ข้อมูลส่วนตัวที่ค้นไม่ได้"| MARK["ใส่ (รอยืนยัน · ผู้ใช้: ...) แล้วเดินต่อ"]
  FORK -->|"ย้อนไม่ได้ · คีย์ · ส่งออกนอก · จ่ายเงิน"| HOLD["เตรียมพร้อมกดไว้ใต้ รออนุมัติ"]
  DO --> LOG["จด D&lt;n&gt; ลงตัดสินใจเอง + ตรวจด้วย reviewer ตัวใหม่"]
  APPLY --> LOG
  MARK --> LOG
  HOLD --> END["รายงานสรุปครั้งเดียวตอนจบ (ผล · ที่ทำ · ต่อไป)"]
  LOG --> END
```

---

## 3. สายพัฒนาซอฟต์แวร์ (`software-development` — `autonomous-product`)

ใช้สร้างผลิตภัณฑ์ซอฟต์แวร์ตั้งแต่โจทย์จนได้ release candidate ที่ผ่านการทดสอบครบทุกชั้น โดยใช้สภาพแวดล้อมทดสอบฟรีในเครื่อง (Docker Compose · Ollama · local mock · Playwright) และ commit บน branch งานทีละขั้นที่ผ่าน

- Playbook: [`playbook-autonomous-product.md`](../plugins/software-development/playbooks/playbook-autonomous-product.md)
- Pre-prompt: [`autonomous-product-prompt.md`](../prompt/software-development/autonomous-product-prompt.md)
- ผังรูป PNG: [`docs/plugins/software-development/playbooks/autonomous-product.png`](plugins/software-development/playbooks/autonomous-product.png)

```mermaid
flowchart LR
  S1["1. แตกสเปก F-01 + ค้น Tier 1 + โหวต 3 Agent (D&lt;n&gt;)"] --> S2["2. Bootstrap โค้ด + สคีมา + UI + Docker/Ollama ฟรี"]
  S2 --> S3["3. TDD (spec-to-code-loop) + สคริปต์ verify ก่อนฟีเจอร์ 2"]
  S3 --> S4["4. Playwright E2E + ตรวจภาพจริง + performance-profiling"]
  S4 --> S5["5. security-gate (OWASP A01-A10) + รีวิว 3 มุมพร้อมกัน"]
  S5 --> S6["6. แก้ข้อพบสูง/กลาง (เทสต์แดงก่อนแก้) + fresh reviewer ตรวจซ้ำ"]
  S6 --> S7["7. Release Candidate + รออนุมัติ (Deploy Production · Merge Main)"]
```

---

## 4. สายออกแบบกราฟิก วิดีโอ และเสียง (`graphic-design` — Studio Craft)

ยกระดับงานโลโก้และวิดีโอ/เสียงให้ได้มาตรฐานสตูดิโอ โดยเลิกการเดาเส้น Bezier มือเปล่าและมิกซ์เสียงแบบสุ่ม มาใช้เรขาคณิตพาราเมตริก ลูปตรวจภาพ PNG จริง และมาตรฐานความดัง ITU-R BS.1770 / EBU R128

- Playbooks: [`playbook-design.md`](../plugins/graphic-design/playbooks/playbook-design.md) · [`playbook-video.md`](../plugins/graphic-design/playbooks/playbook-video.md)
- Pre-prompts: [`brand-prompt.md`](../prompt/graphic-design/brand-prompt.md) · [`video-prompt.md`](../prompt/graphic-design/video-prompt.md)
- ผังรูป PNG: [`design.png`](plugins/graphic-design/playbooks/design.png) · [`video.png`](plugins/graphic-design/playbooks/video.png)

```mermaid
flowchart TD
  B["บรีฟ 7 ช่อง + เปิด design-principles ของสื่อนั้น"] --> KIND{"ประเภทงาน"}
  KIND -->|"โลโก้ · ไอคอน · แบรนด์"| V1["ค้นอ้างอิงจริง + สร้าง 3 แนวต่างโครงสร้าง"]
  V1 --> V2["สร้างเวกเตอร์พาราเมตริก (Shapely / fontTools / Inkscape)"]
  V2 --> V3["เรนเดอร์ตรวจ PNG จริงที่ 16 · 32 · 64 · 256 px (พื้นสว่างและมืด)"]
  V3 --> CRIT["design-critic ตัวใหม่ตรวจหลักสื่อ + WCAG 2.2 + no-ai-look"]
  KIND -->|"วิดีโอสั้น · คลิป · เสียงบรรยาย"| A1["Hook 3 วิ + Shot List + ซับไทย (srt_check.py)"]
  A1 --> A2["ตัดต่อ J/L-cut + audio_mix_duck.py (highpass 80 Hz + sidechaincompress)"]
  A2 --> A3["Two-pass linear loudnorm (YouTube/Spotify -14 LUFS · Apple -16 LKFS · <= -1 dBTP)"]
  A3 --> CRIT
  CRIT -->|"ผ่าน"| VOTE["โหวต 3 Agent เลือกแนวหลัก (D&lt;n&gt;) + ส่งมอบชุดเต็ม (โพสต์/ส่งลูกค้าอยู่ใต้ รออนุมัติ)"]
```

---

## 5. สายการเงินและระบบเทรดอัตโนมัติ (`trading-finance` — `autonomous-trading`)

แยกชั้นสร้างสัญญาณออกจากชั้นคุมความเสี่ยงอย่างเด็ดขาดตามแนวทาง SEC Rule 15c3-5 และ FIA Best Practices เพื่อป้องกันออร์เดอร์ผิดพลาดและ overfitting ก่อนแตะเงินจริง โดยไม่รับประกันผลกำไรและคงคีย์บัญชีจริงไว้ใต้ `รออนุมัติ` เสมอ

- Playbook: [`playbook-autonomous-trading.md`](../plugins/trading-finance/playbooks/playbook-autonomous-trading.md)
- Pre-prompt: [`autonomous-trading-prompt.md`](../prompt/trading-finance/autonomous-trading-prompt.md)
- ผังรูป PNG: [`docs/plugins/trading-finance/playbooks/autonomous-trading.png`](plugins/trading-finance/playbooks/autonomous-trading.png)

```mermaid
flowchart LR
  T1["1. กฎสัญญาณ Closed-Bar + Stop-Loss + ต้นทุนจริง"] --> T2["2. OOS / Walk-Forward + Monte Carlo 1,000 รอบ (equity_stats.py)"]
  T2 -->|"ไม่ผ่าน OOS / overfit"| STOP["ตีตกและปรับสมมติฐานใหม่"]
  T2 -->|"ผ่านเกณฑ์"| T3["3. Broker Sandbox (Settrade / MT5 / Alpaca)"]
  T3 --> RISK["4. Independent Pre-Trade Risk Engine (Stop-Loss · Collar · Throttle · Daily Kill Switch)"]
  RISK --> T4["5. Dry-Run Negative Tests + Paper Trading >= 30 วันทำการ (trade-journal)"]
  T4 --> T5["6. fresh reviewer ตรวจครบ + รออนุมัติ (เจ้าของกรอกคีย์จริงและเปิดโหมด Live เอง)"]
```

---

## 6. สายค้าขายออนไลน์หลายช่องทาง (`e-commerce` — `autonomous-commerce`)

วางวงจรสร้างรายได้ที่เชื่อมข้อมูลสินค้า สต็อก และราคาผ่าน Partner API ทางการพร้อมด่านกันขายขาดทุน (`floor_net_margin_pct`) ตรวจคำโฆษณา สคบ./อย. และความยินยอม PDPA

- Playbook: [`playbook-autonomous-commerce.md`](../plugins/e-commerce/playbooks/playbook-autonomous-commerce.md)
- Pre-prompt: [`autonomous-commerce-prompt.md`](../prompt/e-commerce/autonomous-commerce-prompt.md)
- ผังรูป PNG: [`docs/plugins/e-commerce/playbooks/autonomous-commerce.png`](plugins/e-commerce/playbooks/autonomous-commerce.png)

```mermaid
flowchart LR
  E1["1. Unit Economics + ค่าธรรมเนียมล่าสุด + floor_net_margin_pct"] --> E2["2. MARKETING-CONTEXT.md + CRO Audit + ตรวจคำต้องห้าม สคบ./อย."]
  E2 --> E3["3. Stock Master กลาง + Official APIs (Shopee / Lazada / TikTok / LINE)"]
  E3 --> E4["4. ทดสอบ Sandbox: กันขายเกิน (Safety Stock) · บล็อกต่ำกว่า Margin Floor · Idempotent Webhook"]
  E4 --> E5["5. รายงาน P&L / ROAS รายวัน + ร่าง LINE CRM เฉพาะผู้ยินยอม PDPA"]
  E5 --> E6["6. fresh reviewer ตรวจ + รออนุมัติ (ยิงแอด · ลดต่ำกว่าเพดาน · ปรับหน้าร้าน/ส่งลูกค้าจริง)"]
```

---

## 7. สายชีวิตส่วนตัว ฟรีแลนซ์ และการต่อรอง (`personal-life` — `freelance-and-negotiation`)

ช่วยจัดการเรื่องเงินและสัญญาของฟรีแลนซ์ไทยและการเช่า/ซื้อที่อยู่อาศัยโดยอ้างอิงแหล่งทางการ (`rd.go.th`, `sso.go.th`, สคบ., Harvard Law School PON) พร้อมคำเตือนว่าเป็นข้อมูลทั่วไป ไม่ใช่คำปรึกษาทางกฎหมายหรือภาษี

- Playbook: [`playbook-freelance-and-negotiation.md`](../plugins/personal-life/playbooks/playbook-freelance-and-negotiation.md)
- Pre-prompt: [`freelance-negotiation-prompt.md`](../prompt/personal-life/freelance-negotiation-prompt.md)
- ผังรูป PNG: [`docs/plugins/personal-life/playbooks/freelance-and-negotiation.png`](plugins/personal-life/playbooks/freelance-and-negotiation.png)

```mermaid
flowchart LR
  P1["1. รวบรวมขอบเขตงาน รายได้ และบริบทต่อรอง"] --> P2["2. ภาษี ม.40 (40(2)/40(6)/40(8) · ภ.ง.ด.94/90) + ประกันสังคม ม.40 (rd.go.th · sso.go.th)"]
  P2 --> P3["3. ราคาขั้นต่ำ + ตรวจเกราะสัญญา 6 จุด (รอบแก้ · งวดจ่าย · โอน IP)"]
  P3 --> P4["4. การ์ดต่อรอง Harvard PON (BATNA · ZOPA · Concession Trades) + ร่างข้อความสุภาพ"]
  P4 --> P5["5. fresh reviewer ตรวจแหล่งและคำเตือน + รออนุมัติ (ส่งข้อความ · เซ็นสัญญา · ยื่นแบบจริง)"]
```

---

## 8. ดัชนีเชื่อมโยง Playbook · Pre-prompt · หลักคิด

| Plugin | หลักคิด (`principles/`) | Playbook หลักที่อัปเดต/เพิ่มใหม่ | Pre-prompt ที่คู่กัน |
|---|---|---|---|
| `superuser` | `work-principles` (`research-and-decisions.md`) | `research` · `document` · `review` · `unattended-run` · `team-project` | [`prompt/superuser/superuser-prompt.md`](../prompt/superuser/superuser-prompt.md) |
| `software-development` | `dev-principles` (`testing.md` · `architecture-api.md`) | `autonomous-product` · `new-project` · `performance` | [`prompt/software-development/autonomous-product-prompt.md`](../prompt/software-development/autonomous-product-prompt.md) |
| `graphic-design` | `design-principles` (`logo.md` · `video.md` · `audio.md`) | `design` · `video` · `brand-setup` | [`prompt/graphic-design/brand-prompt.md`](../prompt/graphic-design/brand-prompt.md) · [`video-prompt.md`](../prompt/graphic-design/video-prompt.md) |
| `trading-finance` | `money-principles` (`trading.md` ข้อ 6, 9) | `autonomous-trading` · `ea-check` · `pre-trade` | [`prompt/trading-finance/autonomous-trading-prompt.md`](../prompt/trading-finance/autonomous-trading-prompt.md) |
| `e-commerce` | `shop-principles` (`shop-money.md` · `marketing.md`) | `autonomous-commerce` · `marketing-campaign` | [`prompt/e-commerce/autonomous-commerce-prompt.md`](../prompt/e-commerce/autonomous-commerce-prompt.md) |
| `personal-life` | `life-principles` (`career.md` · `life-admin.md`) | `freelance-and-negotiation` · `moving-house` · `buy-home-or-car` | [`prompt/personal-life/freelance-negotiation-prompt.md`](../prompt/personal-life/freelance-negotiation-prompt.md) |
