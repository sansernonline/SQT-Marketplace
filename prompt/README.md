# prompt — ชุดคำสั่งพร้อมวาง สำหรับทุก plugin ในชุด

1 ไฟล์ต่อ 1 สถานการณ์หรือช่วงงาน ทุก plugin · ในไฟล์มีหลาย prompt (เรียกว่า "ฉบับ") แต่ละฉบับทำงาน 1 ชิ้น

แยกโฟลเดอร์ตาม plugin · ชื่อโฟลเดอร์ = ชื่อ plugin · ชื่อไฟล์ prompt ทุกไฟล์ลงท้ายด้วย `-prompt.md` เช่น `new-project-prompt.md` ส่วน `README.md` ในแต่ละโฟลเดอร์เป็นสารบัญ

```
prompt/
├─ README.md            ไฟล์นี้ (สารบัญ)
├─ software-development/    28 ไฟล์
├─ e-commerce/ (13) · graphic-design/ (4) · personal-life/ (25)
├─ trading-finance/ (6)
│                       ไฟล์ตามสถานการณ์ + README.md (รายการไฟล์ · เลือกจากสถานการณ์)
└─ superuser/           งานทั่วไป + ฉบับกลางที่ใช้ได้ทุก plugin
```

| plugin | ไฟล์ |
|---|---|
| `software-development` | `software-development/` — 28 ไฟล์ตามช่วงงาน · ดู [รายการไฟล์](#รายการไฟล์) |
| plugin อื่น 4 ตัว | `<ชื่อ plugin>/<สถานการณ์>-prompt.md` · เลือกไฟล์จาก `<ชื่อ plugin>/README.md` · ดู [plugin อื่น](#plugin-อื่น) |
| `superuser` | `superuser/superuser-prompt.md` ไฟล์เดียว |

## วิธีใช้ (software-development)

1. เปิด Claude Code, Codex CLI หรือ Gemini CLI ที่**รากโฟลเดอร์โปรเจกต์**
2. วางทั้งไฟล์ แล้วพิมพ์ต่อท้ายว่าจะทำฉบับไหน เช่น `ทำทั้งหมด` หรือ `ทำข้อ 3 และ 4`
3. agent เปิด skill `superuser` (playbook `project-docs`) แล้วทำทุกฉบับที่สั่งจนจบในรอบเดียว ไม่ถามและไม่หยุดรอให้พิมพ์ `ต่อ` · จุดที่ต้องเลือก agent ใช้ค่าตั้งต้นใน `~/.claude/superuser-style.md` ก่อน ไม่มีก็ค้นแล้วโหวต 3 agent เลือกทางที่เสียน้อยสุดถ้าผิด · ช่อง "ผู้ใช้กรอก" ที่ว่างและเป็นข้อเท็จจริงที่มีแต่คุณรู้ (ตัวเลข ชื่อ วันที่ งบ) agent ไม่เดา จะใส่ `(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)` แล้วทำต่อ
4. ระหว่างทาง agent เลือกเองทางที่ผลกระทบน้อยสุด และจดไว้ใน `docs/BUILD-PLAN.md` หัวข้อ `## ตัดสินใจเอง` (skill `decision-desk/decision-log`)
5. คุณตรวจทีเดียวตอนจบ: หัวข้อ **ตัดสินใจเอง** บอกทุกข้อที่ agent เลือกแทน พร้อมเลข `D<n>` · หัวข้อ **ต้องให้คุณทำ** บอกช่องที่ต้องเติมและงานที่ต้องเป็นคุณทำเอง · ไม่เห็นด้วยข้อไหน → พิมพ์เลข `D<n>` กับทางที่ต้องการ หรือแก้ที่หัวข้อนั้น แล้วสั่งทำใหม่เฉพาะฉบับนั้น

## รายการไฟล์

ไฟล์จัดเป็น 7 กลุ่มตามช่วงงาน · ชื่อไฟล์ไม่มีชื่อกลุ่ม ให้ดูจากตารางนี้

| กลุ่ม | ไฟล์ | ใช้เมื่อ | ฉบับในไฟล์ |
|---|---|---|---|
| ก่อนได้งาน | `software-development/proposal-prompt.md` | ลูกค้าส่ง TOR หรือขอใบเสนอ | 1 อ่าน TOR · 2 ประเมินงานและราคา · 3 proposal |
| ก่อนได้งาน | `software-development/poc-prompt.md` | ต้องพิสูจน์ให้ลูกค้าหรือผู้บริหารเห็นว่าทำได้จริง ก่อนลงเงิน | 1 แผนและเกณฑ์ผ่าน · 2 สร้าง POC · 3 วัดผลและเตรียม demo · 4 สรุปผลและข้อเสนอไปต่อหรือไม่ |
| ก่อนได้งาน | `software-development/tor-prompt.md` | เราเป็นผู้ว่าจ้าง หรือช่วยลูกค้าร่าง TOR | 1 ร่าง TOR · 2 ราคากลางและเกณฑ์ให้คะแนน · 3 ตรวจ TOR ก่อนประกาศ |
| Dev | `software-development/new-project-prompt.md` | เปิดโปรเจกต์ใหม่ | **0 research แอปต้นแบบ** (เช่น "อยากได้แบบ MobaXterm") · 1 project plan · 2 BRD · 3 SRS · **4 user story (ชี้ไป user-story-prompt)** · 5 mockup · 6 ตรวจ mockup (ชี้ไป mockup-prompt) · 7 architecture + ADR · 8 FSD · 9 test plan + test case · 10 tech doc · **11 prompt agent-loop ของโปรเจกต์** · 12 คู่มือ (ชี้ไป manual-prompt) · 13 ตรวจเอกสาร · 14 render .docx/.pdf · 15 Document Checklist (ขนาด L) |
| Dev | `software-development/autonomous-product-prompt.md` | สร้างโปรดักต์ซอฟต์แวร์ครบวงจรแบบไม่หยุดถาม (ค้น+โหวต + ทดสอบ Docker/Ollama ฟรี) | **1 สร้างโปรดักต์ใหม่ครบวงจร** · **2 เพิ่มฟีเจอร์พร้อม QA + profiling** · **3 ตรวจความพร้อมก่อนขึ้นจริง** |
| Dev | `software-development/user-story-prompt.md` | ต้องมี backlog ก่อนวางแผน sprint | 1 story จาก SRS/BRD · 2 story ฟีเจอร์ใหม่จากคำเล่า · 3 ปรับ story ให้พร้อมเข้า sprint |
| Dev | `software-development/mockup-prompt.md` | ต้องมีหน้าจอให้ลูกค้าเห็นก่อนเขียนโค้ด | 1 สร้าง mockup กดได้จริง · 2 ตรวจ mockup · 3 แก้ตามความเห็นลูกค้า / CR |
| Dev | `software-development/existing-dev-prompt.md` | รับแอปที่มีอยู่มาพัฒนาต่อ | 1 รับช่วงโค้ด · 2 เพิ่มฟีเจอร์ · 3 ปรับโครง/อัปเกรดไลบรารี · 4 ทำให้เร็วขึ้น · 5 อัปเกรด framework ข้ามรุ่นใหญ่ · 6 ทำหลายงานขนานด้วย worktree และปิด branch |
| Dev | `software-development/rebuild-prompt.md` | รื้อแอปเดิม สร้างรุ่นใหม่ ออกแบบใหม่ทั้งหมด โดยเก็บบางส่วนไว้ใช้ | 1 สำรวจของเดิม อะไรเก็บ อะไรทิ้ง · 2 เป้าหมายรุ่นใหม่ + แนวทางรื้อ + stack · 3 ออกแบบหน้าตาใหม่ 3 ทิศทาง · 4 สเปกรุ่นใหม่ · 5 สร้างรุ่นใหม่ · 6 ย้ายข้อมูล ตรวจเทียบ แผนสลับระบบ |
| Dev | `software-development/change-prompt.md` | มีคำขอเปลี่ยน / พบบั๊ก หลังส่งงาน | 1 change request · 2 bugfix |
| Test | `software-development/test-automation-prompt.md` | มีแอปแล้ว ต้องทำ automated test อย่างเดียว | 1 แผนทดสอบอัตโนมัติ · 2 test case จากแอปจริง · 3 เขียน test · 4 ต่อเข้า CI · 5 ทดสอบสัญญา API ด้วย OpenAPI |
| Test | `software-development/quality-prompt.md` | ตรวจคุณภาพก่อนปล่อยหรือตามรอบ | 1 security review · 2 code review · 3 doc sync (เอกสารกับโค้ดไม่ตรงกัน) · 4 ตรวจ accessibility และความเร็วเว็บ |
| เอกสาร | `software-development/existing-code-prompt.md` | มีแอปอยู่แล้ว ได้รับมอบหมายให้ทำเอกสาร | 1 reverse spec (`docs/as-is/`) · 2 SRS · 3 FSD · 4 tech doc · 5 คู่มือ (ชี้ไป manual-prompt) · **6 มีแค่ตัวโปรแกรม ไม่มี source** |
| เอกสาร | `software-development/manual-prompt.md` | ทำคู่มือและอบรมผู้ใช้ | 1 user manual แยกบทบาท · 2 training guide |
| เอกสาร | `software-development/doc-cover-prompt.md` | ปกเอกสาร .docx ดูเหมือนของโปรเจกต์อื่น · อยากได้ปกที่ว้าวและไม่ซ้ำ | 1 สำรวจโปรเจกต์ + research ปก · 2 ออกแบบ 3 แนวแล้วโหวต 2 ใน 3 · 3 รวมผลและสร้างปกใน Word ทั้งชุด |
| ส่งมอบและดูแล | `software-development/release-prompt.md` | เตรียม deploy / ออกรุ่น | 1 deploy guide · 2 release notes · 3 runbook · **4 ออกรุ่นแอป Windows (installer · code signing · auto-update)** |
| ส่งมอบและดูแล | `software-development/handover-prompt.md` | ส่งงานต่อ / ปิดโครงการ | 1 handover · 2 retrospective |
| ส่งมอบและดูแล | `software-development/operations-prompt.md` | ระบบขึ้นใช้งานจริงแล้ว | 1 รับมือระบบล่ม · 2 postmortem · 3 แผนเฝ้าระวัง · 4 threat model · 5 เก็บกวาดเครื่อง · **6 ดูแลประจำ: คัดบั๊ก · ตรวจโค้ด · รายงาน MA / SLA** · 7 อัปเดต dependency และแก้ช่องโหว่ |
| Dev | `software-development/explore-prompt.md` | ต้องรู้หรือพิสูจน์ก่อนลงมือ | 1 ตอบคำถามเชิงเทคนิค · 2 ทำเองหรือใช้ของที่มี · 3 ทดลองหลายแบบ · 4 หน้าจอตรงต้นแบบ |
| ผลิตภัณฑ์ | `software-development/product-prompt.md` | ตัดสินใจเชิงผลิตภัณฑ์ / นำเสนอ | 1 ตั้งชื่อ · 2 roadmap · 3 แผน sprint · 4 deck นำเสนอ |
| ผลิตภัณฑ์ | `software-development/growth-prompt.md` | ให้คนค้นเจอและเริ่มใช้ | 1 ตรวจ SEO · 2 เพิ่ม conversion · 3 ภาพประกอบ · 4 ประสบการณ์นักพัฒนา |
| ผลิตภัณฑ์ | `software-development/sell-product-prompt.md` | จะขายผลิตภัณฑ์ของเราเอง (แอป · plugin · API · EA) | 1 ราคาและแพ็กเกจ · 2 license · สมาชิก · รับเงิน · 3 เงื่อนไขการใช้ · ความเป็นส่วนตัว · คืนเงิน · 4 หน้าร้าน · 5 เปิดขายและดูตัวเลข |
| งานเฉพาะสาขา | `software-development/ai-feature-prompt.md` | แอปจะเรียก Large Language Model (LLM) หรือ model AI (แชตบอต · สรุป · ถอดเสียง · อ่านภาพ) | 1 ออกแบบและเลือก model · 2 ชุดทดสอบ (eval) · 3 RAG · 4 สร้างและวัดผล · 5 ขึ้นจริงและเฝ้าดู |
| งานเฉพาะสาขา | `software-development/mcp-server-prompt.md` | agent ต้องใช้ระบบจริงของลูกค้า (ฐานข้อมูล · ERP · API ภายใน) ผ่าน Model Context Protocol (MCP) server | 1 ออกแบบ tool และเลือกสร้างเองหรือใช้ของผู้ผลิต · 2 สร้างแบบ stdio อ่านอย่างเดียว + eval 3 กรณี · 3 เพิ่ม tool ที่เขียนข้อมูล · 4 ส่งมอบให้ลูกค้า · 5 ยกเป็น remote HTTP + OAuth |
| งานเฉพาะสาขา | `software-development/dynamic-website-prompt.md` | เว็บการตลาด หน้างานสัมมนา หรือหน้าเปิดตัว ที่เล่าเรื่องทีละบทด้วยการเคลื่อนไหว | 1 ทิศทางภาพ 3 แนวให้ผู้ใช้เลือก · 2 บทเต็มจอ (deck-mode) · 3 หน้าเลื่อนและหน้าลงทะเบียน (page-mode) · 4 ตรวจคุณภาพ · 5 ขึ้นใช้งานจริง |
| งานเฉพาะสาขา | `software-development/trading-system-prompt.md` | เขียน Expert Advisor (EA) หรือ indicator บน MetaTrader 4/5 | 1 EA Spec · 2 EA Design · 3 เขียนโค้ด + ตัวตรวจออร์เดอร์ · 4 backtest + ความทนทาน · 5 forward test + VPS · 6 เตรียมขาย MQL5 Market |
| งานเฉพาะสาขา | `software-development/ea-research-loop-prompt.md` | ยังไม่มีกลยุทธ์ชัด อยากให้ agent research และวนลองผิดลองถูกแบบ Reinforcement Learning (RL) หา EA ที่ดีที่สุด โดยผู้ใช้ไกด์ทิศทาง | 1 โจทย์ · reward · ล็อกข้อมูล · 2 research แนวคิด · 3 เครื่องมือวน · 4 วนทดลอง · 5 จุดตรวจและรับไกด์ · 6 ตัดสินผู้ชนะด้วย holdout |
| งานเฉพาะสาขา | `software-development/data-prompt.md` | ต้องตอบคำถามจากไฟล์ CSV · Excel · SQL export หรือระบบต้องนำเข้าและส่งออก Excel/CSV หรือต้องออกแบบหรือแก้ schema ฐานข้อมูล | 1 ตอบคำถามจากไฟล์ข้อมูล · 2 ระบบนำเข้าและส่งออก Excel/CSV · 3 ออกแบบ schema ใหม่ · 4 แก้ schema ที่มีข้อมูลจริงแล้ว (migration) |

## เลือกจากสถานการณ์

ไฟล์ในตารางนี้อยู่ใน `software-development/` ทั้งหมด

| สถานการณ์ | ใช้ |
|---|---|
| ลูกค้าส่ง TOR มาให้ยื่นข้อเสนอ | `proposal-prompt.md` ทั้งหมด · TOR กำหนดให้ทำ POC → `poc-prompt.md` ก่อนฉบับ 3 ของ proposal |
| ลูกค้ายังไม่เชื่อว่าทำได้ ขอดูของจริงก่อน | `poc-prompt.md` ทั้งหมด → ผ่าน → `proposal-prompt.md` ฉบับ 2 → 3 |
| ต้องเขียน TOR เพื่อหาผู้รับจ้าง | `tor-prompt.md` ทั้งหมด · ไม่แน่ใจว่าทำได้จริง → `poc-prompt.md` ก่อนฉบับ 1 |
| ลูกค้าอยากได้ระบบใหม่ ยังไม่มีอะไรเลย | `new-project-prompt.md` ทั้งหมด (วาง `user-story-prompt.md` และ `mockup-prompt.md` ต่อท้ายด้วย) · ถ้าอยากให้ agent สร้างโปรดักต์รันได้จริงครบวงจรแบบไม่หยุดถาม → `autonomous-product-prompt.md` ฉบับ 1 |
| จะเริ่ม sprint แต่ยังไม่มี backlog | `user-story-prompt.md` ฉบับ 1 (มี SRS) หรือ 2 (ไม่มี) → 3 → `product-prompt.md` ฉบับ 3 |
| ลูกค้าดู mockup แล้วขอแก้ | `mockup-prompt.md` ฉบับ 3 (ขัดกับ SRS → `change-prompt.md` ฉบับ 1 ก่อน) |
| มีแอปแล้ว ให้มาทำ spec | `existing-code-prompt.md` ฉบับ 1 → 2 → 3 |
| ปกเอกสารทุกโปรเจกต์หน้าตาเหมือนกัน หรือลูกค้าบอกว่าปกไม่ว้าว | `doc-cover-prompt.md` ทั้งหมด → render รอบถัดไปด้วย `new-project-prompt.md` ฉบับ 14 |
| มีแอปแล้ว ให้มาทำคู่มือผู้ใช้ | `existing-code-prompt.md` ฉบับ 1 (เฉพาะ `features.md`) → `manual-prompt.md` ฉบับ 1 |
| มีแอปแล้ว ให้มาทำ API spec หรือ data dictionary | `existing-code-prompt.md` ฉบับ 1 → 4 |
| มีแอปแล้ว ให้มาทำ automated test | `test-automation-prompt.md` ทั้งหมด |
| API เปลี่ยนแล้วแอปมือถือ frontend หรือ partner พัง · ทีม frontend กับ backend แยกกัน | `test-automation-prompt.md` ฉบับ 5 (ใส่ใน pipeline → ฉบับ 4 ก่อน) |
| รับโค้ดจากทีมอื่นมาดูแลต่อ | `existing-dev-prompt.md` ฉบับ 1 · ไม่มีเอกสารเลยเพิ่ม `existing-code-prompt.md` ฉบับ 1 |
| ลูกค้าขอเพิ่มฟีเจอร์ในแอปเดิม | `change-prompt.md` ฉบับ 1 → `existing-dev-prompt.md` ฉบับ 2 |
| อยากให้ agent หลายตัวทำหลายงานพร้อมกันใน repo เดียว · branch ที่ทำเสร็จค้างอยู่หลายตัว | `existing-dev-prompt.md` ฉบับ 6 · worktree และ branch เก่าทั้งเครื่อง → `operations-prompt.md` ฉบับ 5 |
| framework หมดอายุ ต้องอัปเกรดข้ามรุ่นใหญ่ (.NET Framework → .NET 8 · Angular · Python 2 → 3 · Node LTS) | `existing-dev-prompt.md` ฉบับ 5 (ยังไม่มี `docs/as-is/` → `existing-code-prompt.md` ฉบับ 1 ก่อน · ไม่มี test → `test-automation-prompt.md` ก่อน) · อัปเกรดไลบรารีตัวเดียวหรือรุ่นย่อย → ฉบับ 3 |
| แอปเดิมแก้ต่อไม่ไหว ต้องรื้อสร้างใหม่ หน้าตาใหม่ stack ใหม่ แต่เก็บกฎธุรกิจและข้อมูลไว้ | `rebuild-prompt.md` ทั้งหมด · ไม่แน่ใจว่า stack ใหม่ทำได้ → `poc-prompt.md` ก่อนฉบับ 5 · ก่อนสลับระบบ → `quality-prompt.md` → `release-prompt.md` |
| ระบบช้า | `existing-dev-prompt.md` ฉบับ 4 |
| ผู้ใช้แจ้งบั๊ก | `change-prompt.md` ฉบับ 2 |
| ก่อนขึ้นระบบจริง | `quality-prompt.md` → `release-prompt.md` → `operations-prompt.md` ฉบับ 3 และ 4 |
| ก่อนเปิดเว็บ · สัญญาระบุ WCAG · Search Console บอกว่า Core Web Vitals ไม่ผ่าน | `quality-prompt.md` ฉบับ 4 → แก้ตามรายงานด้วย `change-prompt.md` ฉบับ 2 |
| ระบบจริงล่ม | `operations-prompt.md` ฉบับ 1 → 2 → `change-prompt.md` ฉบับ 2 |
| ตัวสแกนหรือ Dependabot แจ้งช่องโหว่ใน dependency · ถึงรอบอัปเดตประจำเดือน | `operations-prompt.md` ฉบับ 7 |
| "โค้ดตรงนี้ทำงานอย่างไร" · "ทำไมทำแบบนี้" | `explore-prompt.md` ฉบับ 1 |
| ต้องเลือกไลบรารี / ทางทำ แต่ยังไม่แน่ใจ | `explore-prompt.md` ฉบับ 2 → 3 |
| หน้าจอที่ทำไม่เหมือน mockup | `explore-prompt.md` ฉบับ 4 |
| ผลิตภัณฑ์ใหม่ยังไม่มีชื่อ / ต้องวางแผนหลายเดือน | `product-prompt.md` ฉบับ 1 → 2 → 3 |
| ต้องไปนำเสนอ | `product-prompt.md` ฉบับ 4 |
| เว็บไม่มีคนเข้า / มีคนเข้าแต่ไม่สมัคร | `growth-prompt.md` ฉบับ 1 → 2 |
| ต้องทำเว็บการตลาด หน้างานสัมมนา หรือหน้าเปิดตัวที่เล่าเรื่องทีละบท | `dynamic-website-prompt.md` ทั้งหมด (ฉบับ 4 ใช้ `quality-prompt.md` ฉบับ 4) |
| จะเพิ่มแชตบอตหรือฟีเจอร์ AI ในแอป | `ai-feature-prompt.md` ฉบับ 1 → 2 → (ตอบจากเอกสาร → 3) → 4 → 5 · ยังไม่แน่ใจว่าทำได้ → `poc-prompt.md` ก่อน |
| เปลี่ยน model AI หรือแก้ prompt ในระบบจริง | `ai-feature-prompt.md` ฉบับ 2 → 4 |
| ลูกค้าอยากให้ AI ดูข้อมูลในระบบของเขา โดยไม่เปิดฐานข้อมูลให้ตรง ๆ | `mcp-server-prompt.md` ฉบับ 1 → 2 → (ต้องเขียนข้อมูล → 3) → 4 · ใช้บน claude.ai หรือทั้งทีม → 5 |
| อยากได้ EA แนวหนึ่ง แต่ยังไม่รู้กฎเข้าออก ให้ agent ไปหาและทดลองเอง | `ea-research-loop-prompt.md` ทั้งหมด → ผ่านฉบับ 6 → `trading-system-prompt.md` ฉบับ 1 → 4 → 5 |
| จะเขียน EA ใหม่ หรือ port MT4 ไป MT5 | `trading-system-prompt.md` ทั้งหมด (port → ฉบับ 1 → 2 → 3 → 4) |
| มี EA แล้ว อยากขายบน MQL5 Market | `trading-system-prompt.md` ฉบับ 1 → 4 → 5 → `sell-product-prompt.md` ฉบับ 1 → `trading-system-prompt.md` ฉบับ 6 |
| จะขายแอปหรือ API ของเราเอง ยังไม่รู้จะตั้งราคาเท่าไร | `sell-product-prompt.md` ทั้งหมด · ยังไม่มีชื่อ → `product-prompt.md` ฉบับ 1 ก่อน |
| แอป Windows ของเราติด SmartScreen เตือน / ยังไม่มี installer | `release-prompt.md` ฉบับ 4 |
| source หาย เหลือแต่ไฟล์ติดตั้ง ต้องทำต่อหรือเขียนใหม่ | `existing-code-prompt.md` ฉบับ 6 → `rebuild-prompt.md` |
| ดูแลระบบลูกค้าตามสัญญา MA ต้องส่งรายงานทุกเดือน | `operations-prompt.md` ฉบับ 6 |
| บั๊กเข้ามาทางอีเมลและแชตจนตามไม่ทัน | `operations-prompt.md` ฉบับ 6 (คัดบั๊ก) → `change-prompt.md` ฉบับ 2 |
| งาน IoT · แอปมือถือ · สุขภาพ · การเงิน · เกม · ประกัน · กฎหมาย | `new-project-prompt.md` (กฎ "งานเฉพาะสาขา" เรียก agent และ skill ของสาขาให้เอง) |
| เจ้าของส่งไฟล์ยอดขายมาถามว่าลูกค้ากลุ่มไหนหายไป | `data-prompt.md` ฉบับ 1 |
| ต้องมีปุ่มอัปโหลดและดาวน์โหลด Excel ในระบบ | `data-prompt.md` ฉบับ 2 |
| จะเพิ่มหรือแก้คอลัมน์ในตารางที่มีข้อมูลจริงแล้ว | `data-prompt.md` ฉบับ 4 · ย้ายระบบเดิมทั้งก้อน → `rebuild-prompt.md` ฉบับ 6 |
| ตัวสแกนแจ้งช่องโหว่ที่มีชื่อ CVE ใน dependency | `operations-prompt.md` ฉบับ 7 (playbook `vulnerability-response`) |

สถานการณ์ใหม่ที่ประกอบจากฉบับที่มีอยู่ได้ → เพิ่มแถวในตารางนี้ ไม่ต้องสร้างไฟล์ใหม่

## plugin อื่น

แยกไฟล์ตามสถานการณ์แบบเดียวกับ `software-development` · แต่ละโฟลเดอร์มี `README.md` ของตัวเอง มีตาราง "รายการไฟล์" และ "เลือกจากสถานการณ์" (16–20 แถว) · เปิด agent ที่**โฟลเดอร์งานของเรื่องนั้น** (ไม่ใช่โฟลเดอร์โปรเจกต์โค้ด) · เลือกไฟล์จากตาราง กรอกช่อง "ผู้ใช้กรอก" แล้ววางทั้งไฟล์ + `ทำข้อ N`

ต่างจาก `software-development` ตรงนี้: ใช้ playbook ของ plugin นั้น (ไม่ใช่ `project-docs`) · ไฟล์ทำงานของ `superuser` (`.claude/superuser/CONTEXT.md`) อยู่ในโฟลเดอร์งาน · ของที่ย้อนไม่ได้ (ส่ง · จ่าย · ยื่น · โพสต์ · ลบ) อยู่ใน "รออนุมัติ" เสมอ · ฉบับ "ตรวจก่อนส่ง" มีฉบับเดียวต่อ plugin ไฟล์อื่นชี้ไปที่ฉบับนั้น

| plugin | ไฟล์ (สถานการณ์) | ฉบับ |
|---|---|---|
| [`e-commerce`](e-commerce/README.md) | `open-shop-prompt` เปิดร้าน ลงสินค้า ถูกระงับ · `stock-and-profit-prompt` กำไร สต็อก ปิดยอด ภาษี · `campaign-live-prompt` วันแคมเปญ ไลฟ์ · `autonomous-commerce-prompt` ระบบขายอัตโนมัติหลายช่องทาง เชื่อม API คุมกำไร · `customers-prompt` ตอบลูกค้า พัสดุหาย ข้อพิพาท · `before-buying-prompt` ก่อนซื้อ ก่อนโอน · `money-back-prompt` ขอเงินคืน ถูกหลอก บิลผิด · `complaint-prompt` ร้องเรียน ยกเลิกสัญญา · `warranty-prompt` ประกันสินค้า · `documents-prompt` เอกสารธุรกิจ ทวงเงิน ใบลดหนี้ · `tax-filing-prompt` ปิดงาน ภาษี เปิดบริษัท ยื่นเลยกำหนด · `employees-prompt` รับคน ลาออก วันหยุด · `pdpa-line-prompt` PDPA LINE OA | 30 · 17 |
| [`graphic-design`](graphic-design/README.md) | `brand-prompt` brand kit โลโก้พาราเมตริก ของพิมพ์ จัดไฟล์ ไอคอน · `campaign-prompt` แคมเปญ โปรด่วน ลูกค้าสั่งแก้ · `images-prompt` ชุดภาพ AI ภาพสินค้า โพสต์ทั้งเดือน · `video-prompt` วิดีโอสั้น โลโก้เคลื่อนไหว มิกซ์เสียงสตูดิโอ | 15 |
| [`personal-life`](personal-life/README.md) | `weekly-routine-prompt` ทบทวนสัปดาห์ ประชุม กลับจากลา · `papers-and-money-prompt` เอกสาร บัตรหาย แฟ้มฉุกเฉิน รายจ่าย · `online-safety-prompt` บัญชี ถูกแฮก มือถือหาย · `life-events-prompt` เดินทาง ตัดสินใจ ย้ายบ้าน · `house-prompt` บิล ซ่อม น้ำท่วม · `vehicle-prompt` ภาษีรถ อุบัติเหตุ · `family-week-prompt` แผนสัปดาห์ เปิดเทอม · `care-prompt` ผู้สูงอายุ ลูก สัตว์เลี้ยง · `checkup-prompt` ตรวจประจำปี สิทธิรักษา · `doctor-and-meds-prompt` หาหมอ ยา · `family-care-prompt` พ่อแม่หลายโรค · `lifestyle-prompt` ออกกำลัง นอน เครียด · `job-search-prompt` หางาน สัมภาษณ์ · `at-work-prompt` ระหว่างทำงาน · `career-change-prompt` เปลี่ยนสาย · `leaving-job-prompt` ลาออก · `freelance-negotiation-prompt` ฟรีแลนซ์ ภาษี ม.40 สัญญา ต่อรอง BATNA/ZOPA · `start-learning-prompt` เริ่มเรียน stack ใหม่ · `read-and-apply-prompt` paper เอกสารอังกฤษ เล่าให้ทีม · `keep-up-prompt` เรดาร์ อัปเกรดเวอร์ชัน · `certification-prompt` สอบใบรับรอง · `portfolio-prompt` side project · `thesis-prompt` วิทยานิพนธ์ IS บทความวิจัย · `podcast-lesson-prompt` บทเรียน podcast พร้อมสไลด์ · `teach-course-prompt` ออกแบบหลักสูตร สื่อ ปรับหลังสอน | 87 |
| [`trading-finance`](trading-finance/README.md) | `trading-prompt` ก่อนเทรด ทบทวน ติดดอย forex crypto prop firm · `autonomous-trading-prompt` ระบบเทรดอัตโนมัติ OOS/Monte Carlo Settrade/MT5/Alpaca Sandbox และ Kill Switch · `investing-prompt` พอร์ต กองทุน ตลาดร่วง งบหุ้นรายตัว · `money-plan-prompt` แผนเงิน เงินก้อน ตกงาน · `tax-prompt` ภาษี · `scam-prompt` มิจฉาชีพ | 23 |
| `superuser` | `superuser/superuser-prompt.md` ไฟล์เดียว: 1 หาข้อมูลที่ยืนยันได้ · 2 ทำเอกสาร · 3 ตรวจงาน · 4 งานยาวที่ไม่มีคนดู (ทุก plugin) · 5 รวมบทเรียนเข้า skill (ทุก plugin) · 6 ทำ superuser ให้ plugin สาขาใหม่ · 7 สอน agent ให้ทำงานแบบผม · 8 แปลเอกสารทั้งชุด ไทย ↔ อังกฤษ · 9 ตรวจภาษาไทยแบบเข้ม · 10 เขียนหรือแก้ skill พร้อม eval 3 กรณี · 11 เปิดด่าน guard และ recompact · 12 พักงานและรับงานต่อ | 12 |

เพิ่ม plugin ใหม่ → `superuser/superuser-prompt.md` ฉบับ 6 สร้างโฟลเดอร์ prompt ของ plugin นั้นแบบเดียวกันให้ด้วย แล้วเพิ่มแถวในตารางนี้ · สถานการณ์ใหม่ของ plugin เดิม → เพิ่มแถวใน `README.md` ของ plugin นั้นก่อน สร้างฉบับใหม่เมื่อประกอบจากฉบับที่มีไม่ได้

## โครงโฟลเดอร์ของโปรเจกต์ที่ prompt สร้างไฟล์ลงไป (software-development)

```
<project>/
├─ ref/          ไฟล์ที่ได้รับมา (TOR บันทึกประชุม ภาพระบบเดิม) — อ่านอย่างเดียว
├─ docs/         เอกสารทุกฉบับที่เราเขียน · BUILD-PLAN.md (สถานะ) · AGENT-LOOP.md
│  ├─ figures/   รูปในเอกสาร + src/ ไฟล์ต้นทาง
│  ├─ decisions/ ADR
│  └─ research/  research แอปต้นแบบ
├─ mockup/       UI mockup (.html กดได้จริง)
├─ qa/           test case · ผลทดสอบ · bugs/
├─ assets/       โลโก้ ไอคอน favicon
├─ _to_delete/   ของชั่วคราว
└─ <repo>/       โค้ด
```

สร้างโฟลเดอร์เมื่อมีไฟล์จะใส่จริงเท่านั้น · รายละเอียดอยู่ใน skill `project-docs`

## agent-loop

ไม่มี prompt agent-loop (prompt ที่สั่ง agent เขียนโปรแกรมวนจนเสร็จ) แบบสำเร็จรูป · ฉบับที่ 11 ของ `new-project-prompt.md` **สร้าง `docs/AGENT-LOOP.md` เฉพาะโปรเจกต์นั้น** จากเอกสารที่ทำไว้ (ข้อกำหนด · คำสั่ง test · path ของ mockup) แล้วค่อยนำ prompt นั้นไปใช้เขียนโปรแกรม · รอบแรกของ loop ตั้ง git ให้เอง (`git init` · branch `build/loop` · commit แรก) ทุก commit อยู่บนเครื่อง ไม่ push และไม่ merge เข้า branch หลัก

## หมายเหตุ

- ฉบับส่วนใหญ่สร้างเอกสารอย่างเดียว ไม่แก้โค้ด · ฉบับที่แก้โค้ดมีช่องให้ติ๊กอนุญาตก่อนเสมอ: bugfix ใน `change-prompt.md` · ฉบับ 1–2 ใน `autonomous-product-prompt.md` · ฉบับ 2–6 ใน `existing-dev-prompt.md` · ฉบับ 5–6 ใน `rebuild-prompt.md` · ฉบับ 3–5 ใน `test-automation-prompt.md` · ฉบับ 4 ใน `explore-prompt.md` · ฉบับ 3 และ 7 ใน `operations-prompt.md` · ฉบับ 2 ใน `poc-prompt.md` · ฉบับ 3 ใน `trading-system-prompt.md` · ฉบับ 3–4 ใน `ea-research-loop-prompt.md` · ฉบับ 4 ใน `ai-feature-prompt.md` · ฉบับ 2 ใน `sell-product-prompt.md` · ฉบับ 2–5 ใน `mcp-server-prompt.md` · ฉบับ 2 · 3 · 5 ใน `dynamic-website-prompt.md`
- ทุกไฟล์ prompt มีบรรทัด **วนจนเสร็จ (agent loop)** — ทุกฉบับวน ทำ → ตรวจ → แก้ → ตรวจซ้ำ (`reviewer` ตัวใหม่ทุกรอบ · งานกลางไม่เกิน 3 รอบ · งานใหญ่หรืองานเสี่ยงไม่เกิน 5 รอบ) จนผ่าน · ต้นฉบับกฎคือ skill `superuser` กฎข้อ 3 · ทุกโฟลเดอร์ (`software-development`, `e-commerce`, `graphic-design`, `personal-life`, `trading-finance`, `superuser`) อยู่ในบล็อก `<!-- rules:begin/end -->` ที่ `scripts/sync/sync-prompt-rules.mjs` เขียนให้จากต้นฉบับเดียว
- กฎการทำงานร่วม (ไม่ถามผู้ใช้ · ตัดสินใจเองผ่าน Source-Tier Gate และโหวต 3 agent ที่มี Devil's Advocate · พิสูจน์ผล · รายงานสถานะ) อยู่ใน skill `superuser` · `decision-desk/decision-log` · `ground-rules/principle-prove-it-works` · `superuser/status-report` · ไม่เขียนซ้ำแยกแต่ละไฟล์ · จะแก้กฎร่วมของ prompt → แก้ที่ `RULES_BY_PLUGIN` ใน `scripts/sync/sync-prompt-rules.mjs` แล้วรันสคริปต์ซิงก์ครบทั้ง 77 ไฟล์
- ทุกไฟล์สั่ง agent ให้อ่าน skill หลักของ plugin ก่อนลงมือ แล้วตรวจผลเทียบหลักนั้นตอนจบ: `dev-principles` (software-development) · `shop-principles` (e-commerce) · `design-principles` (graphic-design) · `life-principles` (personal-life) · `money-principles` (trading-finance) · `work-principles` (superuser) · ลำดับคือหลักบอกว่างานที่ดีเป็นอย่างไร skill บอกวิธี และ playbook บอกลำดับและคนทำ
- คู่มือผู้ใช้มีที่เดียวคือ `manual-prompt.md` ฉบับ 1 · `new-project-prompt.md` ฉบับ 12 ชี้ไปที่นั่น
- user story มีที่เดียวคือ `user-story-prompt.md` · mockup มีที่เดียวคือ `mockup-prompt.md` · `new-project-prompt.md` ฉบับ 4–6 ชี้ไปที่นั่น
- ภาษาทุกเอกสารตาม `human-writing` · รูปในเอกสารส่งมอบใช้ `diagrams` แบบเดียวทั้งชุด
- ไฟล์แยกรายฉบับรุ่นเก่าและ `agent-loop.ps1` เก็บไว้ที่ `../_to_delete/prompt-folders-backup/` · ไฟล์เดียวต่อ plugin รุ่นเก่าเก็บไว้ที่ `../_to_delete/prompt-single-file-backup/` — ลบได้เมื่อไม่ต้องการ
