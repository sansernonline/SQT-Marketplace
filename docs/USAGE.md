# คู่มือใช้งาน

เพิ่งติดตั้ง เริ่มที่ [QUICK-START.md](QUICK-START.md) ก่อน หน้านี้คือรายละเอียดต่อจากนั้น

## ภาพรวม: 3 วิธีเรียกใช้

| วิธี | ใช้เมื่อ | ตัวอย่าง |
|------|---------|---------|
| **พิมพ์ประโยคธรรมดา** | งานทั่วไป Claude เลือก skill ให้ | `เขียน user story เรื่องลืมรหัสผ่าน` |
| **สั่งหัวหน้าทีม** | งานหลายขั้น งานใหญ่ หรืองานเสี่ยง | `ใช้ superuser ทำระบบจองห้องประชุม` |
| **ระบุ skill หรือ agent เอง** | รู้แล้วว่าอยากใช้ตัวไหน | `/software-development:qa-docs หน้า login` · `ใช้ developer ช่วย refactor login.ts` |

---

## SuperUser — ประตูหน้าเดียวของงานหลายขั้น

![แผนผังและการทำงานของ superuser](plugins/software-development/map.png)

```
/software-development:superuser แก้บั๊กหน้ารายงาน วันที่ขึ้นเป็นค่าว่าง
ใช้ superuser ทำฟีเจอร์ export Excel ตาม FR-012
ใช้ superuser ทำไมโค้ดนี้ทำแบบนี้ สอนผมหน่อย
ใช้ superuser ทำ API นี้ให้เร็วขึ้นจน p95 ต่ำกว่า 200 ms
```

หัวหน้าทีมเลือก 1 playbook จากชุดของสาขา (ดูรายการและผังทั้งหมดที่ [`docs/FLOWS.md`](FLOWS.md) และ [`docs/plugins/software-development/`](plugins/software-development/README.md)) แล้วคัดขั้นตอนลง todo · ทำงาน 5 ขั้น: เข้าใจ → ออกแบบ → ลงมือ → พิสูจน์ → รายงาน · บันทึกผลลง `docs/BUILD-PLAN.md`

