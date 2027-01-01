# ช่องทางเผยแพร่

ตารางเดียวที่บอกว่า plugin ชุดนี้ไปถึงผู้ใช้ทางไหนบ้าง สถานะตอนนี้เป็นอย่างไร ไฟล์จริงมาจากไหน และแก้อะไรแล้วต้องรันคำสั่งไหนซ้ำ · วิธีติดตั้งฝั่งผู้ใช้อยู่ใน [INSTALL.md](INSTALL.md)

## ช่องทาง

| ช่องทาง | สถานะ | ที่มาจริง (ไฟล์ที่สร้างหรือใช้) | ตรวจล่าสุด |
|---|---|---|---|
| Claude Code · marketplace จาก GitHub (`sansernonline/SQT-Marketplace`) | ใช้งานได้ | `.claude-plugin/marketplace.json` + `plugins/<plugin>/.claude-plugin/plugin.json` | 2026-10-25 ติดตั้ง 6 plugin ผ่าน `claude plugin` ในเครื่องนี้ · manifest ตรวจอัตโนมัติ 2026-11-10 |
| Claude Code · marketplace จาก path ในเครื่อง | ใช้งานได้ | โฟลเดอร์ repo เอง · `scripts/install/install-marketplace.ps1` | 2026-10-25 |
| claude.ai (Cowork · แชทเว็บ) อัปโหลด zip | ใช้งานได้ · agent และ hook เป็นสีเทาในแชทธรรมดา | `dist/claude-web/<plugin>.zip` จาก `scripts/build/build-targets.mjs` | ยังไม่ได้ตรวจซ้ำ · ข้อจำกัดขนาดจาก INSTALL.md |
| OpenAI Codex CLI | โหลดได้ มีข้อจำกัด · Codex โหลด skill จาก `.agents/skills` ของโปรเจกต์ได้ แต่ถ้ารวมกับ skill ส่วนตัวแล้วเกินงบ context Codex จะตัดคำอธิบายของ skill ทุกตัวออก และไม่แสดงบางตัวเลย · agent ใน `.codex/agents` เรียกใช้ได้ | `dist/codex/<plugin>/` (`.agents/skills` · `.codex/agents/*.toml` · `AGENTS.md`) | 2026-12-18 `codex exec` (Codex CLI 0.163.0) ในโฟลเดอร์ทดสอบที่ใส่ชุด software-development: เห็น `code-craft` ซึ่งไม่มีในโฟลเดอร์ skill ส่วนตัว จึงมาจากโฟลเดอร์ทดสอบ · เครื่องนี้มี skill รวม 112 ตัว Codex เตือนว่าตัดคำอธิบายทุกตัวและไม่แสดง 38 ตัว · `codex exec` อีกรอบเห็น agent ของโปรเจกต์ 41 ตัว และส่งงานให้ `qa-tester` ทำจนได้คำตอบกลับมา |
| Gemini CLI | ใช้งานได้ · ถ้าติดตั้งหลาย plugin จะขึ้นข้อความ `Skill conflict detected` และ `Duplicate agent name` เพราะ skill และ agent กลางอยู่ในทุก plugin ตัวที่โหลดทีหลังจึงทับตัวก่อน ข้อความนี้ไม่ทำให้ใช้งานไม่ได้ | `dist/gemini-cli/<plugin>/gemini-extension.json` | 2026-12-18 `gemini extensions validate` ผ่าน · `gemini -p` (Gemini CLI 0.74.0) โดยใช้โฟลเดอร์ home แยกที่มีแค่ชุด software-development: โหลด skill จาก extension 62 ตัว รวม `code-craft` และ `superuser` · 2026-12-20 `gemini extensions validate` ผ่านครบ 6 plugin |
| Google Antigravity (IDE · CLI `agy`) | ใช้งานได้ · ติดตั้งครบ 6 plugin ในเครื่องนี้ · agent อ่าน skill จาก plugin ได้ และรันเป็น agent ของ plugin ได้ · อัปเดตตอนโปรแกรมเปิดอยู่ต้องถอนก่อนแล้วค่อยติดตั้ง | `dist/antigravity/<plugin>/plugin.json` | 2026-12-20 `agy plugin validate --strict` · 2026-12-21 `agy plugin install` ครบ 6 ตัว · `agy -p` อ่าน `human-writing` · `agy --agent brainstormer` (agy 1.5.32) |
| Kimi Code CLI | สร้างแล้ว · ยังไม่ได้ทดสอบกับ Kimi จริงในรอบนี้ | `dist/kimi/<plugin>/kimi.plugin.json` | โครงสร้าง manifest ตรวจ 2026-11-10 |
| Hermes Agent | สร้างแล้ว · ลองโหลดในโปรเจกต์กับ Hermes v0.23.1 ได้ 84/85 (`superuser` ถูกตัวสแกนกัก) · แบบ `external_dirs` โหลดได้ครบ รวม `superuser` | `dist/hermes/<plugin>/skills` · `HERMES.md` | 2026-11-15 · 2026-12-18 `hermes skills list` บนเครื่องนี้ ที่ตั้ง `external_dirs` ชี้โฟลเดอร์ที่ AMEM sync ลงมา: skill 99 ตัวขึ้นเป็น `external` และ enabled ทุกตัว ตรงกับจำนวนในโฟลเดอร์ `hermes-software-development` |
| Hermes Agent ผ่าน AnyMemory (ส่งขึ้น AMEM แล้วทุกเครื่อง sync ลงไป) | ใช้งานได้ · ใส่ `external_dirs` ได้ 1 plugin ต่อ profile ของ Hermes เพราะ Hermes ไม่โหลดชื่อ skill ที่ซ้ำกันระหว่างโฟลเดอร์ (skill กลางอยู่ในทุก plugin) | `scripts/publish/publish-amem.mjs` (ขั้นที่ 6 ของ `build-dist.cmd` · ตั้ง `AMEM_URL` และ `AMEM_PUBLISH_KEY`) ส่ง `dist/hermes/<plugin>/skills` เป็น agent `hermes-<plugin>` · เครื่อง client รัน `amem-skill sync --agent hermes-<plugin>` | 2026-12-06 ส่งครบ 6 plugin รุ่นตรงทุกตัว และ Hermes v0.23.1 บน Docker โหลดครบ 99 ตัวของ software-development ได้รุ่นใหม่หลังขยับรุ่น (รายงานอยู่ในโปรเจกต์ AnyMemory `qa/2026-12-06-skill-publish-sync-tests.md`) |
| ChatGPT Custom GPT · Gemini Gem | สร้างแล้ว · ต้องทำมือทีละบทบาท | `dist/chat-web/<plugin>/<บทบาท>/` | ยังไม่ได้ตรวจซ้ำ |
| ติดตั้งสำเนา skill ในโปรเจกต์ผู้ใช้ (Codex · Gemini · Kimi) พร้อมอัปเดตที่ไม่ทับของที่แก้เอง | ใช้ได้ · มี self-test | `scripts/sync/update-skills.mjs` + `scripts/sync/prior-names.json` | 2026-11-10 self-test ผ่าน |

