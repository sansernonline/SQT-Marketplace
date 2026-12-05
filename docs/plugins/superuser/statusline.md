# แถบล่างของ Claude Code (status line)

[← superuser](README.md) · [แถบงานเบื้องหลังเหนือช่องพิมพ์](background-band.md)

แถบล่างของ superuser บอกว่าตอนนี้ใช้ model อะไร โควตาเหลือเท่าไร และมีงานเบื้องหลังอะไรค้างอยู่ ทุก 1 นาทีจะจดค่าเหล่านี้ลง log ไว้ทำ dashboard ได้

```
Opus 5.5 (high) · /Quanton :main* · context 34% (69k/200k) · 5h 7% (~1.2M, reset 03:50) · week 96% (~95M/~99M, reset 03:00)
background 2: ตรวจเอกสาร CONNECT (12m) · $ วัดฐาน v0 (20m)
```

## แต่ละช่องคืออะไร

| ช่อง | ความหมาย |
|---|---|
| `Opus 5.5 (high)` | model ที่ใช้ และระดับความคิด (effort) |
| `/Quanton :main*` | `/Quanton` = โฟลเดอร์รากที่เปิดอยู่ · `:main` = branch ของ git · `*` = มีไฟล์ที่แก้แล้วยังไม่ commit · ไม่มี git แสดงแค่ `/Quanton` |
| `context 34% (69k/200k)` | แชตนี้ใช้ความจำ (context window) ไปเท่าไร · 69k คือ token ที่ใช้อยู่ 200k คือขนาดเต็ม · ใกล้ 100% แล้ว Claude Code จะย่อแชตเอง |
| `5h 7% (~1.2M, reset 03:50)` | โควตารอบ 5 ชั่วโมงที่ใช้ไป token ที่ใช้ในรอบนี้ และเวลาที่จะรีเซ็ต · ใช้ไม่ถึง 10% แสดงแค่ token ที่ใช้ เพราะหารด้วย % เล็ก ๆ แล้วขนาดถังแกว่งมาก |
| `week 96% (~95M/~99M, reset 03:00)` | โควตารายสัปดาห์ · `~95M` คือ token ที่ใช้ไป `~99M` คือขนาดถังโดยประมาณ (token ที่ใช้ ÷ % ที่ Claude Code บอก) |
| บรรทัด `background` | งานเบื้องหลังที่ยังไม่จบ พร้อมเวลาที่ผ่านไป (`12m` = 12 นาที · `1h 10m` = 1 ชั่วโมง 10 นาที) · ไม่มี `$` = ลูกทีม (subagent) · มี `$` = คำสั่ง shell ที่รันเบื้องหลัง (รวมคำสั่งที่ Claude Code ย้ายไปเบื้องหลังเองเพราะเกินเวลา) · ไม่มีงานค้างจะไม่แสดงบรรทัดนี้ |

คำบนแถบล่างเป็นภาษาอังกฤษทั้งหมด ยกเว้นชื่องานเบื้องหลัง ซึ่งแสดงตามที่หัวหน้าทีมตั้งไว้ในใบสั่งงาน

**ตัวเลข token เป็นค่าประมาณ** จึงมี `~` นำหน้า

- **นับอะไร:** input + output + cache write จาก transcript ทุกไฟล์ใน `~/.claude/projects` ไม่นับ cache read เพราะรวมแล้วพองราว 40 เท่าและไม่ตรงกับขนาดถัง
- **ที่นับไม่ได้:** eval ที่รันด้วยโฟลเดอร์ตั้งค่าชั่วคราว · model แต่ละตัวกินโควตาไม่เท่ากัน ขนาดถังจึงแกว่งตามสัดส่วน model ที่ใช้
- **ครั้งแรกที่เปิดใช้:** ตัวนับทยอยอ่าน transcript ย้อนหลัง 8 วันรอบละ 16 MB ระหว่างนั้นแถบล่างจะยังไม่แสดง token (วัด 2026-12-05: 61 รอบ รอบละไม่เกิน 0.4 วินาที หลังอ่านครบรอบละราว 0.25 วินาที)
- **ผลสะสม:** เก็บที่ `~/.claude/superuser/window-tokens-<รหัส>.json` แยกไฟล์ต่อบัญชี

ตัวเลข 70–89% ขึ้นสีเหลือง ตั้งแต่ 90% ขึ้นสีแดง ช่องโควตาจะขึ้นเฉพาะแผน Pro, Max หรือ Ultra และหลังได้คำตอบแรกของแชต