| เรื่อง | ทำงานอย่างไร |
|---|---|
| หัวหน้าทีม | ตัวที่คุยกับผู้ใช้ มีคนเดียวต่อโปรเจกต์ — แบ่งงาน สั่ง subagent ตรวจผลก่อนรับ และเขียนไฟล์กลางคนเดียว |
| จัดขนาดและงบ | ก่อนแตะงานเขียน 3 บรรทัด เป้า · เสร็จเมื่อ · เสี่ยง → ขนาด เล็ก (ทำเอง) · กลาง · ใหญ่ (brainstorm ก่อน) → งานที่แตกชิ้นวางกราฟทั้งงาน ให้ rank ทุกชิ้น แล้วใช้ลูกทีมเท่าความกว้างของกราฟ → งบ `เร็ว` · `สมดุล` (ค่าเริ่มต้น) · `คุณภาพ` ปรับระดับลูกทีม ผู้ตรวจ และรอบตรวจทั้งตาราง · จด "คาด: ลูกทีม N · รอบ N" ไว้ก่อน |
| ใบสั่งงาน 5 ข้อ | ทุกชิ้นที่ส่งลูกทีมต้องมี เป้า · ขอบเขต (ส่ง path ไม่ส่งเนื้อหา) · เสร็จเมื่อ · กติกาเดียวกัน · ส่งกลับแบบไหน (≤ 40 บรรทัด) — ไม่มีใบ ไม่ส่ง · ชิ้นที่ข้าม session เขียนเป็นไฟล์ `handoff/` |
| ประเมินลูกทีม | ทุกชิ้นที่กลับมาให้คะแนน `ผ่าน` · `แก้` · `ทำใหม่` เทียบกับ "เสร็จเมื่อ" · จำว่าใครถนัดอะไรใน `~/.claude/superuser/TEAM.md` · พลาดซ้ำ 2 ครั้ง → ลดขอบเขตหรือขยับระดับ · `reviewer` ตัวใหม่ตรวจจนผ่าน (กลาง ≤ 3 รอบ · ใหญ่ ≤ 5) |
| ระดับโมเดล | ไล่กฎ 3 ข้อในหัวข้อ 5 ของ `superuser` ข้อแรกที่ตรงชนะ: งานเสี่ยงหรือย้อนไม่ได้ = `opus` + `high` · งานกลไกที่มีแบบให้ทำตาม = `haiku` + `low` · ที่เหลือ = `sonnet` + `medium` · `fable` ไม่ใช่ค่าเริ่ม ใช้เมื่อ opus พลาดซ้ำ · ผู้ตรวจ `sonnet` รอบแรก `opus` เมื่องานใหญ่หรือรอบสุดท้าย · สลับโมเดลกลางทางได้ ทั้งค่ายเดียวกันและข้ามค่าย · ก่อนสลับต้องเขียนจุดส่งต่อใน `CONTEXT.md` |
| ไม่หยุดถาม | งานที่ย้อนกลับได้และ commit บน branch งาน → ทำเลย · งานทดสอบใช้ของฟรีในเครื่อง (Docker · Ollama · local mock · Playwright) ไม่ขอคีย์เสียเงินหรือคนมาทดสอบกลางทาง · งานที่ย้อนกลับไม่ได้ (deploy production · ลบข้อมูลจริง · push · merge เข้า main · ส่งข้อความถึงคนนอก · เงินจริง) → เตรียมไว้ในหัวข้อ "รออนุมัติ" แล้วทำส่วนอื่นต่อ |
| ค้นและโหวตเอง | จุดตัดสินใจที่กระทบงาน (สเปก · สถาปัตยกรรม · เงิน · กฎหมาย · แนวออกแบบ) → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/ตัวบท/ผลวัดจริงก่อน) แล้วโหวต 3 agent ที่มี Devil's Advocate (`voting.md`) พร้อมตาราง payoff เมื่อแตะเงินหรือกฎหมาย · เสียงแตกเลือกทางเสียน้อยสุดแล้วจด `D<n>` ใน **ตัดสินใจเอง** · ข้อเท็จจริงส่วนตัวที่ไม่รู้ใส่ `(รอยืนยัน)` ไม่เดา |
| ความจำกลาง | อยู่ใน `.claude/superuser/` ทั้งหมด: `CONTEXT.md` (หัวข้อ "รับงานต่อ") · `inbox/` (คิวข้อความถึงทีม) · `log/` (log ที่ hook เขียน · hook คือสคริปต์ที่รันอัตโนมัติ) · `IMPROVEMENTS.md` (สิ่งที่ทีมเจอ รอรวมเข้า skill) — วิธีส่งข้อความดู [รับงานต่อข้ามวันหรือข้ามเครื่องมือ](#รับงานต่อข้ามวันหรือข้ามเครื่องมือ) |
| คำตอบตอนจบ | 3 ระดับ: คำเดียว · 3 บรรทัด · รายงานปิดงานไม่เกินครึ่งหน้า · ผลต่อคนใช้ก่อน · ทุกข้ออ้างมีป้าย `ตรวจจริง` · `จากแหล่ง` · `อนุมาน` · `ยังไม่ได้ตรวจ` · บรรทัด "คาด → จริง" พร้อม token จาก `.claude/superuser/log/SUMMARY.md` · ข้อเสนอปรับปรุงไม่เกิน 3 ข้อ · ตารางสถานะ |

### คำสั่งสั้นของ SuperUser

| พิมพ์ | ได้อะไร |
|---|---|
| `/pending` | รายการงานค้าง พร้อมบอกว่าข้อไหนรอใคร อ่านอย่างเดียว ไม่แก้ไฟล์ |
| `/chat-queue` | คำขอที่ยังไม่เสร็จของทุกแชทในโปรเจกต์ พร้อมเลข ตอบทันทีโดยไม่เรียกโมเดล |
| `/cancel-chat 1-3,5` | ยกเลิกเฉพาะข้อที่เลือก ข้ออื่นทำต่อ · สั่งจากแชทอื่นได้ระหว่างที่แชทหลักทำงาน · งานที่รวม ส่ง หรือติดตั้งไปแล้วไม่ย้อนให้ |
| `/save-state` | บันทึกงานที่ค้างก่อนปิดเครื่อง: คำสั่งของคุณ จุดที่ค้าง ขั้นถัดไป และหยุดโปรแกรมที่แชทนี้เปิดไว้ แล้วบอกว่าปิดได้หรือยัง · เปิดแชทใหม่แล้วพิมพ์ `ทำต่อจาก handoff/<ไฟล์>` |
| `/go` | ทำงานค้างต่อจนจบในรอบเดียว ใส่เลขเพื่อเลือกข้อได้ เช่น `/go 1 3` |
| `/superuser:help` | ตารางคำสั่งที่พิมพ์ได้ ใส่คำต่อท้ายเพื่อค้นว่า skill ไหนช่วยได้ เช่น `/superuser:help ภาษี` |

`/go` ไม่แตะงานที่แชตอื่นทำค้างไว้ และไม่นับเป็นการอนุมัติงานที่เสียเงินหรือย้อนไม่ได้ · `/help` เฉย ๆ เป็นคำสั่งของ Claude Code

เรียกครั้งเดียว SuperUser ทำงานไปทั้งแชต · ไม่ต้องการแล้ว → พิมพ์ `ปิด superuser` · โปรเจกต์ใหม่ → สั่ง `ใช้ app-verifier-setup กับโปรเจกต์นี้` ก่อน · อยากให้ทำงานใน Docker → สั่ง `ใช้ docker-sandbox กับโปรเจกต์นี้` · รายละเอียด → [`plugins/software-development/skills/superuser/SKILL.md`](../plugins/software-development/skills/superuser/SKILL.md)

### สิ่งที่ SuperUser ทำให้เองโดยไม่ต้องสั่ง

| ทำให้เอง | เมื่อไร | ปิดด้วย |
|---|---|---|
| เคลียร์พื้นที่งานที่เสร็จแล้วใน `_to_delete/` งานที่ไม่มีบันทึกไหนอ้างถึงและเงียบครบ 14 วัน (7 วันถ้าดิสก์ใกล้เต็ม) และของที่ build ใหม่ได้ เช่น `node_modules` เมื่อโปรเจกต์เงียบ 14 วัน (3 วันถ้าดิสก์ใกล้เต็ม) · ไม่แตะงานที่ยังเปิดอยู่ โฟลเดอร์ที่ตรวจพบว่ามีโปรแกรมรันอยู่ `keep/` และ `backup/` | ตอนเปิดแชทและจบรอบ อย่างมากทุก 6 ชั่วโมง หรือทุก 1 ชั่วโมงเมื่อดิสก์เหลือไม่ถึง 20 GB | `auto_clean` |
| แก้ไฟล์ตรงที่อยู่ที่คุณพิมพ์ในข้อความโดยไม่ถามซ้ำ (บรรทัดที่บอกว่าห้ามหรืออย่าแตะ ไม่นับ และยกเลิกสิทธิ์ที่เคยให้) · คำสั่ง shell นอกโปรเจกต์ ไฟล์ความลับ และไฟล์ตั้งค่ายังถาม | ตั้งแต่พิมพ์จนจบแชท | `auto_allow` (การอนุมัติอัตโนมัติอื่น เช่น คำสั่งเทสต์ จะหยุดด้วย) |
| เตือน agent ให้จดเรื่องที่คุณพิมพ์ว่าอนุญาตไว้ใน `CONTEXT.md` แชทหน้าไม่ถามซ้ำ (ยกเว้นจ่ายเงิน รหัสผ่าน ลบข้อมูลจริง ส่งข้อความในชื่อคุณ) | ทุกครั้งที่พิมพ์ | `auto_allow` |
| ทำงานต่อเมื่อเน็ตกลับมา | รอบจบเพราะเน็ตหลุด รอได้นาน 12 ชั่วโมง | `network_resume` |
| ย้ายแถวเก่าใน `CONTEXT.md` ไปไฟล์เก็บ ไม่ลบทิ้ง | ตอนเปิดแชท | `context_trim` |
| บอกตัวสรุปแชทว่าต้องเก็บอะไร แล้วส่งข้อความล่าสุดของคุณแบบคำต่อคำ ไฟล์ที่เพิ่งแก้ และงานค้างกลับเข้าแชท | เมื่อแชทยาวจนถูกย่อ หรือสั่ง `/compact` | `recompact` |

ปิดเฉพาะโปรเจกต์: ใส่ `{"modules": {"auto_clean": false}}` ใน `.claude/superuser/config.json` เปลี่ยนชื่อเป็นตัวที่จะปิด

![pstack vs SuperUser](superuser-vs-pstack.png)


### SuperUser ใน plugin อื่น

ทุก plugin มี `superuser` ของตัวเอง — แนวคิดเดียวกัน (หัวหน้าทีมคนเดียว · เข้าใจงานและจัดขนาด · เลือกหรือประกอบ playbook · ไม่หยุดถาม · พิสูจน์ผล · `CONTEXT.md` · รอบเรียนรู้) ที่ต่างคือ playbook · เกณฑ์งาน 3 ข้อ และรายการ "รออนุมัติ" ปรับตามงาน

**ต้นฉบับอยู่ที่ plugin `superuser`** — ของกลาง (skill `handoff/agent-patterns` · `human-writing` · agent `brainstormer` · `reviewer` · `learning-reviewer` · hook · playbook `learn-from-session` · บล็อก `superuser:begin` ใน superuser) แก้ที่ `plugins/superuser` แล้วรัน `node scripts/sync/sync-superuser.mjs` · ทำ plugin สาขาใหม่ → [`plugins/superuser/ADAPT.md`](../plugins/superuser/ADAPT.md)

| plugin | playbook | ไม่ทำเองเด็ดขาด | รูป |
|---|---|---|---|
| `superuser` | research · document · team-project · pickup-and-pause | ส่งข้อความ · จ่ายเงิน · ลบข้อมูลจริง | [ดูรูป](plugins/superuser/README.md) |
| `graphic-design` | design · brand-setup · campaign · image-series · product-images · line-asset · icon-set · print-job · video · asset-cleanup | โพสต์ · ยิงแอด · ส่งลูกค้า · ใช้งานที่ลิขสิทธิ์ไม่ชัด | [ดูรูป](plugins/graphic-design/README.md) |
| `e-commerce` | new-product · pricing-check · stock-sync · customer-issue · marketing-campaign · autonomous-commerce · live-session · shop-score-recovery · account-hold · buy-decision · complaint · warranty-claim · business-launch · monthly-close · hire-and-payroll · year-end · business-doc · pdpa-setup · data-breach · line-oa | ส่งข้อความถึงลูกค้า · ปรับร้านจริง · คืนเงิน · ซื้อโฆษณา · ลดต่ำกว่าเพดานกำไร · ส่งร้องเรียน | [ดูรูป](plugins/e-commerce/README.md) |
| `personal-life` | weekly-reset · documents · death-in-family · subscriptions · digital-safety · decide-and-goals · travel-prep · bills · maintenance · vehicle · moving-house · buy-home-or-car · family-week · care-setup · checkup-cycle · doctor-visit · medication-routine · habit-tracking · job-application · interview · offer-negotiation · promotion-case · profile-refresh · freelance-and-negotiation · learning · thesis · teach-a-course | ส่งข้อความ · เซ็นสัญญา · เปลี่ยนรหัสผ่าน · จองหรือยกเลิกบริการ · ส่งใบสมัคร · วินิจฉัยหรือปรับยา (ฉุกเฉิน → หยุดงาน บอก 1669) · สมัครหรือจ่ายค่าสอบ | [ดูรูป](plugins/personal-life/README.md) |
| `trading-finance` | pre-trade · ea-check · autonomous-trading · trade-review · portfolio-check · money-plan · fund-bond-pick · market-watch · tax-season · scam-check | ส่งคำสั่งซื้อขายจริง · ใส่คีย์ API เงินจริง · เปิดโหมด live · โอนเงิน · ซื้อกองทุน | [ดูรูป](plugins/trading-finance/README.md) |

ทุกตัวมี `review` และ `unattended-run` เพิ่ม · งานข้ามสาขา → หัวหน้าทีมส่งต่อให้ `/<plugin>:superuser` ของ plugin นั้น

```
/e-commerce:superuser ลงเสื้อยืดรุ่นใหม่ 3 แพลตฟอร์ม
ใช้ superuser ทำเงินเดือนเดือนนี้      ← e-commerce
ใช้ superuser เตรียมสมัครงานตำแหน่งนี้   ← personal-life
```


---

## พิมพ์อะไรเมื่ออยากทำอะไร

พิมพ์ตามช่องกลางได้เลย ช่องขวาคือชื่อ skill สำหรับตอนที่อยากเลือกเอง · ชื่อเต็มขึ้นต้นด้วย `/software-development:` เช่น `/software-development:qa-docs`

| อยากทำ | พิมพ์แบบนี้ | skill ที่ใช้ |
|---|---|---|
| เริ่ม feature ใหม่ | ใช้ superuser ทำระบบจองห้องประชุม แจ้งเตือนทาง email และ LINE | `requirements-writing` |
| เขียน user story หรือ spec | เขียน user story เรื่องลืมรหัสผ่าน | `requirements-writing` |
| ออกแบบ API | `/api-design การจองห้อง` | `api-design` (ต้องพิมพ์เป็นคำสั่ง) |
| เลือกหรือทบทวนสถาปัตยกรรม | ทบทวน architecture ของ payment service | `architecture` |
| วางแผน sprint | วางแผน Sprint 12 เป้าคือเปิดให้ชำระเงิน | `product-planning` |
| สรุปบทเรียนจบ sprint | ทำ retrospective ของ Sprint 11 | `product-planning` |
| วาง roadmap | วาง roadmap ปี 2027 แยกรายไตรมาส | `product-planning` |
| review โค้ดหรือ PR | review `src/auth/login.ts` เน้นความปลอดภัย | `git-and-review` |
| เขียน commit message | เขียน commit message ของงานที่เพิ่งแก้ | `git-and-review` |
| เขียน test case | เขียน test case ของ checkout ที่มี promo code | `qa-docs` |
| เขียน bug report | เขียน bug report: กด save แล้วแอปปิดเอง | `qa-docs` |
| ตรวจความปลอดภัยก่อนปล่อย | ตรวจช่องโหว่ในโค้ดและ dependency ก่อน release | `security-gate` |
| วิเคราะห์ภัยของระบบ | ทำ threat model ของระบบชำระเงิน | `security-audit` |
| ระบบล่ม | checkout API ล่มตั้งแต่ 14:00 ช่วยไล่หาสาเหตุ | `incidents-and-monitoring` |
| เขียน postmortem | เขียน postmortem ของเหตุการณ์เมื่อวาน | `incidents-and-monitoring` |
| เขียน release notes | เขียน release notes รุ่น 2.5.0 ให้ผู้ใช้อ่าน | `project-docs` |
| รับคนใหม่เข้าทีม | ทำเอกสาร onboarding ให้ backend developer | `project-docs` |
| ตรวจ SEO | ตรวจ SEO ของหน้าแรก | `web-audit` |
| หาไอเดียกลยุทธ์เทรดและลองกับราคาจริง | หากลยุทธ์เทรดทองที่มีหลักฐาน จะเอาไปทำ EA | `/trading-finance:strategy-lab` |
| ให้บอทเทรดผ่านด่านก่อนส่งคำสั่ง | ออกแบบด่านตรวจคำสั่งก่อนส่งเข้าโบรกเกอร์ | `/trading-finance:autonomous-trading` |

---

## เรียก agent โดยตรง

agent คือบทบาทในทีม เช่น นักวิเคราะห์หรือคนทดสอบ ปกติ Claude เลือกให้เอง ถ้าอยากระบุตัวให้พิมพ์ชื่อในประโยค:

```
ใช้ developer ช่วย implement function ที่ validate email
ให้ qa-tester เขียน test plan ของระบบชำระเงิน
ขอ solution-architect ช่วยเลือกระหว่าง PostgreSQL กับ MongoDB
```

รายชื่อทั้งหมดอยู่ใน [REFERENCE.md](REFERENCE.md)

---

## ตัวอย่างงานจริง

### ทำ feature ตั้งแต่ต้นจนจบ

ทางสั้นคือสั่งครั้งเดียวว่า `ใช้ superuser ทำระบบสมาชิกแบบ tier` แล้วรอรายงานตอนจบ ถ้าอยากดูทีละขั้น ให้สั่งตามนี้:

```
1. เขียน BRD และ user story ของระบบสมาชิกแบบ tier (Bronze/Silver/Gold)
2. ใช้ ux-designer ออกแบบ user flow และ wireframe หน้า upgrade tier
3. /api-design การ upgrade membership
4. ใช้ developer ทำ endpoint POST /api/membership/upgrade
5. เขียน test case ของการ upgrade membership
6. review src/membership/upgrade.controller.ts
```

### ระบบมีปัญหาตอนใช้งานจริง

```
1. ผู้ใช้ login ไม่ได้ตั้งแต่ 14:00 ช่วยไล่หาสาเหตุ
2. ใช้ developer แก้ที่ต้นเหตุ แล้ว review ส่วนที่แก้
3. เขียน postmortem ของเหตุการณ์นี้
```

### รับ requirement จากผู้เกี่ยวข้อง

```
1. ใช้ business-analyst สรุป requirement จากบันทึกประชุมนี้เป็น BRD
2. ใช้ system-analyst เขียน FSD ต่อจาก BRD
```

---

## คำสั่งของแต่ละอุตสาหกรรม

รวมอยู่ใน `software-development` แล้ว ไม่ต้องติดตั้งเพิ่ม · คำแรกหลังชื่อ skill คือโหมดงาน คำใน `<…>` ให้ใส่ของจริง

| สาย | คำสั่ง | ได้อะไร |
|---|---|---|
| FinTech | `/software-development:domain-systems pci-audit <ขอบเขต>` | ความพร้อมตาม PCI-DSS |
| FinTech | `/software-development:domain-systems transaction-flow-design <งาน>` | เส้นทางเงินของระบบ |
| AI | `/software-development:ai-engineering rag-design <งาน>` | แบบระบบ RAG |
| AI | `/software-development:ai-engineering llm-eval <แอป>` | ชุดทดสอบคุณภาพคำตอบ |
| Healthcare | `/software-development:domain-systems hipaa-audit <ขอบเขต>` | ความพร้อมตาม HIPAA |
| Healthcare | `/software-development:domain-systems fhir-design <feature>` | แบบ API ตาม FHIR |
| E-commerce | `/software-development:domain-systems checkout-audit` | จุดที่ผู้ซื้อหลุดจาก checkout |
| E-commerce | `/software-development:domain-systems recommendation-design` | แบบระบบแนะนำสินค้า |
| เกม | `/software-development:game-development game-design <แนวเกม>` | core loop และการไต่ระดับ |
| เกม | `/software-development:game-development multiplayer-architecture` | netcode และ matchmaking |
| IoT | `/software-development:domain-systems iot-architecture <งาน>` | แบบ device, edge และ cloud |
| IoT | `/software-development:domain-systems device-fleet-design <กลุ่มอุปกรณ์>` | การลงทะเบียนและอัปเดตอุปกรณ์ |
| Cybersecurity | `/software-development:security-operations threat-hunt <สมมติฐาน>` | แผนค้นหาภัยเชิงรุก |
| Cybersecurity | `/software-development:security-operations soc-design <องค์กร>` | แบบศูนย์เฝ้าระวัง (SOC) |
| SaaS | `/software-development:domain-systems saas-architecture-review <ส่วน>` | ผลทบทวน multi-tenancy |
| SaaS | `/software-development:domain-systems integration-design <ระบบ>` | แบบ SSO, SCIM และ webhook |
| DevTools | `/software-development:developer-experience sdk-design <api>` | แบบ SDK หลายภาษา |
| DevTools | `/software-development:developer-experience dx-audit <สินค้า>` | ผลตรวจประสบการณ์ของนักพัฒนา |
| Mobile | `/software-development:mobile-engineering mobile-architecture <แอป>` | framework และโครงของแอป |
| Mobile | `/software-development:mobile-engineering aso-audit <แอป>` | ผลตรวจหน้าแอปใน store |
| Web3 | `/software-development:domain-systems smart-contract-audit <repo>` | ผลตรวจความปลอดภัยของ contract |
| Web3 | `/software-development:domain-systems tokenomics-design <protocol>` | แบบเศรษฐกิจของ token |
| LegalTech | `/software-development:domain-systems contract-analysis-design <งาน>` | แบบระบบดึงข้อสัญญา |
| LegalTech | `/software-development:domain-systems esignature-audit <ระบบ>` | ผลตรวจตาม eIDAS และ ESIGN |
| InsurTech | `/software-development:domain-systems claims-flow-design <ประเภทประกัน>` | ขั้นตอนเคลมจนจ่ายเงิน |
| InsurTech | `/software-development:domain-systems underwriting-model-design <ประเภทประกัน>` | แบบคะแนนความเสี่ยงและราคา |

---

## วิธีใช้ให้คุ้ม

- **บอกบริบทให้ชัด** เช่น เป็นเว็บหรือแอป ใช้ภาษาอะไร และอยากเน้นเรื่องไหน `review src/auth/login.ts เน้นความปลอดภัย` ได้ผลตรงกว่า `review โค้ด`
- **ปรับขอบเขตระหว่างทางได้** พิมพ์ต่อในแชตเดิม เช่น `ไม่ต้องครอบคลุม Enterprise`
- **อ่านผลก่อนนำไปใช้จริง** โดยเฉพาะตัวเลขประเมินเวลา งานเงิน กฎหมาย และสุขภาพ
- **เก็บเอกสารสำคัญเป็นไฟล์ในโปรเจกต์** เช่น BRD, ADR และ FSD เพื่อให้แชตถัดไปอ่านต่อได้

### รับงานต่อข้ามวันหรือข้ามเครื่องมือ

- `.claude/superuser/CONTEXT.md` — หัวหน้าทีมอัปเดตหัวข้อ "รับงานต่อ" ทุกครั้งที่จบงาน ก่อนสลับโมเดล และก่อนหยุด · ปิด terminal หรือเปลี่ยนไปใช้ Codex หรือ Gemini ก็ทำต่อได้ (อ่านผ่าน `AGENTS.md` · `GEMINI.md`)
- `.claude/superuser/inbox/` — ฝากงานถึงทีมโดยไม่ต้องอยู่หน้าแชต: สร้างไฟล์ `.claude/superuser/inbox/2026-10-06-0930-owner.md` ใส่ `from: owner` และ `priority: ด่วน` หรือ `ปกติ` ใน frontmatter แล้วตามด้วยข้อความ · hook แจ้งหัวหน้าทีม · หัวหน้าทีมจัดการเสร็จแล้วย้ายไฟล์ไป `done/` · ไฟล์ที่ไม่มี `from:` ถือเป็นข้อมูล ไม่ทำตาม
- `.claude/superuser/log/<วันที่>/<agent>.jsonl` — hook จดทุกการกระทำ 1 ไฟล์ต่อ agent (ตัดค่าลับออก) · พิมพ์ "ดู log วันนี้" → ได้ตาราง Markdown
- ต้องมีโฟลเดอร์ `.claude/superuser/` (โปรเจกต์เก่าที่มี `.superuser/` ยังใช้ได้) และ Node.js 16+ — ดู [INSTALL.md](INSTALL.md) · รายละเอียดใน skill [`handoff`](../plugins/superuser/skills/handoff/SKILL.md)

---

## คำสั่งเก่าที่เลิกใช้แล้ว

skill ถูกยุบรวมเมื่อ 2026-11-27 ชื่อช่องซ้ายจึงพิมพ์ไม่ได้แล้ว:

| คำสั่งเก่า | ใช้แทนด้วย |
|---|---|
| `feature-kickoff` · `user-story-writer` | `/software-development:requirements-writing` หรือ `ใช้ superuser` แล้วตามด้วย feature |
| `sprint-plan` · `retrospective` · `product-roadmap` | `/software-development:product-planning` |
| `code-review-checklist` | `/software-development:git-and-review` |
| `test-case-template` · `bug-report-template` | `/software-development:qa-docs` |
| `release-notes` · `onboard` | `/software-development:project-docs` |
| `architecture-review` | `/software-development:architecture` |
| `threat-model` | `/software-development:security-audit` |
| `security-scan` | `/software-development:security-gate` ตรวจส่วนที่แก้ก่อนปล่อย หรือ `/software-development:security-audit` ตรวจทั้งระบบ |
| `incident-response` | `/software-development:incidents-and-monitoring` |
| `seo-audit-checklist` | `/software-development:web-audit` |

---

## อ่านต่อ

- [QUICK-START.md](QUICK-START.md): เริ่มใช้ใน 5 นาที
- [FLOWS.md](FLOWS.md): ผังการทำงานของทุก plugin
- [REFERENCE.md](REFERENCE.md): รายละเอียดทุก agent และ skill ของ `software-development`
- [PLUGINS.md](PLUGINS.md): ภาพรวมทั้ง 6 plugin
- [INSTALL.md](INSTALL.md): วิธีติดตั้งและอัปเดต