"ตรวจล่าสุด" บอกว่ามีคนหรือสคริปต์ตรวจอะไรจริงเมื่อไหร่ · ไม่ได้แปลว่าทดสอบกับเครื่องมือปลายทางจริง · เซลล์ที่เขียนว่ายังไม่ได้ตรวจ ให้ตรวจก่อนบอกผู้ใช้ว่าใช้ได้

## zip ของ claude.ai: ใช้เดี่ยว หรือติดตั้ง superuser คู่กัน

claude.ai (แชทและ Cowork) ไม่ติดตั้ง plugin ที่ประกาศใน `dependencies` ให้ เอกสารทางการบอกว่า dependencies ระหว่าง plugin เป็นของ Claude Code อย่างเดียว ([Plugin structure and testing](https://claude.com/docs/plugins/build) หัวข้อ Add Claude Code-only components · [Plugin dependencies](https://code.claude.com/docs/en/plugins/dependencies) หัวข้อ Dependencies when your plugin loads from claude.ai · เปิดอ่าน 2026-12-09) สคริปต์ build จึงทำ zip ได้ 2 แบบ

| แบบ | คำสั่ง | ในชุดสาขามีอะไร | เหมาะกับ |
|---|---|---|---|
| ใช้เดี่ยว (ค่าเริ่มต้น · ที่ commit ใน `dist/`) | `node scripts/build/build-targets.mjs` | skill · agent · hook กลางจาก superuser ครบ และ `SKILL.md` ของ superuser รวมแกนกับสาขาไว้ไฟล์เดียว | คนที่อัปโหลด plugin เดียว · ถ้าอัปโหลดหลายสาขา skill กลางจะซ้ำทุกสาขา |
| ติดตั้งคู่กัน | `node scripts/build/build-targets.mjs --claude-web=paired --out=<โฟลเดอร์นอก repo>` | เฉพาะของสาขา · ชื่อ `superuser:…` คงเดิม · ไม่มี hook · ตัด `dependencies` ออกจาก `plugin.json` | คนที่ใช้ตั้งแต่ 2 สาขาขึ้นไป: skill กลางมีชุดเดียว hook ทำงานครั้งเดียว |

แบบติดตั้งคู่กัน ต้องอัปโหลด `superuser.zip` จากชุดเดียวกันด้วยทุกครั้ง ไม่งั้น skill กลาง หัวหน้าทีม และ hook หายหมด ชื่อ `superuser:…` ในสาขาจะเรียกไม่เจอ · ตัด `dependencies` ออกเพราะเอกสารยืนยันเฉพาะรายการที่ระบุ marketplace ว่าสำเนาที่ sync ไป Claude Code นับว่าครบ รายการของเราไม่ระบุ จึงเสี่ยงให้สาขาถูกปิดทั้ง plugin ใน Cowork (อนุมาน) · ห้าม commit ชุดนี้ลง `dist/` เพราะ `--check` เทียบกับแบบใช้เดี่ยว

ทั้ง 2 แบบไม่มี skill `quick` (ใช้ `context: fork` ได้แค่ Claude Code) build จึงตัดประโยคงานเล็กออกจาก `hooks/core-rules.md` และ hook ไม่คัดงานเล็กเมื่อไม่เจอ `skills/quick/SKILL.md` ข้างตัว งานเล็กไปทางงานกลาง (ทำเอง) แทนการสั่งเรียก skill ที่ไม่มี

## แก้อะไร ต้องรันอะไรซ้ำ

| แก้ | รันซ้ำ | เพราะ |
|---|---|---|
| ไฟล์ใดใน `plugins/` หรือ `plugins-lite/` | `node scripts/build/build-targets.mjs` แล้ว commit `dist/` (Windows: `scripts\build-dist.cmd`) | `dist/` ทุกช่องทางสร้างจากต้นฉบับ · CI ล้มถ้าไม่ตรง |
| `plugin.json` หรือ `marketplace.json` | `node scripts/check/validate-manifests.mjs` | manifest ของ Claude Code และของเครื่องมืออื่นต้องไปทางเดียวกัน |
| `plugins/superuser` (ของกลาง) | `node scripts/sync/sync-superuser.mjs` แล้วรัน build ต่อ | สำเนาในทุก plugin ต้องตรงต้นฉบับ |
| เพิ่ม ลบ หรือเปลี่ยนชื่อ skill · agent | `node scripts/sync/sync-docs.mjs` · `node scripts/sync/sync-file-map.mjs` แล้วรัน build | ตัวเลขในเอกสารและแผนผังไฟล์ |
| เปลี่ยนชื่อโฟลเดอร์ skill | เพิ่มแถวใน `scripts/sync/prior-names.json` | ให้ `update-skills.mjs` ลบสำเนาชื่อเก่าในโปรเจกต์ผู้ใช้ |
| หัวข้อ skill ที่ไฟล์อื่นดึงด้วย marker `include` | `node scripts/sync/sync-includes.mjs` | เนื้อที่ดึงมาต้องตรงต้นฉบับ |
| หลักคิดใน `plugins/*/principles/` หรือบรรทัด `Main principles:` ใน playbook | `node scripts/sync/sync-principles.mjs` | `docs/PRINCIPLES.md` ต้องตรงต้นฉบับ |
| ก่อน commit ทุกครั้ง | `node scripts/check/validate-marketplace.mjs` | ตัวตรวจรวม |
| ก่อนปล่อยรุ่น | ขึ้นเลขรุ่นใน `plugin.json` (แม้แก้แค่ข้อความ) | `claude plugin update` เทียบเลขรุ่นอย่างเดียว |
| อัปเดตเครื่องตัวเองหลังดึงรุ่นใหม่ | `scripts\update-plugins.cmd` (หรือ `node scripts/install/update-all-plugins.mjs`) | อัปเดตปลั๊กอินใน Claude CLI, Antigravity, Gemini CLI, Kimi, Codex, Hermes และคัดแยกชุดเว็บของ Claude Desktop, ChatGPT, Gemini เว็บในคำสั่งเดียว |
| ช่องทางใหม่ | เพิ่มแถวในตารางด้านบน และเพิ่มการตรวจใน `scripts/check/validate-manifests.mjs` | ไม่ให้ช่องทางที่ไม่มีใครตรวจค้างอยู่ |