งานเบื้องหลังบอกเป็น % ไม่ได้ เพราะทั้ง Claude Code และตัวลูกทีมไม่ได้บอกว่างานเหลืออีกเท่าไร จึงแสดงเวลาที่ผ่านไปแทน ข้อมูลส่วนนี้อ่านจาก `runs.jsonl` ที่ hook ของ superuser จด เพราะ Claude Code ไม่ได้ส่งมาให้แถบล่าง (ตรวจกับ [เอกสาร status line](https://code.claude.com/docs/en/statusline) 2026-11-28)

## ติดตั้ง

เครื่องใหม่ใช้คำสั่งเดียว ติดตั้งพร้อมกฎประจำตัว (`~/.claude/CLAUDE.md`):

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install/install-global-rules.ps1   # Windows
bash scripts/install/install-global-rules.sh                                         # macOS / Linux
```

ถ้าจะติดตั้งแถบล่างอย่างเดียว ใช้ `node scripts/install/install-statusline.mjs` สคริปต์จะสำรอง `settings.json` ไว้ก่อนแก้ทุกครั้ง ถ้าเครื่องนั้นมี status line ตัวอื่นอยู่แล้ว สคริปต์จะไม่เขียนทับ ถ้าต้องการใช้ของ superuser แทน ให้เติม `--force` ต่อท้ายคำสั่ง ส่วนปลั๊กอิน superuser ต้องติดตั้งไว้ก่อนตามปกติ (`/plugin install superuser@sqt-marketplace`) ถ้าไม่มีปลั๊กอิน แถบล่างจะแสดงแค่ชื่อ model กับโฟลเดอร์

ถ้าจะทำเองทีละขั้น:

1. คัดลอก `plugins/superuser/skills/superuser/templates/statusline.mjs` ไปไว้ที่ `~/.claude/superuser/statusline.mjs` ตัวเรียกนี้หาสคริปต์ในรุ่นใหม่สุดของ superuser เอง อัปเดตปลั๊กอินแล้วไม่ต้องแก้อะไร
2. ใส่ใน `~/.claude/settings.json`

```json
"statusLine": {
  "type": "command",
  "command": "node \"C:/Users/<ชื่อผู้ใช้>/.claude/superuser/statusline.mjs\"",
  "refreshInterval": 60
}
```

`refreshInterval: 60` ให้แถบล่างอัปเดตเองทุก 1 นาที ไม่อย่างนั้นแถบจะอัปเดตเฉพาะตอนมีข้อความใหม่ และค้างอยู่ระหว่างรองานเบื้องหลัง

3. เปิด Claude Code ใหม่

## log สำหรับทำ dashboard

ไฟล์ `<ทีม>/log/<วันที่>/statusline.jsonl` เก็บบรรทัดละ 1 snapshot แต่ละแชตจดไม่เกินนาทีละ 1 บรรทัด `<ทีม>` คือ `.claude/superuser/` ของโปรเจกต์ ถ้าโปรเจกต์ไม่มีโฟลเดอร์นี้ จะใช้ `~/.claude/superuser/` แทน ถ้าอยากปิด ให้ใส่ `{"modules": {"log": false}}` ใน `config.json` ของทีม

| ช่อง | ค่า |
|---|---|
| `ts` | เวลาที่จด (ISO, UTC) |
| `session` | 8 ตัวแรกของรหัสแชต ใช้ชื่อเดียวกับใน `runs.jsonl` |
| `project` · `branch` | ชื่อโฟลเดอร์โปรเจกต์ (เก็บแค่ชื่อ ไม่เก็บ path เต็มที่มีชื่อผู้ใช้ของเครื่อง) · branch ของ git |
| `model` · `effort` | รหัส model · ระดับความคิด |
| `context_pct` · `context_tokens` · `context_size` | % ความจำแชตที่ใช้ไป · token ที่ใช้อยู่ · ขนาดเต็มของหน้าต่าง (ไม่มีขนาด = `null`) |
| `five_hour` · `week` | `{ used, reset }` % ที่ใช้ และเวลารีเซ็ต (ISO) · ไม่มีข้อมูลเป็น `null` |
| `cost_usd` | ค่าใช้จ่ายที่ Claude Code คำนวณจากราคามาตรฐาน ไม่ใช่ยอดที่ถูกเก็บจริงของแผนรายเดือน |
| `duration_min` | แชตเปิดมาแล้วกี่นาที |
| `lines_added` · `lines_removed` | จำนวนบรรทัดโค้ดที่เพิ่มและลบในแชตนี้ |
| `workers` | งานเบื้องหลังที่ค้าง `[{ name, role, model, minutes }]` |

นอกจากนี้ตัวเรียกยังจดโควตาลง `~/.claude/superuser/quota/<บัญชี>.json` ให้ด่านโควตาของ hook และ `plan.mjs` ใช้ หน้าที่นี้แต่ก่อนเป็นของ `quota.mjs record`

## ช่องที่ตั้งใจไม่ใส่

ดูจาก status line ที่คนอื่นทำ เช่น [ccstatusline](https://github.com/sirmalloc/ccstatusline) และ [claude-powerline](https://unpkg.com/@owloops/claude-powerline@1.26.0/README.md) แล้ว มีบางช่องที่ไม่ใส่ในแถบล่าง

- ค่าใช้จ่าย ($): ผู้ใช้แผนรายเดือนไม่ได้จ่ายตามตัวเลขนี้ เห็นแล้วจะเข้าใจผิด จึงเก็บไว้ใน log อย่างเดียว
- เวลาแชตและจำนวนบรรทัดที่แก้: มีประโยชน์ตอนดูย้อนหลังมากกว่าตอนกำลังทำงาน จึงเก็บไว้ใน log อย่างเดียว
- ตัวอักษร powerline: ต้องลงฟอนต์พิเศษ ถ้า terminal ไม่มีฟอนต์จะเห็นเป็นกล่องสี่เหลี่ยม
