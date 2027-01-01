# SQT Marketplace — Software Development Plugin Suite

Marketplace สำหรับ Claude Code · **6 plugins** — ทีมพัฒนาซอฟต์แวร์ (รวม reverse engineering) + ชุดใช้ในชีวิตประจำวันและธุรกิจ เลือกติดตั้งตามงาน

🔗 [sansernonline/SQT-Marketplace](https://github.com/sansernonline/SQT-Marketplace)

**รวม 70 agents · 131 skills · 7 commands** — ตั้งแต่บริษัทซอฟต์แวร์ครบวงจร ไปจนถึงเทรดหุ้น งานไทย ซื้อขายออนไลน์ ชีวิตประจำวัน งานครีเอทีฟ และ reverse engineer

---

## ⚙️ ค่าตั้งระดับเครื่อง และสคริปต์ — `scripts/`

ปลั๊กอินผูกกับบัญชี ย้ายเครื่องแล้วตามไปเอง · แต่ `~/.claude/CLAUDE.md` (กฎประจำตัว) เป็นไฟล์บนเครื่อง ย้ายเครื่องต้องติดตั้งใหม่ทุกครั้ง

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install/install-global-rules.ps1   # Windows
bash scripts/install/install-global-rules.sh                                         # macOS / Linux
scripts\build-dist.cmd                                                       # ตรวจ → ซิงก์เอกสาร → สร้าง dist/ ในคำสั่งเดียว
scripts\update-plugins.cmd                                                   # อัปเดตปลั๊กอินทุกเครื่องมือ (Claude · Antigravity · Gemini · Kimi · Codex · Hermes · ChatGPT)
```

ต้นฉบับกฎอยู่ที่ `scripts/install/CLAUDE.global.md` — แก้ที่นั่นที่เดียว แล้วรันสคริปต์ติดตั้งใหม่
สคริปต์ทั้งหมดและวิธีใช้ → [`scripts/README.md`](scripts/README.md)

---

## 📦 Plugins

| Plugin | Agents | Skills | Commands | สำหรับ |
|--------|:-----:|:------:|:--------:|--------|
| **`superuser`** | 4 | 15 | 6 | หัวหน้างานกลาง — จัดขนาด ใบสั่งงาน 5 ข้อ แจกลูกทีม ตรวจซ้ำจนผ่าน วัด token · ใช้เดี่ยวได้ หรือเป็นแกนให้ plugin อื่น ([ADAPT.md](plugins/superuser/ADAPT.md)) |
| **`software-development`** | 37 | 52 | 1 | บริษัทซอฟต์แวร์ครบทุกสาขา |
| **`trading-finance`** | 5 | 16 | 0 | เทรดหุ้น การเงินส่วนตัว ภาษีและลดหย่อน เกษียณ หนี้ ประกัน |
| **`personal-life`** | 9 | 17 | 0 | ชีวิตประจำวันตัวเดียวครบ 5 หมวด — จัดการชีวิต (ประชุม เอกสาร ค่าสมาชิก ความปลอดภัยบัญชี) · บ้านและครอบครัว (บิล รถ ลูก ผู้สูงอายุ สัตว์เลี้ยง) · สุขภาพ (จัดระเบียบ ไม่วินิจฉัย) · อาชีพ (เรซูเม่ สัมภาษณ์ เงินเดือน) · เรียนรู้ (เรียนเทคโนโลยี paper ใบรับรอง side project วิทยานิพนธ์ — รวม `dev-learning` เดิม) |
| **`e-commerce`** | 9 | 15 | 0 | ซื้อขายออนไลน์ทั้งสองฝั่งและงานหลังบ้านบริษัทไทย — ขาย: Shopee · Lazada · TikTok Shop · LINE · ไลฟ์ · สต็อก · ซื้อ: เทียบก่อนซื้อ ประกัน ร้องเรียน สคบ. ขอคืนเงิน · หลังบ้าน: LINE OA · เอกสาร · ภาษี · เงินเดือน · กฎหมายแรงงาน · PDPA · พร้อมเพย์ (รวม `online-seller` · `consumer-rights` · `thai-workplace` เดิม) |
| **`graphic-design`** | 6 | 16 | 0 | งานครีเอทีฟ: แบรนด์, ภาพ/วิดีโอ AI, โซเชียล |

**ส่วนเสริม (ติดตั้งแยก ไม่นับรวมข้างบน):** [`weekly-lessons`](extension/weekly-lessons/README.md) สรุปบทเรียนสัปดาห์ละครั้ง · `claude plugin install weekly-lessons@sqt-marketplace`

**รุ่น lite สำหรับโมเดลเล็กในเครื่อง (ติดตั้งแยก ไม่นับรวมข้างบน):** [`superuser-lite`](plugins-lite/superuser-lite/README.md) · [`software-development-lite`](plugins-lite/software-development-lite/README.md) · [`e-commerce-lite`](plugins-lite/e-commerce-lite/README.md) · [`trading-finance-lite`](plugins-lite/trading-finance-lite/README.md) · [`personal-life-lite`](plugins-lite/personal-life-lite/README.md) · [`graphic-design-lite`](plugins-lite/graphic-design-lite/README.md) ใช้แทนตัวเต็มกับโมเดลราว 4B–9B ([วิธีเลือกและติดตั้ง](docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก))

> ตัวเลขภาษี กฎหมาย และอัตราต่าง ๆ ตรวจกับแหล่งทางการแล้วเมื่อ 6 ต.ค. 2569 · ตัวเลขที่ยังไม่ยืนยันมีป้าย (รอยืนยัน) · spec ดูที่ [docs/PLUGINS.md#️-roadmap--plugin-ชีวิตประจำวัน](docs/PLUGINS.md#️-roadmap--plugin-ชีวิตประจำวัน)
> ตั้งแต่ v2.0.0 สาขาเฉพาะทาง (fintech · AI · healthcare · e-commerce · game · IoT · security operations · SaaS · devtools · mobile · web3 · legal · insurance) รวมอยู่ใน software-development ตัวเดียว · ตารางว่าอะไรย้ายไปไหนอยู่ที่ [docs/PLUGINS.md](docs/PLUGINS.md)

---

## ⚡ Install

**มี 2 ทาง เลือกตามสิ่งที่จะทำ** · 2 ทางนี้ต่างกันที่ Claude Code อ่านไฟล์จากที่ไหน

| | ทาง ก · ใช้งาน | ทาง ข · พัฒนาต่อ |
|---|---|---|
| เพิ่มด้วย | `sansernonline/SQT-Marketplace` | path ของโฟลเดอร์นี้ |
| อ่านจาก | สำเนาที่ดาวน์โหลดมา | **โฟลเดอร์นี้โดยตรง** |
| แก้ `SKILL.md` แล้ว | commit → push → `/plugin marketplace update` | `/reload-plugins` เห็นผลทันที |

> ⚠️ อย่าเพิ่มทั้ง 2 ทางพร้อมกัน · ถ้าเพิ่มทั้งคู่ ตัวที่ทำงานคือสำเนาจาก GitHub แก้ไฟล์ในโฟลเดอร์นี้แล้วจะไม่เห็นผล
> พิมพ์ `/plugin` ดูว่าตอนนี้มาจากไหน

### ทาง ก · ใช้งาน

```
/plugin marketplace add sansernonline/SQT-Marketplace
/plugin install software-development@sqt-marketplace
```

ทุก plugin ใช้ของกลางจาก `superuser` (แกนหัวหน้าทีม · skill `human-writing` · `ground-rules/simplify` · เอกสารหลัก `design-gate/polished-document-style` · `workspace-rules/document-naming` · agent `reviewer` · hook) · ติดตั้ง plugin ไหน Claude Code ติดตั้ง `superuser` ให้เองจาก `dependencies` · skill เอกสารออกแบบ สไลด์ รูปอยู่ใน `software-development` · ภาพ AI ใน `graphic-design` · ประชุม ใน `personal-life` · zip สำหรับ claude.ai มีของกลางอยู่ในตัวแล้ว

เคยติดตั้ง plugin สาขาของรุ่นก่อน v2.0.0 → ถอดออก (`/plugin uninstall software-development-<สาขา>`) เพราะรวมอยู่ในตัวหลักแล้ว

### ทาง ข · พัฒนาต่อ

```powershell
.\scripts\install\install-marketplace.ps1
```

สคริปต์อ่านรายชื่อ plugin จาก `marketplace.json` เอง · ตรวจไฟล์ด้วย validator ก่อนติดตั้ง · รันซ้ำได้ไม่เสียหาย
รายละเอียดใน [scripts/README.md](scripts/README.md)

ตอนติดตั้ง ระบบจะถามขอบเขต (scope) → **เลือก user** เพื่อใช้ได้ทุกโปรเจกต์บนเครื่องนี้

**แล้วรีสตาร์ท Claude Code ทั้งสองทาง**

---

## 🔄 อัปเดตหลังแก้ไฟล์

### อัปเดตปลั๊กอินทุกเครื่องมือด้วยสคริปต์เดียว

หลัง `git pull` หรือหลังแก้ไฟล์ใน `plugins/` รันสคริปต์จากรากของรีโปเพื่ออัปเดตปลั๊กอินให้ทุกเครื่องมือพร้อมกัน (ถ้ารุ่นใน `dist/` ยังเก่ากว่า `plugins/` สคริปต์จะสร้าง `dist/` ใหม่ให้อัตโนมัติก่อนอัปเดต):

```powershell
# Windows (ดับเบิลคลิกไฟล์ scripts\update-plugins.cmd ได้เลย หรือรันใน terminal)
scripts\update-plugins.cmd --dry-run                                                  # ดูก่อนว่าตัวไหนจะถูกอัปเดตบ้าง (ยังไม่แก้เครื่อง)
scripts\update-plugins.cmd                                                            # อัปเดตทุกเครื่องมือที่ติดตั้งไว้ในเครื่องนี้
scripts\update-plugins.cmd --install-missing                                          # ติดตั้งปลั๊กอินที่ยังไม่มีในเครื่องเพิ่มให้ครบทั้ง 6 ตัว
scripts\update-plugins.cmd --targets=claude-cli,claude-desktop,antigravity,gemini,kimi,codex,hermes,chatgpt
scripts\update-plugins.cmd --sync-dir="G:/My Drive/SQT-Plugins" --mark-web-synced     # ซิงก์ชุดเว็บเข้าโฟลเดอร์ Google Drive แล้วจำสถานะ
```

```bash
# macOS / Linux (หรือรันผ่าน Node.js โดยตรงได้ทุกระบบ)
bash scripts/install/update-all-plugins.sh --dry-run
bash scripts/install/update-all-plugins.sh
node scripts/install/update-all-plugins.mjs --targets=claude-cli,antigravity,gemini --plugins=superuser,software-development
```

| ปลายทาง (`--targets`) | สิ่งที่สคริปต์ทำให้อัตโนมัติ | สิ่งที่ต้องทำต่อเอง |
|---|---|---|
| `claude-cli` | อัปเดต marketplace + ปลั๊กอินทุกตัวที่ติดตั้งไว้ใน `~/.claude/plugins` และสำรองก่อนซิงก์ `~/.claude/CLAUDE.md` + `statusline` | พิมพ์ `/reload-plugins` หรือเปิด Claude Code ใหม่ |
| `claude-desktop` | **แท็บ Code** อัปเดตพร้อม `claude-cli` ทันที · **แท็บ Cowork / แชทเว็บ** เทียบแฮช SHA-256 ของ `dist/claude-web/*.zip` และคัดไฟล์ที่เปลี่ยนเข้า `--sync-dir` | อัปโหลดเฉพาะไฟล์ `.zip` ที่สคริปต์แจ้งว่าเปลี่ยนเข้าหน้าเว็บ `claude.ai` (ลบตัวเก่าก่อน) |
| `antigravity` | ลบโฟลเดอร์ค้าง `.install-*` สำรองของเดิม ถอนรุ่นเก่าแล้วลงรุ่นใหม่จาก `dist/antigravity/` (รันขณะเปิดโปรแกรมค้างไว้ได้) และคืนค่า `disable` เดิม | ไม่ต้อง |
| `gemini` (`gemini-cli` + `gemini-web`) | **CLI** อัปเดต `~/.gemini/extensions` พร้อมคืนค่า `extension-enablement.json` · **เว็บ** ซิงก์เฉพาะโฟลเดอร์บทบาทที่เปลี่ยนลง `--sync-dir` | ฝั่ง CLI ไม่ต้อง · ฝั่งเว็บถ้าผูก `--sync-dir` กับ Google Drive ไว้แล้วจะซิงก์ขึ้น skill เอง |
| `kimi` | ถ้ามีคำสั่ง `kimi` ในเครื่อง จะรัน `kimi plugin install ./dist/kimi/<plugin>` ให้อัตโนมัติ (ถ้าไม่มีจะข้ามและแสดงคำสั่งให้วางเอง) · **Kimi desktop** บน Windows ลงด้วยตัวติดตั้งที่มากับแอป เลือกเฉพาะตัวนี้ด้วย `--targets=kimi-desktop` | ปิด Kimi desktop ก่อนรัน |
| `codex` | ดึงรุ่นใหม่จาก GitHub แล้วรัน `codex plugin add` เฉพาะตัวที่รุ่นเก่า ลองดาวน์โหลดซ้ำให้เมื่อหมดเวลา · ไม่แตะตัวที่ปิดไว้ | `git push` ก่อนถ้าแก้ไฟล์เอง |
| `hermes` | รวม skill จาก `dist/hermes/` ลงโฟลเดอร์เดียวในบ้านของ Hermes · skill ที่คุณเพิ่มหรือแก้ในนั้นถูกสำรองไว้ก่อน | พิมพ์ `/reload-skills` ใน Hermes |
| `chatgpt` | ตรวจเพดานไฟล์ `dist/chat-web/` (คำสั่งไม่เกิน 8,000 ตัวอักษร · รวมไม่เกิน 10 ไฟล์ต่อบทบาท) เทียบแฮชรายบทบาท และสร้างใบสรุป `UPDATE-GUIDE.md` ใน `--sync-dir` | นำ `instructions.md` และ `knowledge/` เฉพาะบทบาทที่เปลี่ยนไปวางใน Custom GPT |

ตัวเลือกทั้งหมด (`--force`, `--build`, `--skip-global-rules`, `--json`, `--self-test`) ดูได้ที่ [`scripts/README.md`](scripts/README.md#7--update-all-pluginsmjs)

### อัปเดตเฉพาะ Claude Code ด้วยมือ

| ติดตั้งแบบ | ทำอะไร |
|---|---|
| ทาง ข (ผูก path โฟลเดอร์นี้) | พิมพ์ `/reload-plugins` ใน Claude Code เท่านั้น ไม่ต้อง commit |
| ทาง ก (ผูก GitHub) | `git push` ก่อน แล้วรัน `scripts\update-plugins.cmd --targets=claude-cli` (หรือพิมพ์ `/plugin marketplace update sqt-marketplace` ตามด้วย `/plugin update <plugin>@sqt-marketplace`) |

### ไม่เห็น skill ที่เพิ่งเพิ่ม

```
/doctor
```

| อาการ | สาเหตุ |
|---|---|
| ไม่ขึ้นเลย | ยังไม่ได้รีสตาร์ท |
| ขึ้นแต่ไม่ทำงาน | `SKILL.md` ไม่มี `name` / `description` |
| ชื่อไม่ตรง | `name` ต้องตรงกับชื่อโฟลเดอร์ |
| แก้ไฟล์แล้วไม่เปลี่ยน | ติดตั้งไว้แบบทาง ก · พิมพ์ `/plugin` เช็กที่มา |
| skill หายทั้งตัวแบบไม่มี error | `frontmatter` พัง · ตรวจด้วย `node scripts\check\validate-marketplace.mjs` |

---

## 🧪 ทดลองใช้

มือใหม่เริ่มที่ **[docs/QUICK-START.md](docs/QUICK-START.md)** (1 หน้า ใช้เวลาราว 5 นาที)

```
ช่วยเขียน user story สำหรับ feature "ลืมรหัสผ่าน" หน่อย
```

```
/superuser:help
```

```
/software-development:superuser เพิ่มหน้าจอค้นหาลูกค้า
```

SuperUser ทำงานอย่างไร → [docs/plugins/superuser/](docs/plugins/superuser/README.md) · ผังการทำงานทั้งระบบและสายอัตโนมัติ → [docs/FLOWS.md](docs/FLOWS.md) · รูปของทุก plugin (วิธีทำงาน · แผนผัง · ขั้นตอน playbook) → [docs/plugins/](docs/plugins/README.md) · วิธีใช้ → [docs/USAGE.md](docs/USAGE.md)

---

## 📚 เอกสาร

| ไฟล์ | เนื้อหา |
|------|---------|
| [docs/INSTALL.md](docs/INSTALL.md) | ติดตั้งบน Claude Code · อัปโหลดเข้า claude.ai · ใช้กับ Codex CLI / Gemini CLI / Kimi / Hermes / ChatGPT / Gemini บนเว็บ |
| [docs/QUICK-START.md](docs/QUICK-START.md) | เริ่มใช้ใน 5 นาที · คำสั่งที่ควรรู้ |
| [docs/USAGE.md](docs/USAGE.md) | วิธีใช้แยกตามงาน · SuperUser · คำสั่งของแต่ละอุตสาหกรรม · คำสั่งเก่าใช้อะไรแทน |
| [docs/FLOWS.md](docs/FLOWS.md) | ผังการทำงานทั้งระบบ (Mermaid + PNG) — ระบบตัดสินใจอัตโนมัติ, สร้างโปรดักต์, โลโก้/เสียงสตูดิโอ, ระบบเทรด, ขายหลายช่องทาง และฟรีแลนซ์ |
| [docs/CLI.md](docs/CLI.md) | ใช้ Claude Code CLI ประจำวัน · อัปเดต plugin · `/reload-plugins` กับเปิดใหม่ · งานเบื้องหลัง · ปุ่มลัด |
| [docs/PLUGINS.md](docs/PLUGINS.md) | สรุป plugin ทั้งหมด · ย้ายจากรุ่นเก่า · roadmap |
| [docs/PRINCIPLES.md](docs/PRINCIPLES.md) | หลักคิดของทั้ง 6 plugin รวมไว้ที่เดียว พร้อมตารางว่า playbook ไหนใช้หลักคิดไหน |
| [docs/FILE-MAP.md](docs/FILE-MAP.md) | แผนผังไฟล์และคำอธิบายภาษาไทยของทุก agent, skill, หลักคิด, playbook และชุด eval ในทั้ง 6 plugin |
| [docs/REFERENCE.md](docs/REFERENCE.md) | รายละเอียดทุก agent / skill / command ของ software-development |
| [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md) | ช่องทางเผยแพร่ใน `dist/` และตารางคำสั่งที่ต้องรันซ้ำหลังแก้ต้นฉบับแต่ละส่วน |
| [docs/MCP.md](docs/MCP.md) | รายการ MCP server ที่ใช้ร่วมกับ skill ของชุดนี้ และต้นแบบ `scripts/mcp/set-data-mcp/` |
| [docs/SKILL-LEVELS.md](docs/SKILL-LEVELS.md) | 4 ระดับที่เก็บ skill ได้ และเรียกใช้ยังไง |
| [docs/SKILL-SCORECARD.md](docs/SKILL-SCORECARD.md) | ตารางคะแนนและเกณฑ์ตรวจคุณภาพของ skill ในรีโป |
| [docs/EVAL-FORMULAS.md](docs/EVAL-FORMULAS.md) | สูตรสถิติและเกณฑ์ตัดสินผลชุดทดสอบ eval |
| [docs/IDEAS.md](docs/IDEAS.md) | ไอเดียปรับปรุงที่สำรวจไว้ (ของเก่า เก็บไว้อ้างอิง) |
| [scripts/README.md](scripts/README.md) | สคริปต์ทั้งหมด · build-dist · ติดตั้งกฎประจำตัว |
| [scripts/evals/README.md](scripts/evals/README.md) | ชุดวัดผลจริง: เปิด skill ถูกตัว (triggers) · ความเร็ว (speed) · คุณภาพโค้ด (coding) · รันเมื่อไร ค่าใช้จ่ายเท่าไร |

---

## 🗂️ โครงสร้าง

```
SQT-Marketplace/
├── .claude-plugin/marketplace.json
├── plugins/
│   └── software-development/
│       ├── .claude-plugin/plugin.json
│       ├── agents/     (37)
│       ├── skills/     (52 skill + 1 คำสั่ง)
│       └── (ไม่มี hooks/ · ใช้ของ plugin superuser ทาง dependencies)
├── plugins-lite/  ← ต้นฉบับรุ่น lite สำหรับโมเดลเล็ก
├── extension/  ← ส่วนเสริมที่ติดตั้งแยก (weekly-lessons)
├── dist/       ← สร้างจาก plugins/ และ plugins-lite/ ด้วย build-targets.mjs (ห้ามแก้มือ) · รุ่น lite อยู่ใน dist/lite/
├── docs/
├── prompt/     ← ชุด prompt แยกโฟลเดอร์ตาม plugin — ข้อยกเว้นของ repo นี้ต่อกฎโครงรากโปรเจกต์
├── scripts/
├── AGENTS.md   ← กฎสำหรับ Codex และ AI ตัวอื่น (1 ตัว 1 worktree) · Codex อ่านจากรากเท่านั้น จึงเป็นข้อยกเว้นของรากอีกไฟล์
├── LICENSE     ← สงวนสิทธิ์ (Square Tech Solutions) · ตัวตรวจทางการของ Claude Code อ่าน license จากรากของ repo ให้ทุก plugin
└── README.md
```

---

## ⚙️ เพิ่มของใหม่

| เพิ่ม | สร้างที่ |
|---|---|
| agent | `plugins/<plugin>/agents/<name>.md` |
| skill | `plugins/<plugin>/skills/<name>/SKILL.md` |
| คำสั่ง (slash command) | `plugins/<plugin>/skills/<name>/SKILL.md` ใส่ `disable-model-invocation: true` |

`name` ใน frontmatter ต้องตรงกับชื่อโฟลเดอร์ (skill และคำสั่ง) หรือชื่อไฟล์ (agent) · agent ใช้คีย์ `tools:` ส่วน skill ใช้ `allowed-tools:`

แก้แล้วรัน `node scripts\check\validate-marketplace.mjs` ก่อน commit ทุกครั้ง
แล้วเพิ่มเลข `version` ใน `plugin.json` · ไม่เพิ่ม → เครื่องที่ติดตั้งไว้จะไม่ดึงของใหม่
