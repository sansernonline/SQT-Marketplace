# dist — ชุดสำหรับเครื่องมืออื่น

> สร้างอัตโนมัติโดย scripts/build/build-targets.mjs · ห้ามแก้ไฟล์ในโฟลเดอร์นี้โดยตรง · สร้างใหม่ → รัน `scripts\build-dist.cmd`

ทุก plugin ได้ชุดของตัวเอง ติดตั้งเฉพาะ plugin ที่ใช้

| ปลายทาง | โฟลเดอร์ | วิธีใช้ |
|---|---|---|
| claude.ai (Cowork / แชทเว็บ) | `claude-web/<plugin>.zip` | อัปโหลดทีละไฟล์ |
| OpenAI Codex CLI | `codex/<plugin>/` | คัดลอกเนื้อในโฟลเดอร์ไปไว้รากโปรเจกต์ |
| Gemini CLI | `gemini-cli/<plugin>/` | `gemini extensions install <โฟลเดอร์>` |
| Google Antigravity (IDE · CLI) | `antigravity/<plugin>/` | `agy plugin install <โฟลเดอร์>` |
| Kimi Code CLI | `kimi/<plugin>/` | `/plugins install <โฟลเดอร์>` ในหน้าจอ Kimi |
| Hermes Agent | `hermes/<plugin>/` | `node scripts/install/install-hermes.mjs` (ลงได้หลาย plugin) หรือถ้าใช้ plugin เดียว ใส่ `<โฟลเดอร์>/skills` ใน `skills.external_dirs` ของ `config.yaml` ในบ้านของ Hermes (Windows `%LOCALAPPDATA%\hermes` · macOS/Linux `~/.hermes`) แล้ว `/reload-skills` · คัด `HERMES.md` ไปรากโปรเจกต์ถ้าต้องการบริบท |
| ChatGPT Custom GPT · Gemini บนเว็บ (skill หรืออัปทั้งโฟลเดอร์) | `chat-web/<plugin>/<บทบาท>/` | ดู `chat-web/README.md` |

| plugin | รุ่น | skill | บทบาท | คำสั่ง | ขนาด zip |
|---|---|---:|---:|---:|---:|
| `e-commerce` | 2.9.4 | 28 | 13 | 0 | 4.2 MB |
| `graphic-design` | 0.64.4 | 28 | 10 | 0 | 4.8 MB |
| `personal-life` | 0.39.4 | 30 | 13 | 0 | 4.2 MB |
| `software-development` | 4.24.0 | 64 | 41 | 1 | 15.0 MB |
| `superuser` | 5.2.0 | 14 | 4 | 3 | 3.9 MB |
| `trading-finance` | 0.37.4 | 28 | 9 | 0 | 4.1 MB |

ไฟล์ .zip ภายใน skill (เช่นคลังไอคอน) ไม่อยู่ใน `claude-web/` เพราะหน้าเว็บแตกไฟล์ไม่ได้ · ชุด codex · gemini-cli · antigravity · kimi · hermes มีครบ

Antigravity: โหลดเนื้อ `SKILL.md` ได้ไม่เกิน 24,000 ไบต์ · `superuser` ของ plugin สาขายาวเกิน จึงแยกส่วนสาขาไปไว้ `skills/superuser/BRANCH.md` และบรรทัดแรกของ `SKILL.md` สั่งให้อ่านต่อ

Hermes: อย่าวางใน `.hermes/skills` ของโปรเจกต์ ตัวสแกนของ Hermes กัก skill `superuser` ไว้ (อ่านรายการคำสั่งที่ด่าน guard ห้าม เช่น `rm -rf` ว่าเป็นคำสั่งอันตราย และไฟล์เกิน 50 ไฟล์) · `skills.external_dirs` ไม่ผ่านตัวสแกนนี้ (ตรวจกับ Hermes v0.23.1 วันที่ 2026-11-15) · skill กลางอยู่ในทุก plugin ใส่หลาย plugin แล้วชื่อจะซ้ำ ยังไม่ได้ตรวจว่า Hermes เลือกตัวไหน
