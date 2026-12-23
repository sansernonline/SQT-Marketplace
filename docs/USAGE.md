# คู่มือใช้งาน Software Development Plugin

## ภาพรวม: 3 วิธีเรียกใช้

| วิธี | ใช้เมื่อ | ตัวอย่าง |
|------|---------|---------|
| **Slash Command** | Workflow ครบชุด | `/feature-kickoff ระบบจอง` |
| **เรียก Agent ตรง** | งานเฉพาะของ role นั้น | `ใช้ developer ช่วย refactor login.ts` |
| **ปล่อยให้ Claude เลือกเอง** | งานทั่วไป | `เขียน user story เรื่อง...` |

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
| ความจำกลาง | อยู่ใน `.claude/superuser/` ทั้งหมด: `CONTEXT.md` (หัวข้อ "รับงานต่อ") · `inbox/` (คิวข้อความถึงทีม) · `log/` (log ที่ hook เขียน · hook คือสคริปต์ที่รันอัตโนมัติ) · `IMPROVEMENTS.md` (สิ่งที่ทีมเจอ รอรวมเข้า skill) — วิธีส่งข้อความดู [Tips ข้อ 3](#3-ใช้-contextmd--inbox--log-รับงานต่อ) |
| คำตอบตอนจบ | 3 ระดับ: คำเดียว · 3 บรรทัด · รายงานปิดงานไม่เกินครึ่งหน้า · ผลต่อคนใช้ก่อน · ทุกข้ออ้างมีป้าย `ตรวจจริง` · `จากแหล่ง` · `อนุมาน` · `ยังไม่ได้ตรวจ` · บรรทัด "คาด → จริง" พร้อม token จาก `.claude/superuser/log/SUMMARY.md` · ข้อเสนอปรับปรุงไม่เกิน 3 ข้อ · ตารางสถานะ |

### คำสั่งสั้นของ SuperUser

| พิมพ์ | ได้อะไร |
|---|---|
| `/pending` | รายการงานค้าง พร้อมบอกว่าข้อไหนรอใคร อ่านอย่างเดียว ไม่แก้ไฟล์ |
| `/go` | ทำงานค้างต่อจนจบในรอบเดียว ใส่เลขเพื่อเลือกข้อได้ เช่น `/go 1 3` |
| `/superuser:help` | ตารางคำสั่งที่พิมพ์ได้ ใส่คำต่อท้ายเพื่อค้นว่า skill ไหนช่วยได้ เช่น `/superuser:help ภาษี` |

`/go` ไม่แตะงานที่แชตอื่นทำค้างไว้ และไม่นับเป็นการอนุมัติงานที่เสียเงินหรือย้อนไม่ได้ · `/help` เฉย ๆ เป็นคำสั่งของ Claude Code

เรียกครั้งเดียว SuperUser ทำงานไปทั้งแชต · ไม่ต้องการแล้ว → พิมพ์ `ปิด superuser` · โปรเจกต์ใหม่ → สั่ง `ใช้ app-verifier-setup กับโปรเจกต์นี้` ก่อน · อยากให้ทำงานใน Docker → สั่ง `ใช้ docker-sandbox กับโปรเจกต์นี้` · รายละเอียด → [`plugins/software-development/skills/superuser/SKILL.md`](../plugins/software-development/skills/superuser/SKILL.md)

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

## เริ่มต้นใช้งาน

### Hello World: ลอง skill แรก

```
ช่วยเขียน user story สำหรับ feature "ลืมรหัสผ่าน" หน่อย
```

Claude จะ:
1. เรียก `business-analyst` agent (จาก description ที่ตรงกับงาน)
2. BA ใช้ skill `requirements-writing`
3. ได้ user story ตาม format มาตรฐาน

---

## Workflow 1: เริ่ม Feature ใหม่ (Full SDLC)

### Use case
มี feature ใหม่อยากเริ่มทำ ต้องการ requirement → design → spec → plan

### คำสั่ง
```
/feature-kickoff ระบบจองห้องประชุมพร้อมการแจ้งเตือนทาง email และ Line
```

### สิ่งที่เกิดขึ้น

```
Step 1: Business Analyst
├─ ถามคำถามคุณ (ใครใช้, ทำไปทำไม, success metric)
├─ สร้าง BRD
└─ เขียน user stories + acceptance criteria

[หยุดถามว่าไปต่อไหม — ผ่าน superuser ไม่หยุด ใส่ไว้ใน "รออนุมัติ" แทน]

Step 2: Solution Architect
├─ เสนอ architecture 2-3 ตัวเลือก
├─ เปรียบเทียบ trade-offs
├─ บันทึก ADR (ใช้ adr-writer skill)
└─ แนะนำ tech stack

[หยุดถาม — ผ่าน superuser ไม่หยุด]

Step 3: System Analyst
├─ เขียน FSD พร้อม use cases
├─ ออกแบบ API endpoints
└─ ออกแบบ data model

[หยุดถาม — ผ่าน superuser ไม่หยุด]

Step 4: Project Manager
├─ ประเมิน effort
├─ จัด milestone
└─ ระบุ risk และ dependencies
```

---

## Workflow 2: Sprint Planning

### Use case
ทุกๆ ต้น sprint ต้องวางแผนว่าจะทำอะไรบ้าง

### คำสั่ง
```
/sprint-plan Sprint 12 - Q2 Goals
```

### สิ่งที่ได้
- Sprint goal ที่ชัดเจน 1 ประโยค
- รายการ stories ที่จะทำ (พร้อม story points)
- ตาราง daily standup
- รายการ risk
- กำหนดวัน demo/review

---

## Workflow 3: Code Review

### Use case
มี PR เข้ามาต้อง review

### คำสั่ง
```
/code-review-checklist src/auth/login.ts
```

หรือ
```
/code-review-checklist PR #234 - Add password reset feature
```

### สิ่งที่ได้
- Review ครอบคลุม 7 หมวด: correctness, design, tests, security, performance, readability, maintainability
- จัดลำดับความรุนแรง: `blocking:`, `important:`, `nit:`, `q:`, `praise:`
- สรุปท้าย: ✅ Approve / 🔄 Request changes / 💬 Comment

---

## Workflow 4: ออกแบบ Test Cases

### Use case
มี user story ใหม่ ต้องการ test cases ครบทุกแง่

### คำสั่ง
```
/test-case-template feature การ checkout พร้อม promo code
```

### สิ่งที่ได้
- Test cases ครอบคลุม:
  - Happy path
  - Boundary
  - Negative
  - Equivalence classes
  - State transitions
  - Integration
  - Security
  - Performance
  - Accessibility
- ระบุ priority (P1-P4) แต่ละ case
- Mark automation candidates
- Coverage summary table

---

## Workflow 5: รายงาน Bug

### Use case
พบ bug ระหว่างทดสอบ หรือมี user complaint

### คำสั่ง
```
/bug-report-template เวลาคลิกปุ่ม save แล้ว app crash
```

### สิ่งที่เกิดขึ้น
1. QA Tester ถาม:
   - Steps to reproduce ละเอียด
   - Environment (browser, OS)
   - Frequency
   - Evidence
2. ประเมิน severity (S1-S4) และ priority (P1-P4)
3. สร้าง bug report ตาม template

---

## Workflow 6: Sprint Retrospective

### Use case
จบ sprint ต้องการทำ retro

### คำสั่ง
```
/retrospective Sprint 11
```

### สิ่งที่เกิดขึ้น
1. ถามว่า sprint goal บรรลุไหม
2. รวบรวม:
   - 🟢 Went well
   - 🔴 Didn't go well
   - 💡 Ideas to try
3. สรุปเป็น action items (3-5 ข้อ พร้อม owner + due date)
4. เช็ค carry-over จาก retro ก่อน

---

## การเรียก Agent โดยตรง

ถ้าต้องการงานเฉพาะ ไม่ต้องผ่าน workflow:

```
ใช้ developer agent ช่วย implement function ที่ validate email หน่อย
```

```
ให้ qa-tester ช่วยเขียน test plan สำหรับ feature payment integration
```

```
ขอ solution-architect ช่วยตัดสินใจระหว่าง PostgreSQL กับ MongoDB
```

---

## การเรียก Skill โดยตรง

```
/user-story-writer
```

หรือพิมพ์งานที่ตรงกับ description ของ skill:

```
เขียน commit message สำหรับการเพิ่ม rate limiting ใน API
```
(Claude จะเรียก `git-and-review` skill)

```
ช่วย review postmortem ของ incident เมื่อวานหน่อย
```
(Claude จะเรียก `incidents-and-monitoring` skill)

---

## ตัวอย่างใช้งานจริง

### Scenario A: ทำ feature ใหม่ตั้งแต่ต้นจนจบ

```
1. /feature-kickoff ระบบสมาชิกแบบ tier (Bronze/Silver/Gold)

2. (รอ BA → Architect → SA → PM ทำงาน)

3. ใช้ ux-designer ช่วยออกแบบ user flow และ wireframe หน้า upgrade tier

4. /sprint-plan วาง sprint 1

5. ใช้ developer implement endpoint POST /api/membership/upgrade

6. /code-review-checklist src/membership/upgrade.controller.ts

7. /test-case-template การ upgrade membership

8. ใช้ devops-engineer ตั้ง feature flag สำหรับ tier rollout
```

### Scenario B: เกิด incident ใน production

```
1. /bug-report-template users รายงานว่า login ไม่ได้

2. (qa-tester เก็บข้อมูล + จัด priority)

3. ใช้ developer ช่วย debug และ fix

4. /code-review-checklist ของ fix

5. ใช้ devops-engineer deploy hotfix

6. หลังเหตุการณ์: เรียก skill postmortem-template เขียน postmortem
```

### Scenario C: รับ requirement จาก stakeholder

```
1. ใช้ business-analyst สัมภาษณ์ requirement (BA จะถามคำถามให้)

2. BA produces BRD + user stories

3. /feature-kickoff (ข้าม BA step เพราะทำแล้ว, เริ่มจาก architect)

4. ดำเนินต่อตาม Scenario A
```

---

## Tips & Tricks

### 1. ผสม agent + skill
```
ให้ developer agent ใช้ commit-message-format skill เขียน commit สำหรับการแก้ bug login timeout
```

### 2. เรียกหลาย agent ต่อเนื่อง
```
1. ให้ business-analyst เขียน user story เรื่อง search filter
2. แล้วให้ system-analyst เขียน FSD ต่อจากนั้น
3. สุดท้าย developer ลอง implement
```

### 3. ให้หัวหน้าทีม (superuser) คุม agents
```
ใช้ superuser ทำระบบ notification
```

หัวหน้าทีมเลือก playbook แบ่งงานให้ agents และตรวจผลเอง — ดู [superuser](#superuser--ประตูหน้าเดียวของงานหลายขั้น)

### 4. ทำงานทีละ phase
ไม่ต้องรีบใช้ slash command ให้จบในครั้งเดียว · ทำทีละ phase ได้ผลละเอียดกว่า

---

## ข้อแนะนำ

✅ **ทำ**
- ระบุ context ให้ชัด (เช่น "สำหรับ web app", "ใช้ React")
- ตรวจสอบผลลัพธ์แต่ละ step ก่อนไปขั้นต่อ
- ถ้า agent ตอบไม่ตรง ลองให้ context เพิ่ม
- Save ผลลัพธ์สำคัญ (BRD, ADR, FSD) เป็นไฟล์ใน project

❌ **อย่าทำ**
- คาดหวังว่า AI agent จะตัดสินใจ business แทนคุณ
- รัน /feature-kickoff โดยไม่อ่านระหว่างทาง
- เชื่อ estimation จาก developer agent โดยไม่ verify
- ใช้ output ไป production โดยไม่มี human review

---

## ⚡ Commands Cheatsheet — คำสั่งที่ใช้บ่อย

สรุปคำสั่งที่ใช้บ่อยที่สุด แยกตามจังหวะงาน

> 💡 **อ่านแบบเร็ว:** ดู Top 10 ก่อน แล้วค่อยดูคำสั่งตามอุตสาหกรรม

---

### 🏆 Top 10 Daily-Use Commands

ใช้แทบทุกวันถ้าทำงานพัฒนาซอฟต์แวร์

| Command | สำหรับ | ความถี่ |
|---------|--------|--------|
| 1. `/feature-kickoff <feature>` | เริ่ม feature ใหม่ — BA + Architect + SA + PM | 🟢 ทุก feature |
| 2. `/code-review-checklist <file>` | Review โค้ดอย่างเป็นระบบ | 🟢 ทุก PR |
| 3. `/test-case-template <feature>` | ออกแบบ test cases | 🟢 ทุก feature |
| 4. `/bug-report-template <issue>` | สร้าง bug report ครบ field | 🟢 เมื่อเจอบั๊ก |
| 5. `/api-design <feature>` | ออกแบบ API spec | 🟡 ทุก endpoint |
| 6. `/sprint-plan <sprint>` | Sprint planning | 🟡 ทุก sprint |
| 7. `/retrospective <sprint>` | Sprint retro | 🟡 ทุก sprint |
| 8. `/security-scan <scope>` | Security audit | 🟡 ก่อน release |
| 9. `/architecture-review <system>` | Architecture review | 🟢 ทุก quarter |
| 10. `/release-notes <version>` | Release notes สำหรับ user | 🟢 ทุก release |

---

### 🌅 ตามจังหวะ — เมื่อไหร่ใช้คำสั่งไหน

#### 📅 Daily

```
เช้า:        เปิด .claude/superuser/CONTEXT.md หัวข้อ "รับงานต่อ" + ดู .claude/superuser/inbox/
             /sprint-plan ถ้าวันแรกของ sprint

ระหว่างวัน:  /code-review-checklist เมื่อเปิด PR
             /bug-report-template เมื่อเจอบั๊ก
             /api-design ก่อนเขียน endpoint

ก่อนเลิก:    หัวหน้าทีมอัปเดต "รับงานต่อ" ใน CONTEXT.md
             ดูหัวข้อ "รออนุมัติ" ในรายงาน · log ของวันอยู่ใน .claude/superuser/log/
```

#### 📊 Weekly

```
ต้นสัปดาห์:  /sprint-plan (ถ้าเริ่ม sprint)
             ทบทวน /product-roadmap

กลางสัปดาห์: /architecture-review (ถ้ามี design decision)
             /threat-model (ถ้ามี feature ที่กระทบ security)

ปลายสัปดาห์: /retrospective (ถ้าจบ sprint)
             /test-case-template (ก่อนเข้า QA)
```

#### 🚀 Per Release

```
ก่อน release:
  /security-scan code         # ตรวจช่องโหว่
  /security-scan deps         # ตรวจ dependencies
  /test-case-template <release>      # test coverage
  /architecture-review        # ถ้ามี breaking change

ตอน release:
  /release-notes <version>    # สำหรับ user
  ผู้ใช้ commit-message-format # conventional commits

หลัง release:
  /retrospective <release>
  ถ้ามี incident: /incident-response
```

#### 📈 Per Quarter

```
/product-roadmap Q1-Q4 <year>   # roadmap ใหม่
/architecture-review            # tech debt audit
/seo-audit-checklist                      # SEO ทบทวน
```

---

### 🎯 ตาม Scenario — แค่มีปัญหา ใช้คำสั่งไหน

#### 🆕 "อยากเริ่ม feature ใหม่"
```
/feature-kickoff ระบบจองห้องประชุม
```
→ BA → Architect → SA → PM workflow ครบชุด

#### 🐛 "เจอบั๊ก"
```
/bug-report-template เมื่อ click save app crashes
```
→ Severity/priority + steps to reproduce + evidence

#### 🔍 "ต้อง review PR"
```
/code-review-checklist src/auth/login.ts
```
→ Security + design + tests + readability checklist

#### 🚨 "เกิด incident"
```
/incident-response checkout API down since 14:00 UTC
```
→ Containment → diagnosis → mitigation → postmortem

#### 🔒 "อยาก check security ก่อน launch"
```
/threat-model <feature>          # STRIDE analysis
/security-scan <code/deps/infra> # vulnerability audit
```

#### 📊 "ต้องวางแผน roadmap"
```
/product-roadmap Q1-Q4 2026
```
→ RICE prioritization + Gantt + KPIs

#### 👋 "Onboard developer ใหม่"
```
/onboard backend developer
```
→ 30/60/90 day plan + setup checklist

#### 📝 "อยากเขียน release notes"
```
/release-notes v2.5.0
```
→ User-facing changes (ไม่ใช่ dev-speak)

#### 🎯 "Sprint planning"
```
/sprint-plan Sprint 12 - Q1 launch
```
→ Capacity + stories + risks

#### 🔁 "Sprint จบ ทำ retro"
```
/retrospective Sprint 11
```
→ Glad/Sad/Mad + action items

---

### 🏭 Industry-Specific Commands

รวมอยู่ใน `software-development` แล้ว ไม่ต้องติดตั้งเพิ่ม — เลือกโหมดด้วยคำแรก

#### 🏦 FinTech
```
/software-development:domain-systems pci-audit <scope>                   # PCI-DSS readiness
/software-development:domain-systems transaction-flow-design <use case>  # ออกแบบ money flow
```

#### 🤖 AI/ML
```
/software-development:ai-engineering rag-design <use case>               # ออกแบบ RAG system
/software-development:ai-engineering llm-eval <application>              # สร้าง eval suite
```

#### 🏥 Healthcare
```
/software-development:domain-systems hipaa-audit <scope>                 # HIPAA readiness
/software-development:domain-systems fhir-design <feature>               # FHIR API design
```

#### 🛒 E-commerce
```
/software-development:domain-systems checkout-audit                      # วิเคราะห์ checkout
/software-development:domain-systems recommendation-design               # ออกแบบ recsys
```

#### 🎮 Gaming
```
/software-development:game-development game-design <game type>             # core loop + progression
/software-development:game-development multiplayer-architecture            # netcode + matchmaking
```

#### 🌐 IoT
```
/software-development:domain-systems iot-architecture <use case>         # device/edge/cloud
/software-development:domain-systems device-fleet-design <fleet>         # provisioning + OTA
```

#### 🔒 Cybersecurity
```
/software-development:security-operations threat-hunt <hypothesis>            # proactive threat hunting
/software-development:security-operations soc-design <org>                    # SOC architecture
```

#### 🏢 SaaS B2B
```
/software-development:domain-systems saas-architecture-review <area>     # multi-tenancy review
/software-development:domain-systems integration-design <integration>    # SSO/SCIM/webhook
```

#### 🔧 DevTools
```
/software-development:developer-experience sdk-design <api>                    # multi-language SDK
/software-development:developer-experience dx-audit <product>                  # developer experience
```

#### 📱 Mobile
```
/software-development:mobile-engineering mobile-architecture <app>           # framework + architecture
/software-development:mobile-engineering aso-audit <app>                     # App Store optimization
```

#### 🌐 Web3
```
/software-development:domain-systems smart-contract-audit <repo>         # security audit
/software-development:domain-systems tokenomics-design <protocol>        # token economics
```

#### ⚖️ LegalTech
```
/software-development:domain-systems contract-analysis-design <use>      # clause extraction system
/software-development:domain-systems esignature-audit <system>           # eIDAS/ESIGN compliance
```

#### 🛡️ InsurTech
```
/software-development:domain-systems claims-flow-design <LOB>            # FNOL + triage + settlement
/software-development:domain-systems underwriting-model-design <LOB>     # risk scoring + pricing
```

---

### 💎 Top 5 Hidden Gems

คำสั่งที่คนไม่ค่อยใช้ แต่ช่วยได้มาก

#### 1. `/onboard`
```
/onboard backend developer
```
ช่วยมากตอนรับคนใหม่ — ได้แผน 30/60/90 วันครบ ไม่ต้องเริ่มจากศูนย์

#### 2. `/threat-model`
```
/threat-model feature payment
```
ใช้ก่อนสร้าง feature ที่มีความเสี่ยง — วิเคราะห์ภัยครบตามแบบ STRIDE

#### 3. `/architecture-review`
```
/architecture-review payment service
```
ทบทวนทุก quarter — เห็น tech debt และคอขวดก่อนเจอปัญหาจริง

#### 4. `/release-notes`
```
/release-notes v2.5.0
```
แปลงศัพท์นักพัฒนาเป็นภาษาที่ผู้ใช้อ่านเข้าใจ

#### 5. `/retrospective`
```
/retrospective Sprint 11
```
ทำให้ retro มีโครงสร้าง มี action items และตามเรื่องค้างจาก retro ก่อน

---

### 🚀 Workflow Bundles

ใช้หลายคำสั่งรวมกันเป็น workflow

#### 🌟 Bundle: เริ่ม feature ใหม่ครบชุด

```
1. /feature-kickoff <feature>
   ↓ (BA + Architect + SA + PM ทำงาน)

2. /api-design <feature>
   ↓ (SA ออกแบบ API spec)

3. /threat-model <feature>
   ↓ (Security ตรวจสอบ)

4. /test-case-template <feature>
   ↓ (QA ออกแบบ test)

5. (Dev implement)

6. /code-review-checklist <files>
   ↓ (review ก่อน merge)

7. /release-notes <version>
   ↓ (เขียน release notes)
```

#### 🌟 Bundle: Sprint cycle

```
ต้น sprint:    /sprint-plan
ระหว่าง:        /code-review-checklist (per PR)
                /bug-report-template (when found)
ปลาย sprint:   /retrospective
                /release-notes (ถ้า release)
```

#### 🌟 Bundle: Pre-launch security

```
1. /security-scan code     # SAST
2. /security-scan deps     # SCA
3. /security-scan infra    # config audit
4. /threat-model launch
5. /architecture-review    # final check
```

#### 🌟 Bundle: Production incident

```
1. /incident-response <issue>
   ↓ (containment + diagnosis)

2. (mitigation)

3. (use postmortem-template skill)
   ↓ (blameless analysis)

4. Action items → /sprint-plan (next sprint)
```

---

### 🎓 Tips สำหรับใช้ให้คุ้ม

#### 1. ใช้ `<args>` ให้ละเอียด
```
❌ /code-review-checklist
✅ /code-review-checklist src/auth/login.ts (focus on security)
```
ใส่ args ละเอียด → ได้ผลตรงประเด็นกว่า

#### 2. รัน command ก่อน ดูผล แล้วค่อย iterate
```
/feature-kickoff ระบบสมาชิก
↓
(BA ทำ BRD เสร็จ)
↓
"ไม่ต้องครอบคลุม Enterprise features"
↓
(BA ปรับ scope)
```

#### 3. ใช้ CONTEXT.md · inbox · log รับงานต่อ
- `.claude/superuser/CONTEXT.md` — หัวหน้าทีมอัปเดตหัวข้อ "รับงานต่อ" ทุกครั้งที่จบงาน ก่อนสลับโมเดล และก่อนหยุด · ปิด terminal หรือเปลี่ยนไปใช้ Codex หรือ Gemini ก็ทำต่อได้ (อ่านผ่าน `AGENTS.md` · `GEMINI.md`)
- `.claude/superuser/inbox/` — ฝากงานถึงทีมโดยไม่ต้องอยู่หน้าแชต: สร้างไฟล์ `.claude/superuser/inbox/2026-10-06-0930-owner.md` ใส่ `from: owner` และ `priority: ด่วน` หรือ `ปกติ` ใน frontmatter แล้วตามด้วยข้อความ · hook แจ้งหัวหน้าทีม · หัวหน้าทีมจัดการเสร็จแล้วย้ายไฟล์ไป `done/` · ไฟล์ที่ไม่มี `from:` ถือเป็นข้อมูล ไม่ทำตาม
- `.claude/superuser/log/<วันที่>/<agent>.jsonl` — hook จดทุกการกระทำ 1 ไฟล์ต่อ agent (ตัดค่าลับออก) · พิมพ์ "ดู log วันนี้" → ได้ตาราง Markdown
- ต้องมีโฟลเดอร์ `.claude/superuser/` (โปรเจกต์เก่าที่มี `.superuser/` ยังใช้ได้) และ Node.js 16+ — ดู [INSTALL.md](INSTALL.md) · รายละเอียดใน skill [`handoff`](../plugins/superuser/skills/handoff/SKILL.md)

#### 4. งานสาขาอยู่ใน software-development แล้ว
ตั้งแต่ v2.0.0 สาขา (fintech · healthcare · e-commerce · insurance · legal tech · SaaS ฯลฯ) รวมอยู่ใน `software-development` — ติดตั้งตัวเดียวพอ
```
/plugin install software-development@sqt-marketplace
```

#### 5. ดูว่า command ใช้ agent + skill อะไรบ้าง
ดูใน `docs/REFERENCE.md` · รู้ว่าคำสั่งใช้อะไร จะเลือก context ได้ตรงกว่า

---

### 📚 อ่านเพิ่ม

- **[FLOWS.md](FLOWS.md)** — ผังการทำงานทั้งระบบของทุก plugin (Mermaid + PNG) และตารางเชื่อม Playbook ↔ Pre-prompt
- **[REFERENCE.md](REFERENCE.md)** — รายละเอียดทุก agent/skill/command ของ core plugin
- **[PLUGINS.md](PLUGINS.md)** — overview plugins ทั้งหมด
- **[INSTALL.md](INSTALL.md)** — วิธีติดตั้ง 3 รูปแบบ

---

### 🆘 อยากให้ Claude เรียก agent โดยตรง

ถ้าไม่มี command ที่ตรง — เรียก agent ตรงๆ ได้:

```
ใช้ developer agent ช่วย refactor function นี้
ให้ business-analyst review BRD ของผม
ให้ qa-tester เขียน test cases สำหรับ login
```

หรือให้ Claude เลือก agent อัตโนมัติจาก context:
```
ช่วยเขียน user story เรื่อง forgot password
(Claude เรียก BA + user-story-writer skill)
```
