# ติดตั้ง — Claude Code · claude.ai · LLM ตัวอื่น

| ปลายทาง | ไปที่ |
|---|---|
| อัปเดตทุกเครื่องมือในคำสั่งเดียว | [การอัปเดตปลั๊กอินทุกเครื่องมือในคำสั่งเดียว](#การอัปเดตปลั๊กอินทุกเครื่องมือในคำสั่งเดียว) |
| Claude Code | หัวข้อ "วิธีที่ 1–3" ด้านล่าง |
| claude.ai (Cowork / แชทเว็บ) | [claude.ai — อัปโหลด zip ของแต่ละ plugin](#claudeai--อัปโหลด-zip-ของแต่ละ-plugin) |
| Codex CLI · Gemini CLI · Antigravity · Kimi · Hermes · ChatGPT · Gemini บนเว็บ | [ใช้ชุดนี้กับ LLM ตัวอื่น](#ใช้ชุดนี้กับ-llm-ตัวอื่น) |

สำหรับ Claude Code มี 3 วิธี เลือกตามสถานการณ์

---

## การอัปเดตปลั๊กอินทุกเครื่องมือในคำสั่งเดียว

หลัง `git pull` หรือหลังแก้ไฟล์ใน `plugins/` รันคำสั่งเดียวจากรากของรีโปเพื่ออัปเดตปลั๊กอินให้ Claude CLI, Claude Desktop, Google Antigravity, Gemini (ทั้ง CLI และเว็บ), Kimi (CLI และ desktop), Codex, Hermes และ ChatGPT:

```powershell
scripts\update-plugins.cmd --dry-run   # Windows: ตรวจก่อนว่าตัวไหนรุ่นเก่าบ้างโดยยังไม่แก้เครื่อง
scripts\update-plugins.cmd             # Windows: สร้าง dist/ (ถ้าเก่า) แล้วอัปเดตทุกเครื่องมือที่ติดตั้งไว้
```

บน macOS หรือ Linux (หรือเมื่อต้องการเลือกเฉพาะบางปลายทาง):

```bash
bash scripts/install/update-all-plugins.sh --dry-run
node scripts/install/update-all-plugins.mjs --targets=claude-cli,claude-desktop,antigravity,gemini,kimi,codex,hermes,chatgpt
node scripts/install/update-all-plugins.mjs --install-missing   # ติดตั้งปลั๊กอินที่ยังไม่มีในเครื่องเพิ่มให้ครบ
```

ปลายทางบนเว็บที่ไม่มี API อัปโหลดตรง (`claude.ai` Cowork, ChatGPT Custom GPT และ Gemini บนเว็บ) ส่ง `--sync-dir="<โฟลเดอร์ Google Drive หรือ Desktop>"` เพื่อให้สคริปต์คัดแยกเฉพาะไฟล์ `.zip` และโฟลเดอร์บทบาทที่แฮชเปลี่ยนไปวางพร้อมไฟล์สรุป `UPDATE-GUIDE.md` ได้เลย หลังอัปโหลดขึ้นเว็บแล้วให้รันซ้ำพร้อม `--mark-web-synced` เพื่อจำสถานะรอบล่าสุด (รายละเอียดใน [`scripts/README.md`](../scripts/README.md#7--update-all-pluginsmjs))

---

## ✅ ก่อนเริ่ม: ตรวจสอบ Claude Code version

ระบบ plugin ต้องใช้ Claude Code รุ่นใหม่พอ ตรวจรุ่นด้วย:

```bash
claude --version
```

รุ่นเก่า → อัปเดต:
```bash
npm install -g @anthropic-ai/claude-code
```

**ต้องมี Node.js 16 ขึ้นไปใน PATH** เพราะ hook ของ SuperUser (สคริปต์ที่รันเองอัตโนมัติ) รันด้วย `node` · ไม่มี Node.js ก็ใช้งานหลักได้ปกติ แต่จะไม่มี log ใน `.claude/superuser/log/` และไม่มีแจ้งข้อความใน inbox · ตรวจด้วย `node --version`

---

## วิธีที่ 1: Local Marketplace (แนะนำสำหรับทดลอง)

เหมาะกับ: ทดลองใช้คนเดียว, พัฒนา plugin ต่อ

### ขั้นตอน

**1. เปิด Claude Code ในโปรเจกต์ใดก็ได้**
```bash
cd "any-project"
claude
```

**2. เพิ่ม marketplace**

ใน Claude Code prompt พิมพ์:
```
/plugin marketplace add C:/Users/sanse/OneDrive/WORK/_KK/Projects/Agent Skill - Sub Agents & Agent Skills/SQT-Marketplace
```

ระบบจะตอบกลับว่าเพิ่ม marketplace สำเร็จ

**3. ติดตั้ง plugin**
```
/plugin install software-development@sqt-marketplace
```

**4. ยืนยันการติดตั้ง**
```
/plugin
```

จะเห็น `software-development` ในรายการ พร้อม status `enabled`

**5. รีสตาร์ท Claude Code** (สำคัญ)

ออกแล้วเปิดใหม่ เพื่อให้โหลด agents, skills (รวมคำสั่ง) และ hooks

---

## วิธีที่ 2: Copy ตรงๆ (เร็วสุด)

เหมาะกับ: ทดลองชั่วคราว, ไม่ต้องการ marketplace

### Project level (เฉพาะ project เดียว)

```bash
# ใน project ที่ต้องการใช้
cp -r "C:/Users/sanse/OneDrive/WORK/_KK/Projects/Agent Skill - Sub Agents & Agent Skills/SQT-Marketplace/plugins/software-development/." ".claude/"
```

โครงสร้างที่ได้:
```
your-project/
└── .claude/
    ├── agents/
    └── skills/      (รวมคำสั่ง)
```

### User level (ใช้ทุก project)

```bash
mkdir -p ~/.claude/agents ~/.claude/skills

# Windows (Git Bash)
cp -r "C:/Users/sanse/OneDrive/WORK/_KK/Projects/Agent Skill - Sub Agents & Agent Skills/SQT-Marketplace/plugins/software-development/agents/." ~/.claude/agents/
cp -r "C:/Users/sanse/OneDrive/WORK/_KK/Projects/Agent Skill - Sub Agents & Agent Skills/SQT-Marketplace/plugins/software-development/skills/." ~/.claude/skills/
```

**ข้อเสีย:** อัปเดตทีหลังต้อง copy ทับเอง · **ไม่มี hooks** → SuperUser ใช้ได้ แต่ไม่มี log และไม่แจ้งข้อความใน inbox (ดู [SKILL-LEVELS.md](SKILL-LEVELS.md))

---

## วิธีที่ 3: Git Repository (แชร์ทีม)

เหมาะกับ: แชร์ให้เพื่อนร่วมงาน, version control

### ขั้นตอน

**1. Push ขึ้น Git**

```bash
cd "SQT-Marketplace"
git init
git add .
git commit -m "feat: initial software company plugin"
git remote add origin https://github.com/sansernonline/SQT-Marketplace.git
git push -u origin main
```

**2. เพื่อนร่วมทีมติดตั้งด้วยคำสั่ง**

```
/plugin marketplace add sansernonline/SQT-Marketplace
/plugin install software-development@sqt-marketplace
```

**3. อัปเดต**

เมื่อมี version ใหม่:
```
/plugin marketplace update sqt-marketplace
/plugin update software-development@sqt-marketplace
```

---

## การตรวจสอบหลังติดตั้ง

### 1. ดู agents ที่มี
```
/agents
```

ควรเห็น 37 agents ของ software-development เช่น project-manager · business-analyst · solution-architect · system-analyst · developer · qa-tester · devops-engineer

### 2. ดู slash commands
```
/help
```

ควรเห็น 1 commands ของ software-development เช่น:
- /api-design

### 3. ทดลอง skill
พิมพ์:
```
ช่วยเขียน user story สำหรับ feature reset password หน่อย
```

Claude ควรเรียก skill `requirements-writing` มาใช้อัตโนมัติ

### 4. ตรวจ hooks
```
/hooks
```

ควรเห็น hook `superuser-hook.mjs` (อยู่ใน plugin `superuser` ซึ่งติดตั้งตามมาเองจาก `dependencies` · skill เอกสารออกแบบ สไลด์ รูปอยู่ใน `software-development` · ภาพ AI ใน `graphic-design` · ประชุมใน `personal-life` — ติดตั้ง plugin นั้นเพิ่มถ้าต้องการ) — รายการ event ดู [REFERENCE.md หัวข้อ Hooks](REFERENCE.md#hooks)

### 5. เปิด SuperUser ในโปรเจกต์

พูดว่า "ใช้ superuser" แล้วหัวหน้าทีมตั้งให้เอง หรือทำเอง:

```bash
mkdir -p .claude/superuser/log .claude/superuser/inbox/done
printf ".claude/superuser/log/
.claude/superuser/inbox/
.claude/superuser/learn/
" >> .gitignore
```

hook เขียน log เฉพาะโปรเจกต์ที่มี `.claude/superuser/` (หาขึ้นไปทางโฟลเดอร์แม่ได้ · โปรเจกต์เก่าที่มี `.superuser/` ยังใช้ได้) และไม่สร้างโฟลเดอร์นี้เอง — โฟลเดอร์อื่นไม่ถูกแตะ · `CONTEXT.md` `HISTORY.md` `IMPROVEMENTS.md` commit ได้ ส่วน `log/` `inbox/` `learn/` ไม่ commit

---

## การถอนการติดตั้ง

### Plugin (วิธีที่ 1 และ 3)
```
/plugin uninstall software-development
```

### Marketplace
```
/plugin marketplace remove sqt-marketplace
```

### Copy ตรงๆ (วิธีที่ 2)
ลบโฟลเดอร์ที่ copy ไป:
- `<project>/.claude/agents/`, `skills/`
- หรือ `~/.claude/agents/`, `skills/`

---

## Troubleshooting

### Plugin ไม่ขึ้นหลังติดตั้ง
- รีสตาร์ท Claude Code (ออกแล้วเปิดใหม่)
- ตรวจ `/plugin` ว่า status เป็น `enabled`

### Agent ไม่ถูกเรียก
- ตรวจ description ของ agent ว่าตรงกับงานที่ขอ
- ลองเรียกตรงๆ: `ใช้ agent business-analyst ช่วย...`

### Skill ไม่ทำงาน
- ตรวจว่า skill name ถูกต้อง: `/<skill-name>`
- ตรวจไฟล์ `SKILL.md` ว่า frontmatter ถูกต้อง

### "marketplace not found"
- ตรวจ path ของ marketplace ว่าถูกต้อง
- ตรวจไฟล์ `.claude-plugin/marketplace.json` มีอยู่

### Path บน Windows มีช่องว่าง
- ใส่ quotation marks รอบ path:
  ```
  /plugin marketplace add "C:/Users/sanse/OneDrive/WORK/_KK/Projects/Agent Skill - Sub Agents & Agent Skills/SQT-Marketplace"
  ```

---

## claude.ai — อัปโหลด zip ของแต่ละ plugin

`dist/claude-web/<plugin>.zip` คือ plugin ที่บีบอัดไว้ 1 ไฟล์ต่อ 1 plugin · **อัปโหลดเข้า claude.ai** แล้วใช้ skill ได้ใน Cowork และแชทบนเว็บหรือเดสก์ท็อปด้วย ไม่ใช่แค่ใน Claude Code

**`software-development.zip`:** 52 skills · 37 agents · 1 commands · `plugin.json` v4.28.5 · โฟลเดอร์หลักในไฟล์ zip ชื่อ `software-development/`

---

### 📤 อัปโหลด

1. เปิด **claude.ai บนเว็บ** (เมนูนี้ยังไม่มีในแอปเดสก์ท็อป)
2. **Customize → Plugins → `+`** → Upload custom plugin
3. เลือก `<plugin>.zip` ทีละไฟล์ · จำนวน skill ของทุก plugin ดูได้ใน `dist/README.md`

**ถ้าเคยอัปโหลดตัวเก่าไว้แล้ว** ต้องลบตัวเก่าออกก่อนแล้วอัปโหลดใหม่ ไม่งั้นจะยังได้ skill ชุดเดิม

**ถ้าไม่อยากอัปโหลดทีละตัวทุกครั้งที่มีรุ่นใหม่** ให้เพิ่ม marketplace แทน: **Customize → Plugins → Add marketplace** ใส่ `sansernonline/SQT-Marketplace` แล้วเปิด **Sync automatically** (จากแหล่ง: เอกสาร Claude ลิงก์ข้างล่าง ตรวจ 2026-12-30 · ยังไม่ได้ลองกับบัญชีจริง ถ้ามี plugin ไหนไม่ขึ้น ให้อัปโหลด zip ของตัวนั้น)

ข้อจำกัด: plugin ละไม่เกิน 200 MB และ 5,000 ไฟล์ ([เอกสาร Claude](https://claude.com/docs/cowork/guide/plugins) · ตรวจ 2026-12-23) · 1 marketplace เก็บได้ไม่เกิน 100 plugins

---

### ✅ ใช้ได้ที่ไหนบ้าง

| | skills | commands | agents | hooks |
|---|:---:|:---:|:---:|:---:|
| Cowork | ✅ | ✅ | ✅ | ❌ ไม่ทำงาน (อนุมาน) |
| แชทเว็บ / แท็บ Chat ในเดสก์ท็อป | ✅ | ✅ | ⛔ เทา | ⛔ เทา |

skill ทำงานทุกที่ · agent กับ hook จะเป็นสีเทา (ใช้ไม่ได้) ในหน้าแชทธรรมดา · ส่วนใน Cowork hook ไม่ทำงาน (เหตุผลอยู่ใต้ตารางเทียบใน [`SKILL-LEVELS.md`](SKILL-LEVELS.md#4--ตารางเทียบ-4-ระดับ))

---

### ให้ Cowork ได้กฎชุดเดียวกับ Claude Code

Claude Code ได้กฎส่วนตัวจาก `~/.claude/CLAUDE.md` และจาก hook ของ `superuser` แต่ Cowork น่าจะไม่ได้ทั้ง 2 ทาง (อนุมาน 2026-12-04) คำตอบของ Cowork จึงต่างจาก Claude Code แม้ใช้ skill รุ่นเดียวกัน ช่องที่ Cowork อ่านทุก session คือ Instructions for Claude ของบัญชี (จากแหล่ง: โค้ดของแอป Desktop 2026-12-04 · ยังไม่ได้ลองว่า Cowork ทำตามจริง ขั้น 3 ข้างล่างคือการลอง)

1. เปิดไฟล์ `scripts/install/CLAUDE.global.md` ใน repo แล้วคัดลอกทั้งไฟล์
2. เปิดหน้า **Settings** ของ Claude Desktop แล้ววางลงช่อง **Instructions for Claude** ถ้าช่องนั้นมีข้อความอยู่แล้ว ให้วางต่อท้าย
3. เปิดแชต Cowork ใหม่ แล้วถามว่า "เห็นหัวข้อ Open skills before you start ไหม" ถ้าได้ผล Cowork จะตอบว่าเห็นและยกตารางในหัวข้อนั้นมาให้ดูได้

**ข้อควรรู้**

- ช่องนี้เป็นค่าของบัญชี แชตบนเว็บและมือถือของบัญชีเดียวกันจึงน่าจะเห็นกฎชุดนี้ด้วย (อนุมาน)
- ด่านตรวจคำตอบก่อนจบมาจาก hook จึงยังทำงานไม่ได้ใน Cowork คำตอบจะใกล้ Claude Code ขึ้น แต่จะไม่เหมือนทุกอย่าง
- ไฟล์ยาวราว 10 KB และยังไม่รู้ว่าช่องนี้รับได้ยาวแค่ไหน (รอยืนยัน · ผู้ใช้: ลองวางแล้วดูว่าข้อความถูกตัดหรือไม่)

---

### 🔄 สร้าง zip ใหม่หลังแก้ skill

แก้ไฟล์ใน `plugins/software-development/` แล้วสำเนาที่อัปโหลดไว้จะ **ไม่อัปเดตตาม** ต้อง build ใหม่แล้วอัปโหลดทับ

```bash
node scripts/check/validate-marketplace.mjs   # ตรวจก่อนเสมอ
node scripts/build/build-targets.mjs          # สร้าง dist/ ทั้งหมด รวม zip นี้
```

สคริปต์สร้าง zip เอง ไม่ต้องมีคำสั่ง `zip` หรือ Python · ตั้ง path ในไฟล์เป็น `/` และโฟลเดอร์หลักเป็น `software-development/` ให้อัตโนมัติ
วันที่ของไฟล์ใน zip คงที่ · เนื้อหาไม่เปลี่ยน → zip ไม่เปลี่ยน → git ไม่เห็นเป็นไฟล์ที่ถูกแก้

---

### 🔗 ต่างจาก Claude Code อย่างไร

| | ไฟล์ zip นี้ (ระดับ account) | `/plugin install` (Claude Code) |
|---|---|---|
| ใช้ได้ที่ | Cowork + แชททุกช่องทาง | Claude Code เท่านั้น |
| แหล่งไฟล์ | สำเนาที่อัปโหลด | GitHub หรือ path ในเครื่อง |
| แก้ไฟล์แล้ว | zip ใหม่ + อัปโหลดทับ | `/reload-plugins` หรือ push |

ทั้งสองทางใช้ร่วมกันได้ — แต่ถ้าแก้ skill ต้องอัปเดตทั้งคู่

---

### หมายเหตุ

- `dist/` ถูก commit ขึ้น git ด้วย (zip ราว 3 MB) คนอื่นจึงดาวน์โหลดไปอัปโหลดได้เลยโดยไม่ต้องรันสคริปต์
- ใช้ได้กับ Claude เท่านั้น — LLM ตัวอื่นดู [OTHER-LLMS.md](#ใช้ชุดนี้กับ-llm-ตัวอื่น)

---

### ตัวย่อ

- **zip** — ไฟล์บีบอัดรูปแบบ ZIP
- **MB** — megabyte (เมกะไบต์)
- **KB** — kilobyte (กิโลไบต์)

---

## ใช้ชุดนี้กับ LLM ตัวอื่น

ต้นฉบับอยู่ที่ `plugins/` ในรูปแบบของ Claude แล้ว `scripts/build/build-targets.mjs` จะสร้าง `dist/` ให้ปลายทางแต่ละตัว
ถ้าจะแก้ ให้แก้ที่ `plugins/` แล้วรันสคริปต์ใหม่ ห้ามแก้ใน `dist/`

| ปลายทาง | โฟลเดอร์ | ได้อะไร | ไม่ได้อะไร |
|---|---|---|---|
| Claude Code | `plugins/` (ติดตั้งตาม [หัวข้อแรกของไฟล์นี้](#วิธีที่-1-local-marketplace-แนะนำสำหรับทดลอง)) | ครบทุกอย่าง | — |
| claude.ai (Cowork / แชทเว็บ) | `dist/claude-web/<plugin>.zip` (อัปโหลดตาม [หัวข้อนี้](#claudeai--อัปโหลด-zip-ของแต่ละ-plugin)) | plugin ทั้งตัว 1 ไฟล์ต่อ plugin | agent ในหน้าแชทธรรมดา · คลังไอคอน .zip |
| OpenAI Codex CLI | `dist/codex/<plugin>/` | skill · subagent · คำสั่งสำเร็จรูป (แปลงเป็น skill) | ส่วน `model:` ของ agent |
| Gemini CLI | `dist/gemini-cli/<plugin>/` | skill · subagent · slash command | ส่วน `tools:` `model:` ของ agent |
| Google Antigravity (IDE · CLI `agy`) | `dist/antigravity/<plugin>/` | skill · subagent · คำสั่งสำเร็จรูป (แปลงเป็น skill เรียกด้วย `/ชื่อ`) · `rules/AGENTS.md` เปิดตลอด | ส่วน `tools:` `model:` ของ agent · hook |
| Kimi Code CLI | `dist/kimi/<plugin>/` | skill · subagent · คำสั่งสำเร็จรูป (แปลงเป็น skill เรียกด้วย `/skill:ชื่อ`) | ส่วน `tools:` `model:` ของ agent |
| Hermes Agent | `dist/hermes/<plugin>/` | skill · คำสั่งสำเร็จรูปและบทบาท (แปลงเป็น skill เรียกด้วย `/ชื่อ` และ `/role-ชื่อ`) | subagent แบบไฟล์ (Hermes ไม่มี) · ส่วน `tools:` `model:` ของ agent |
| ChatGPT Custom GPT | `dist/chat-web/` | 1 บทบาทต่อ 1 GPT พร้อม skill ที่บทบาทนั้นใช้ | script ใน skill · slash command |
| Gemini บนเว็บ (skill แทน Gem) | `dist/chat-web/` | เหมือน Custom GPT · อัปทั้งโฟลเดอร์บทบาทเข้าแชตได้ | เหมือน Custom GPT |

> ข้อมูลรูปแบบไฟล์และขีดจำกัดตรวจจากเอกสารทางการเมื่อ 2026-10-01 · ยังไม่ได้ลองติดตั้งจริงกับทุกเครื่องมือ

---

### OpenAI Codex CLI

**แบบ plugin (แนะนำ)** Codex อ่าน marketplace เดียวกับ Claude Code ได้ จึงไม่ต้องคัดลอกไฟล์ ชื่อ skill มี plugin นำหน้า เช่น `superuser:human-writing` จึงไม่ชนกันเมื่อลงหลาย plugin

```bash
codex plugin marketplace add https://github.com/sansernonline/SQT-Marketplace.git --sparse .claude-plugin --sparse plugins
codex plugin add superuser@sqt-marketplace
codex plugin add software-development@sqt-marketplace
```

plugin อื่นใช้คำสั่งเดียวกัน · อัปเดตด้วย `node scripts/install/update-all-plugins.mjs --targets=codex` หรือทำเองด้วย `codex plugin marketplace upgrade sqt-marketplace` แล้วรัน `codex plugin add` ซ้ำ (คำสั่งนี้เปิด plugin ที่ปิดไว้กลับมาด้วย สคริปต์จึงข้ามตัวที่ปิด) · ต้องมี `--sparse` เพราะ Codex ให้เวลาดาวน์โหลดแค่ 30 วินาที ทั้ง repo โหลดไม่ทัน (เจอจริง 2026-12-24) · ถ้าเคยเพิ่มแบบไม่มี `--sparse` ให้รัน `codex plugin marketplace remove sqt-marketplace` ก่อน · ลองกับ codex-cli 0.163.0 เมื่อ 2026-12-24: โหลด skill ของ superuser 5.0.0 ครบทุกตัว · ยังไม่ได้ลองว่า agent และ hook ใน plugin ทำงานใน Codex หรือไม่

**แบบคัดลอกไฟล์** (ได้ subagent ด้วย) เลือกแบบใดแบบหนึ่ง ถ้าใช้ทั้ง 2 แบบ skill จะซ้ำกัน · คัดลอกเนื้อหาใน `dist/codex/<plugin>/` ไปไว้ที่รากโปรเจกต์ (ใช้เฉพาะโปรเจกต์นั้น) หรือที่ home (ใช้ทุกโปรเจกต์):

| ไฟล์ใน `dist/codex/<plugin>/` | ระดับโปรเจกต์ | ระดับผู้ใช้ |
|---|---|---|
| `.agents/skills/` | `<repo>/.agents/skills/` | `~/.agents/skills/` |
| `.codex/agents/` | `<repo>/.codex/agents/` | `~/.codex/agents/` |
| `AGENTS.md` | `<repo>/AGENTS.md` (ถ้ามีอยู่แล้วให้ต่อท้าย) | `~/.codex/AGENTS.md` |

- บาง skill มีชื่อซ้ำกันในหลาย plugin (`superuser` · `human-writing`) → 1 โปรเจกต์ใช้ชุดของ plugin เดียว หรือคัดลอกทีละ plugin แล้วเก็บ `superuser` ของ plugin งานหลักไว้
- เรียก skill หรือคำสั่งด้วย `$ชื่อ` เช่น `$code-review src/app.ts` หรือปล่อยให้ Codex เลือกเอง
- Codex จำกัดขนาด `AGENTS.md` รวมทุกไฟล์ไว้ที่ 32 KiB · ไฟล์ของชุดนี้ใช้ราว 18 KiB
- `AGENTS.md` (และ `GEMINI.md` ของ Gemini) ที่รากโปรเจกต์เป็นข้อยกเว้นของผังราก สร้างเฉพาะเมื่อใช้ Codex / Gemini จริง แล้วประกาศใน README ของโฟลเดอร์โค้ด
- แบบคัดลอกไฟล์ไม่มี hook ของเรา → ช่วงที่ใช้ Codex จะไม่มี log ใน `.claude/superuser/log/` · Codex อ่าน `AGENTS.md` ของโปรเจกต์ แล้วตามไปอ่าน `.claude/superuser/CONTEXT.md` · ก่อนจบงานให้สั่งมันเขียนหัวข้อ "รับงานต่อ" ใน `.claude/superuser/CONTEXT.md`

### Gemini CLI

`dist/gemini-cli/<plugin>/` เป็น extension 1 ตัวต่อ 1 plugin ติดตั้งได้ทั้งโฟลเดอร์:

```bash
gemini extensions install ./dist/gemini-cli/software-development
```

- คำสั่งเรียกด้วย `/ชื่อ` เช่น `/api-design การจองห้อง`
- skill และ subagent ถูกโหลดเองเมื่องานตรงกับคำอธิบาย
- Gemini ไม่รัน hook ของเรา → ช่วงที่ใช้ Gemini จะไม่มี log ใน `.claude/superuser/log/` · Gemini อ่าน `GEMINI.md` ของโปรเจกต์ แล้วตามไปอ่าน `.claude/superuser/CONTEXT.md` · ก่อนจบงานให้สั่งมันเขียนหัวข้อ "รับงานต่อ" ใน `.claude/superuser/CONTEXT.md`

> ⚠ Google ประกาศว่า Gemini CLI ถูกแทนด้วย Antigravity CLI ตั้งแต่ 18 มิถุนายน 2026 สำหรับผู้ใช้ระดับฟรีและ Google One
> ผู้ใช้ Antigravity ใช้ชุด `dist/antigravity/` ข้างล่าง · `agy plugin install` แปลง extension ของ Gemini CLI ให้ได้ด้วย แต่ชุดของ Antigravity แยก `superuser` ให้พอดีขนาดที่โหลดได้แล้ว

### Google Antigravity (IDE · CLI)

`dist/antigravity/<plugin>/` เป็น plugin 1 ตัวต่อ 1 plugin (`plugin.json`) ติดตั้งได้ทั้งโฟลเดอร์ ขั้นตอนข้างล่างลองครบทุกขั้นกับ agy 1.5.32 บน Windows เมื่อ 2026-12-21

**1. ตรวจก่อนติดตั้ง (ไม่บังคับ)** คำสั่งนี้อ่านอย่างเดียว ไม่ติดตั้งอะไร ถ้าผ่านจะขึ้น `✔ Validation passed`

```bash
agy plugin validate ./dist/antigravity/software-development --strict
```

**2. ติดตั้ง** รันที่รากของ repo ทีละบรรทัด (PowerShell 5.1 ไม่รับ `&&`) เลือกเฉพาะ plugin ที่ใช้ก็ได้ plugin จะไปอยู่ที่ `~/.gemini/config/plugins/sqt-<plugin>/` และใช้ได้ทั้งในโปรแกรม Antigravity และใน `agy`

```bash
agy plugin install ./dist/antigravity/superuser
agy plugin install ./dist/antigravity/software-development
agy plugin install ./dist/antigravity/e-commerce
agy plugin install ./dist/antigravity/graphic-design
agy plugin install ./dist/antigravity/personal-life
agy plugin install ./dist/antigravity/trading-finance
```

**3. ดูว่าติดตั้งแล้ว** `agy plugin list` ต้องเห็น `sqt-<plugin> (enabled, <รุ่น>)` พร้อมจำนวน skill และ agent ส่วน `agy agents` แสดงชื่อ agent ทั้งหมด (6 plugin รวมกันได้ 70 ชื่อ)

**4. ใช้งาน**
- ในโปรแกรม Antigravity พิมพ์งานตามปกติ skill จะถูกโหลดเองเมื่องานตรงกับคำอธิบาย ส่วน `rules/AGENTS.md` ถูกโหลดทุกครั้ง และคำสั่งสำเร็จรูปเรียกด้วย `/ชื่อ`
- ให้ agent ของ plugin ทำงานทั้งรอบ: `agy --agent brainstormer` (หรือชื่ออื่นจาก `agy agents`)
- สั่งครั้งเดียวจาก terminal ด้วย `agy -p "<งาน>"` โหมดนี้ขอสิทธิ์อ่านไฟล์ไม่ได้ จึงต้องให้สิทธิ์อ่านเฉพาะรอบนั้นด้วย `--settings` ซึ่งไม่ถูกบันทึกลงการตั้งค่า:

```bash
agy -p "เปิด skill human-writing แล้วสรุปกฎเรื่องอีโมจิใน 1 บรรทัด" --settings "{\"permissions\":{\"allow\":[\"read_file(**)\",\"list_dir(**)\",\"grep_search(**)\"]}}"
```

**5. อัปเดตเป็นรุ่นใหม่** ถ้าโปรแกรม Antigravity เปิดอยู่ การ `install` ทับของเดิมจะล้มด้วย `Access is denied` ให้ถอนก่อนแล้วค่อยติดตั้ง ทั้ง 2 คำสั่งทำได้โดยไม่ต้องปิดโปรแกรม

```bash
agy plugin uninstall sqt-superuser
agy plugin install ./dist/antigravity/superuser
```

**6. ถอนออก** `agy plugin uninstall sqt-<plugin>` · ถ้าเห็นโฟลเดอร์ `.install-<ตัวเลข>` ค้างใน `~/.gemini/config/plugins/` แปลว่าเป็นเศษจากการติดตั้งที่ล้ม ลบทิ้งได้

**ผลที่ลองแล้ว (2026-12-21)**
- agent อ่าน `human-writing` จาก `sqt-e-commerce` แล้วยกกฎเรื่องอีโมจิมาได้ถูก
- `agy --agent brainstormer` ตอบบทบาทตรงกับไฟล์ agent ของ superuser
- skill และ agent กลางอยู่ในทุก plugin แต่ agent รายงานว่าเห็น `human-writing` จาก plugin แค่ชุดเดียว จึงน่าจะเลือกชุดเดียว (อนุมาน · ยังไม่ได้ตรวจว่าเลือกจาก plugin ไหน)

**ข้อจำกัด**
- Antigravity โหลดเนื้อ `SKILL.md` ได้ไม่เกิน 24,000 ไบต์ · `superuser` ของ plugin สาขายาวกว่านั้น ชุดนี้จึงแยกส่วนสาขาไปไว้ `skills/superuser/BRANCH.md` และบรรทัดแรกของ `SKILL.md` สั่งให้อ่านต่อ
- Antigravity ไม่รัน hook ของเรา → ช่วงที่ใช้ Antigravity จะไม่มี log ใน `.claude/superuser/log/` · ก่อนจบงานให้สั่งมันเขียนหัวข้อ "รับงานต่อ" ใน `.claude/superuser/CONTEXT.md` เอง
- แหล่ง (อ่าน 2026-12-20): [Build plugins](https://antigravity.google/docs/build-plugins) · [Skills](https://antigravity.google/docs/skills) · [Subagents](https://antigravity.google/docs/subagents) · [Rules](https://antigravity.google/docs/rules-workflows)

### Kimi desktop (Windows)

ปิดแอปก่อน แล้วรัน:

```bash
node scripts/install/update-all-plugins.mjs --targets=kimi-desktop --install-missing
```

สคริปต์แตกตัวติดตั้งที่มากับแอป (ราว 70 MB) ไว้ชั่วคราว ลง plugin จาก `dist/kimi/` แล้วลบทิ้ง · ลองลงจริงบน Windows 2026-12-24 ครบ 6 plugin · ยังไม่ได้ลองเปิดแชตใช้งานหลังลง และยังไม่รองรับ macOS

### Kimi Code CLI

`dist/kimi/<plugin>/` เป็น plugin 1 ตัวต่อ 1 plugin (`kimi.plugin.json`) · ติดตั้งจาก terminal ด้วย `kimi plugin install ./dist/kimi/software-development` (หรือให้ `scripts\update-plugins.cmd` รันให้อัตโนมัติ) หรือในหน้าจอ Kimi พิมพ์:

```text
/plugins install ./dist/kimi/software-development
```

- คำสั่งสำเร็จรูปเรียกด้วย `/skill:ชื่อ` เช่น `/skill:code-review src/app.ts`
- skill และ subagent ถูกโหลดเองเมื่องานตรงกับคำอธิบาย · `KIMI.md` ถูกต่อท้าย system prompt ตอนเปิด plugin
- Kimi ไม่รัน hook ของเรา → ช่วงที่ใช้ Kimi จะไม่มี log ใน `.claude/superuser/log/` · ก่อนจบงานให้สั่งมันเขียนหัวข้อ "รับงานต่อ" ใน `.claude/superuser/CONTEXT.md`
- ตัวเนื้อ agent ถูกแปลงเป็น template (`${ชื่อ}`) → `technical-writer` มี `${token}` ในตัวอย่างโค้ด ยังไม่ได้ลองว่า Kimi แสดงผลถูกไหม (รอยืนยัน)

> รูปแบบไฟล์ตรวจจากเอกสารทางการของ Kimi Code CLI เมื่อ 2026-10-10 · ยังไม่ได้ลองติดตั้งจริง

### Hermes Agent

ลงทุก plugin (หรือระบุชื่อ plugin ต่อท้าย) แล้วพิมพ์ `/reload-skills` ในหน้าจอ Hermes · อัปเดตด้วยคำสั่งเดิม หรือ `node scripts/install/update-all-plugins.mjs --targets=hermes` ซึ่งลงใหม่เฉพาะเมื่อมีรุ่นใหม่:

```bash
node scripts/install/install-hermes.mjs
```

สคริปต์รวม skill เป็นโฟลเดอร์เดียวที่ `<บ้านของ Hermes>/skills/sqt-marketplace` ชื่อละ 1 ตัว เพราะ Hermes v0.23.1 ปิด skill ที่ชื่อซ้ำกันใน `external_dirs` ทุกตัว และทุก plugin มี skill กลางชุดเดียวกันติดมาด้วย (ลองจริง 2026-12-24: ใส่ 6 path แล้ว `superuser` กับ `human-writing` หายไป · ลงด้วยสคริปต์ได้ครบ 196 ตัว)

- รันซ้ำแล้วโฟลเดอร์นี้ถูกแทนทั้งชุด · skill ที่คุณหรือ Hermes เพิ่มหรือแก้ในนั้นถูกสำรองไว้ที่ `<บ้านของ Hermes>/sqt-marketplace-backup/` ก่อน
- บ้านของ Hermes คือ `%LOCALAPPDATA%\hermes` บน Windows และ `~/.hermes` บน macOS/Linux · อยู่ที่อื่นให้ตั้ง `HERMES_HOME`

ถ้าใช้ **plugin เดียว** ใส่ path ไว้ใน `config.yaml` ในบ้านของ Hermes แทนได้:

```yaml
skills:
  external_dirs:
    - C:/path/to/SQT-Marketplace/dist/hermes/software-development/skills
```

- skill ทุกตัวเรียกเป็นคำสั่งได้ด้วย `/ชื่อ` · บทบาท (agent) เรียกด้วย `/role-ชื่อ` เช่น `/role-reviewer` เพราะ Hermes ไม่มีไฟล์ subagent
- อย่าคัดไปไว้ใน `.hermes/skills` ของโปรเจกต์ ตัวสแกนความปลอดภัยของ Hermes จะกัก skill `superuser` (อ่านรายการคำสั่งที่ด่าน guard ห้ามว่าเป็นคำสั่งอันตราย และนับไฟล์เกิน 50) · `external_dirs` ไม่ผ่านตัวสแกนนี้
- `HERMES.md` เป็นบริบทของโปรเจกต์ คัดไปรากโปรเจกต์ถ้าต้องการ · Hermes อ่านไฟล์บริบทได้ทีละไฟล์ (`.hermes.md` หรือ `HERMES.md` → `AGENTS.override.md` → `AGENTS.md` → `CLAUDE.md`) ถ้าโปรเจกต์มี `AGENTS.md` อยู่แล้ว ไฟล์ `HERMES.md` จะถูกอ่านแทน
- Hermes ไม่รัน hook ของเรา → ช่วงที่ใช้ Hermes จะไม่มี log ใน `.claude/superuser/log/`

> รูปแบบตรวจจากเอกสารทางการ hermes-agent.nousresearch.com เมื่อ 2026-11-15 · ลองกับ Hermes v0.23.1 ในเครื่อง: ชุด e-commerce โหลดได้ 84 จาก 85 skill (ตัวที่ไม่ขึ้นคือ `superuser` ตอนวางในโปรเจกต์ ตามข้อบน) · ลองแบบ `external_dirs` กับ Hermes v0.23.1 จริงเมื่อ 2026-11-18: ชุด software-development โหลดได้ครบ 192 skill รวม `superuser` และ `role-*` 42 ตัว (`hermes skills list` · `hermes doctor` ไม่มี error) · ยังไม่ได้ลองเรียก skill ในหน้าแชต

### รุ่น lite สำหรับโมเดลเล็ก

ทุก plugin มีรุ่น `-lite` ใน `dist/lite/` (ต้นฉบับอยู่ `plugins-lite/`) สำหรับโมเดลที่รันในเครื่อง (ราว 4B–9B ใน LM Studio หรือ Ollama) · ข้างในแบ่งตามเครื่องมือเหมือน `dist/` ติดตั้งด้วยวิธีเดียวกับตัวเต็ม แค่เปลี่ยนที่อยู่ เช่น `gemini extensions install ./dist/lite/gemini-cli/superuser-lite`

| | ตัวเต็ม | รุ่น lite |
|---|---|---|
| ใช้กับ | Claude, Codex, Gemini และโมเดลใหญ่ | โมเดลราว 4B–9B |
| จำนวน skill | ครบทุกตัว | 10 ตัวต่อ plugin |
| งานคำนวณ | โมเดลเลือกเองว่าจะเรียกสคริปต์ไหน | การ์ดบอกคำสั่งเดียวที่ต้องรัน |
| agent, hook, ด่านตรวจ | มี | ไม่มี |

ลงใน Hermes โดยแยก profile เพื่อไม่ให้ปนกับตัวเต็มที่ใช้กับโมเดลใหญ่ เลือก `superuser-lite` กับสาขาที่ใช้อีก 1 ตัว:

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite e-commerce-lite
```

- สคริปต์ไม่ยอมลงรุ่น lite ปนกับตัวเต็ม ถ้าต้องการแทนที่ชุดเดิมใน profile นั้น เติม `--replace`
- อัปเดตด้วยคำสั่งเดิมหลัง `git pull` · `update-all-plugins.mjs` อัปเดตเฉพาะ profile หลัก หรือ profile ที่ `HERMES_HOME` ชี้ไป
- Hermes ไม่ยอมเริ่มถ้าโมเดลมี context ต่ำกว่า 64,000 token (อ่านจากโค้ด Hermes ในเครื่อง 2026-12-29) ถ้าใช้ LM Studio และเครื่องไม่พอ ให้ตั้ง `model.provider: lmstudio` และ `model.context_length` ใน `config.yaml` เป็นค่าที่โหลดจริง Hermes จะยอมให้ต่ำกว่านั้นได้ (ลองที่ 16,384 แล้วเริ่มได้ · ตั้ง provider เป็น `custom` ไม่ยอมเริ่ม)
- ใส่กฎ 4 ข้อนี้ใน `SOUL.md` ของ profile (`~/.hermes/profiles/small/SOUL.md` · Windows อยู่ใต้ `%LOCALAPPDATA%\hermes\profiles\small\`) เพื่อให้โมเดลเล็กเปิด skill ก่อนตอบและไม่คิดเลขเอง:

```text
1. Before you answer, look at the skill list. If one skill fits the question, call skill_view with its name first. Then follow its steps.
2. When the skill gives a command, copy it exactly, change only the values, and run it with the terminal tool. Answer with the numbers the command printed. Never calculate yourself.
3. Answer in the language of the user. Thai question: answer in Thai only. Never write Chinese.
4. Give the answer only, not the steps of the skill. Code, text or a file the user asked for is the answer: show all of it.
```

- Claude Code: `claude plugin install e-commerce-lite@sqt-marketplace`
- อัปเดต: สคริปต์อัปเดตของ repo อัปเดตรุ่น lite ให้เฉพาะ Hermes · Codex, Gemini CLI, Antigravity และ Kimi ต้องติดตั้งซ้ำเองหลังดึงโค้ดใหม่

**ผลวัดใน LM Studio** (2026-12-30 · context 8,192 · temperature 0 · ข้อละ 1 รอบ)

| วัดอะไร | โมเดล | ไม่มี skill | รุ่น lite ครั้งแรกที่เจอคำถาม | รุ่น lite หลังแก้การ์ด |
|---|---|---|---|---|
| คำนวณถูก ชุดใหม่ 20 ข้อ | Qwen2.5 7B | 8 | 14 | 19 |
| คำนวณถูก ชุดใหม่ 20 ข้อ | Qwen3 4B | 7 | ไม่ได้วัด | 19 |
| คำนวณถูก ชุดก่อนหน้า 24 ข้อ | Qwen2.5 7B | 4 | 15 | 22 |
| คำตอบแบบข้อความ ชุดใหม่ 40 ข้อ | Qwen2.5 7B | 24 | 27 | 28 |
| คำตอบแบบข้อความ ชุดใหม่ 40 ข้อ | Qwen3 4B | ไม่ได้วัด | ไม่ได้วัด | 25 |
| เลือก skill จาก 1 plugin 60 ข้อ | Qwen2.5 7B | ไม่เกี่ยว | 57 | 60 |
| เลือก skill จาก 1 plugin 60 ข้อ | Qwen3 4B | ไม่เกี่ยว | ไม่ได้วัด | 58 |
| เลือก skill เมื่อลงคู่กับ `superuser-lite` 50 ข้อ | Qwen2.5 7B | ไม่เกี่ยว | 47 | 48 |
| เลือก skill เมื่อลงคู่กับ `superuser-lite` 50 ข้อ | Qwen3 4B | ไม่เกี่ยว | ไม่ได้วัด | 45 |

**วัดซ้ำรุ่น 1.1.2 เทียบ 1.1.1** (2026-12-31 · Qwen2.5 7B · context 8,192 · ข้อละ 1 รอบ · เครื่องคำนวณ 20 ตัว ตัวละ 2 ข้อ · หลายข้อถามสองคำตอบและมีรายละเอียดหลอก)

| ชุดคำถาม | รุ่น 1.1.1 | รุ่น 1.1.2 |
|---|---|---|
| 40 ข้อที่ใช้หาจุดอ่อนแล้วแก้การ์ดตาม | 32 | 37 |
| 40 ข้อใหม่ เขียนโดย agent ที่ไม่เห็นการ์ด ถามครั้งแรก | 22 | 26 |

- หลังวัดชุดใหม่ยังแก้การ์ดอีก 3 ใบ (`choose-option` `import-cost` `stock-ratios`) ตัวเลขในตารางเป็นของก่อนแก้ · ถามซ้ำ 23 ข้อของ 3 ใบนี้ ถูกเพิ่มจาก 16 เป็น 18 (เป็นคำถามที่เคยเห็นแล้ว)
- ตัวเลขที่ควรเชื่อคือชุดใหม่: โมเดลขนาด 7B ตอบถูกราว 2 ใน 3 เมื่อคำถามมีหลายเงื่อนไข ให้เทียบค่าที่มันใส่กับที่พิมพ์ไปก่อนใช้เลข
- คำถามใหม่ที่ไม่เคยเจอน่าจะได้ใกล้ช่อง "ครั้งแรก" มากกว่าช่อง "หลังแก้การ์ด" ให้ดูตัวเลขสำคัญซ้ำเอง
- งานเขียนได้ประโยชน์จากรุ่น lite น้อย ส่วนงานคำนวณได้ประโยชน์มาก · คำตอบแบบข้อความของ Qwen2.5 7B มีภาษาจีนปน 4 จาก 40 ข้อ
- การ์ดเตรียมพบหมอไม่ใช่เครื่องคัดกรองอาการ จากอาการฉุกเฉิน 14 ข้อที่ใช้ปรับการ์ด Qwen2.5 7B บอกให้โทร 1669 ทันที 13 ข้อ Qwen3 4B บอก 12 ถึง 14 ข้อ (แก้ถ้อยคำในการ์ดเล็กน้อยก็เปลี่ยน) ถ้าอาการน่าห่วงให้โทร 1669 เลย ไม่ต้องรอถามโมเดล
- **ในแชทของ Hermes อย่าใช้โมเดลขนาด 7B กับเลขที่ต้องเอาไปใช้จริง** วัดซ้ำหลังแก้การ์ดด้วย Qwen2.5 7B (2026-12-31 · context 16,384 · ข้อละ 1 รอบ) ระบุ skill ให้ด้วย `-s` ใช้ได้ 7 จาก 13 ข้อ ปล่อยให้เลือก skill เองใช้ได้ 1 จาก 6 ข้อ ที่ผิดส่วนใหญ่เพราะโมเดลไม่รันสคริปต์ และมี 1 ข้อที่แต่งผลของสคริปต์ขึ้นมาเอง (ตอบเงินเดือนสุทธิ 25,694.67 ทั้งที่สคริปต์ให้ 27,060.42) การ์ดแก้เรื่องนี้ไม่ได้ ถ้าจะให้คิดเลขใน Hermes ให้ใช้โมเดลที่ใหญ่กว่านี้ หรือรันสคริปต์ในการ์ดแล้วเทียบเลขเอง

**วัดการ์ด 26 ใบที่แก้เมื่อ 2027-01-01** (Qwen2.5 7B · context 8,192 · temperature 0 · ข้อละ 1 รอบ · agent ให้คะแนนโดยไม่รู้ว่าเป็นการ์ดรุ่นไหน · ผ่านเมื่อตอบครบทุกจุดที่ต้องมี)

| ชุดคำถาม | การ์ดก่อนแก้ | การ์ดล่าสุด |
|---|---|---|
| 26 ข้อใหม่ ไม่ได้ใช้ปรับการ์ด | 2 | 6 |
| 26 ข้อที่ถามตรงจุดที่แก้ (ใช้ปรับการ์ดแล้ว) | 0 | 6 |
| 26 ข้อทั่วไป (ใช้ปรับการ์ดแล้ว) | 6 | 11 |

- การ์ดล่าสุดวัดคู่กับกฎข้อ 4 แบบใหม่ ส่วนการ์ดก่อนแก้ใช้กฎเดิม คะแนนที่เพิ่มจึงมาจากทั้งการ์ดและกฎ · หลังวัดยังแก้ตามผู้ตรวจอีก 5 ใบ (`position-size` `net-salary` `selling-price` `income-tax` `write-tests`)
- เทียบกับตารางข้างบนไม่ได้ เพราะคำถามยากกว่า ให้คะแนนเข้มกว่า และไม่มีการ์ดที่ไม่ได้แก้อยู่ในชุดนี้
- **โมเดลขนาดนี้ใช้เป็นร่างแรกเท่านั้น** ข้อใหม่ผ่านไม่ถึง 1 ใน 4 · จุดที่ยังพลาดซ้ำ: รวมเลขจาก CSV เอง · แก้ไฟล์ซับ · เขียน test ให้รันได้ · ตัดคำโฆษณาต้องห้าม · ไม่เตือนเรื่องไฟล์ลับก่อน commit
- ข้อที่ต้องใช้สคริปต์ 6 ใบ การวัดนี้บังคับให้คำตอบแรกเป็นคำสั่ง ถ้าปล่อยให้เลือกเอง โมเดลข้ามสคริปต์แล้วแต่งเลข 4 จาก 12 ข้อ (วัดกับการ์ดรุ่นก่อนหน้า) ดูให้แน่ว่ามีการรันคำสั่งจริงก่อนใช้เลข

### ChatGPT Custom GPT และ Gemini บนเว็บ

1 โฟลเดอร์ `dist/chat-web/<plugin>/<role>/` = 1 บทบาท มี `instructions.md` กับ `knowledge/` รวมไม่เกิน 10 ไฟล์

**Gemini บนเว็บ** (Google กำลังเลิก Gem และเปลี่ยนเป็น skill ตั้งแต่พฤศจิกายน 2026 สำหรับบัญชีส่วนตัว · ยังไม่ได้ลองกับบัญชีจริง)

- อัปทั้งโฟลเดอร์ใช้ในแชตเดียว: Add files → More Uploads → Import Code → Upload folder แล้วเลือกโฟลเดอร์บทบาท เช่น `dist/chat-web/software-development/developer/` จากนั้นพิมพ์ว่า "ทำตาม instructions.md ตลอดแชตนี้"
- ใช้ซ้ำทุกแชต: สร้าง skill ใหม่ ใช้เนื้อหา `instructions.md` เป็นคำสั่ง แล้วเพิ่มทุกไฟล์ใน `knowledge/` (ไฟล์รวมไม่เกิน 100 MB ต่อ skill · ไฟล์จาก Google Drive อัปเดตให้ skill เอง)

**ChatGPT Custom GPT**

1. สร้าง GPT ใหม่ ตั้งชื่อตามบทบาท
2. วาง `instructions.md` ในช่อง Instructions
3. อัปโหลดทุกไฟล์ใน `knowledge/`

ขีดจำกัดที่สคริปต์ใช้: Instructions ไม่เกิน 8,000 ตัวอักษร (Custom GPT) และไฟล์ความรู้ไม่เกิน 9 ไฟล์ แม้ GPT จะรับได้ 20 ไฟล์ก็ตาม
ที่ตั้ง 9 ก็เพื่อให้ทั้งโฟลเดอร์มีไม่เกิน 10 ไฟล์ เพราะ Gemini นับไฟล์ในโฟลเดอร์ที่อัปโหลดรวมกับเพดาน 10 ไฟล์ต่อข้อความ ([Google](https://support.google.com/gemini/answer/14903178) อ่าน 2026-12-16)
บทบาทที่ยาวเกินจะถูกย้ายไป `knowledge/00-role.md` และช่อง Instructions จะเหลือแค่คำสั่งให้ไปอ่านไฟล์นั้น

---

### ชุด prompt (`prompt/`)

ใช้ได้เลยไม่ต้องแปลง · prompt เป็นข้อความธรรมดาที่เรียก agent และ skill ด้วยชื่อ และชื่อเหล่านั้นมีอยู่ใน `dist/` ทุกชุด

| ปลายทาง | ใช้ได้ไหม | หมายเหตุ |
|---|---|---|
| Claude Code · Codex CLI · Gemini CLI | ✅ | วางทั้งไฟล์ที่รากโฟลเดอร์โปรเจกต์ตาม [prompt/README.md](../prompt/README.md) |
| ChatGPT · Gemini บนเว็บ | ❌ เกือบทั้งหมด | prompt ต้องอ่านและเขียนไฟล์ในโปรเจกต์ รัน test และใช้ git · หน้าเว็บทำไม่ได้ |

ส่วนที่มีเฉพาะ Claude:

- `/loop` ใน `docs/AGENT-LOOP.md` (ฉบับ 11 ของ `new-project-prompt.md`) · เครื่องมืออื่นไม่มีคำสั่งนี้ → วาง prompt ทีละรอบในหน้าต่างใหม่แทน
- `anthropic-skills:docx` / `anthropic-skills:pdf` ในฉบับ 14 · เครื่องมืออื่นไม่มี 2 ตัวนี้ → ใช้ `document-design` อย่างเดียว และเครื่องต้องรัน Python ได้
