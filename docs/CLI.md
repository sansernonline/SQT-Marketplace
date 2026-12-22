# ใช้ Claude Code CLI ประจำวัน

หน้านี้รวมคำสั่งและปุ่มที่ใช้บ่อยกับ marketplace นี้ ตั้งแต่เริ่ม session · อัปเดต plugin · ดูงานที่รันเบื้องหลัง ไปจนถึงหาปัญหา ทุกแถวตรวจกับเอกสารทางการของ Claude Code เมื่อ 2026-11-30 (ลิงก์อยู่ท้ายหน้า) คำสั่งที่ขึ้นต้นด้วย `claude` พิมพ์ใน terminal ส่วนคำสั่งที่ขึ้นต้นด้วย `/` พิมพ์ในช่องแชตของ Claude Code

## เริ่ม ต่อ และจบ session

| คำสั่ง | ทำอะไร |
|---|---|
| `claude` | เริ่ม session ใหม่ ใส่ข้อความต่อท้ายได้ เช่น `claude "สรุป README"` |
| `claude -c` | คุยต่อจากบทสนทนาล่าสุดของโฟลเดอร์นี้ |
| `claude -r "<ชื่อหรือ ID>"` | คุยต่อจาก session ที่ระบุ ตั้งชื่อ session ได้ตอนเริ่มด้วย `-n "<ชื่อ>"` |
| `/resume` | เลือก session เก่ามาคุยต่อ (ใช้แทน `claude -r` เมื่ออยู่ในแชตแล้ว) |
| `/clear` | เริ่มบทสนทนาใหม่ context ว่าง บทสนทนาเดิมยังเรียกคืนได้ด้วย `/resume` |
| `/compact` | สรุปบทสนทนาเพื่อคืนที่ใน context ใส่คำบอกว่าให้เก็บเรื่องไหนต่อท้ายได้ |
| `/exit` | ออกจาก Claude Code |

## ติดตั้งและอัปเดต plugin

เมื่อ repo นี้มีรุ่นใหม่ รัน `scripts\update-plugins.cmd --targets=claude-cli` (หรือ `node scripts/install/update-all-plugins.mjs --targets=claude-cli`) เพื่อให้สคริปต์อัปเดตทุก plugin ที่ติดตั้งไว้พร้อมกฎกลางในคำสั่งเดียว แล้วพิมพ์ `/reload-plugins`

ถ้าต้องการรันทีละขั้นด้วยตัวเอง ให้ทำ 3 ขั้นตามลำดับ:

1. `claude plugin marketplace update sqt-marketplace` ดึงรายการรุ่นล่าสุด (ขั้นนี้ยังไม่อัปเดต plugin ที่ติดตั้งไว้)
2. `claude plugin update <plugin>@sqt-marketplace` อัปเดตทีละตัว เช่น `claude plugin update superuser@sqt-marketplace` เพราะไม่มีคำสั่งอัปเดตทุกตัวในครั้งเดียว
3. พิมพ์ `/reload-plugins` ใน session ที่เปิดอยู่ หรือปิดแล้วเปิด Claude Code ใหม่

| คำสั่ง | ทำอะไร |
|---|---|
| `claude plugin install <plugin>@<marketplace>` | ติดตั้ง (ค่าตั้งต้นเป็นระดับผู้ใช้ เลือกระดับอื่นด้วย `--scope project` หรือ `--scope local`) |
| `claude plugin uninstall <plugin>` | ถอนการติดตั้ง |
| `claude plugin enable <plugin>` · `claude plugin disable <plugin>` | เปิดหรือปิด plugin โดยไม่ถอน |
| `claude plugin list` | ดู plugin ที่ติดตั้ง พร้อมรุ่นและสถานะ |
| `claude plugin marketplace add <ที่มา>` | เพิ่ม marketplace จาก GitHub (`owner/repo`) · git URL · โฟลเดอร์ในเครื่อง (ขึ้นต้น `./`) |
| `claude plugin marketplace list` · `remove <ชื่อ>` | ดูหรือลบ marketplace (ลบแล้ว plugin ที่มาจากมันจะถูกถอนด้วย) |
| `/plugin` | เปิดเมนู plugin ในแชต |

### `/reload-plugins` กับปิดแล้วเปิดใหม่ ต่างกันอย่างไร

`/reload-plugins` โหลดไฟล์ของ plugin ใหม่ในแชตเดิม บทสนทนายังอยู่ครบ ส่วนการปิดแล้วเปิดใหม่คือเริ่มทุกอย่างใหม่

| เรื่อง | `/reload-plugins` | ปิดแล้วเปิดใหม่ |
|---|---|---|
| skill · agent · hook ที่อัปเดต | ใช้ของใหม่ทันที | ใช้ของใหม่ |
| MCP และ LSP server ของ plugin | สลับไปของใหม่ แต่ถ้าเครื่องมือ MCP เปลี่ยนจะเตือนและข้ามไว้ จนกว่าจะใส่ `--force` | เริ่มใหม่ทั้งหมด |
| monitor ของ plugin | ยังเป็นของเก่า เอกสารให้เปิดใหม่ | เริ่มใหม่ |
| hook ที่ทำงานตอนเปิด session | เอกสารไม่ได้บอกว่าจะรันซ้ำ | รันแน่นอน |
| บทสนทนาที่คุยอยู่ | อยู่ครบ | ต้องใช้ `/resume` เพื่อกลับมาคุยต่อ |

ถ้าไม่แน่ใจว่ารุ่นใหม่แก้ส่วนไหน ให้ปิดแล้วเปิดใหม่ แล้วใช้ `/resume` คุยต่อ

## งานที่รันเบื้องหลัง

- **ย้ายงานไปเบื้องหลัง:** กด `Ctrl+B` ระหว่างคำสั่ง shell หรือ agent กำลังรัน (ใน tmux กด 2 ครั้ง) คำสั่งที่รันนานจนเกินเวลาจะถูกย้ายไปเองด้วย และ agent ที่ Claude ส่งไปทำงานจะเริ่มในเบื้องหลังอยู่แล้ว
- **ดูและหยุด:** พิมพ์ `/tasks` เพื่อดูและจัดการงานเบื้องหลังทั้งหมด รวม agent ที่จบแล้ว (`/bashes` คือคำสั่งเดียวกัน) ส่วนแผงรายชื่อ agent ใต้ช่องพิมพ์ เมื่อเลือกอยู่ที่แผงนั้น ใช้ลูกศรซ้ายขวาเลื่อน · `Enter` เปิดดูสิ่งที่ agent ทำ · `x` หยุดหรือปิดแถว · `Esc` ออกจากแผง ถ้าจะหยุด agent เบื้องหลังทุกตัว ให้กด `Ctrl+X` ตามด้วย `Ctrl+K` 2 ครั้งภายใน 3 วินาที
- `Ctrl+T` ไม่ใช่รายการงานเบื้องหลัง แต่เป็นการเปิดหรือซ่อน to-do list ของ Claude

### แถบงานเบื้องหลังเหนือช่องพิมพ์ (เฉพาะเครื่องที่ติดตั้ง mod `bg-tasks-band`)

mod นี้อยู่ที่ `~/.claude/local-mods/bg-tasks-band` ไม่ได้อยู่ใน repo แต่ละงานเป็น 1 แถว (ชนิด · ชื่องาน · เวลาที่ผ่านไป · token) กด `[+]` หน้างานเพื่อดูโฟลเดอร์และสิ่งที่กำลังทำ หรือกด `[+]` ท้ายหัวแถบเพื่อกางทุกงาน · ไปที่แถบด้วย `Ctrl+X` แล้ว `Tab` จากนั้นใช้ลูกศร · `Enter` · `d` · `Esc`

วิธีใช้และปุ่มลัดทั้งหมดอยู่ที่ [`docs/plugins/superuser/background-band.md`](plugins/superuser/background-band.md)

## ปุ่มที่ใช้บ่อย

| ปุ่ม | ทำอะไร |
|---|---|
| `Esc` | หยุดคำตอบหรือเครื่องมือที่กำลังทำ (ที่ทำเสร็จแล้วยังอยู่) · บนหน้าขออนุญาต = ปฏิเสธ |
| `Esc` `Esc` | ถ้ามีข้อความในช่องพิมพ์ จะล้างแล้วเก็บไว้ในประวัติ (กดลูกศรขึ้นเรียกคืน) · ถ้าช่องว่าง จะเปิดเมนูย้อนบทสนทนา |
| `Shift+Tab` | สลับโหมดขออนุญาต (Windows ที่ไม่มีโหมด VT ใช้ `Alt+M`) |
| `Ctrl+C` | หยุดงานที่รัน · ถ้าไม่มีงาน กดครั้งแรกล้างช่องพิมพ์ ครั้งที่สองออกจากโปรแกรม |
| `Ctrl+L` | วาดหน้าจอใหม่ ข้อความและบทสนทนาไม่หาย (ใช้เมื่อหน้าจอเละ) |
| `Ctrl+R` | ค้นข้อความที่เคยพิมพ์ |
| `\` แล้ว `Enter` หรือ `Ctrl+J` | ขึ้นบรรทัดใหม่ในช่องพิมพ์ (ใช้ได้ทุก terminal · Windows Terminal 1.25 ขึ้นไปใช้ `Shift+Enter` ได้ด้วย) |
| `!` นำหน้าข้อความ | รันคำสั่ง shell ตรง ๆ แล้วผลจะเข้าไปในบทสนทนาให้ Claude อ่านต่อ |
| `@` | เติมชื่อไฟล์อัตโนมัติ |
| `Ctrl+G` | เปิดข้อความที่กำลังพิมพ์ใน editor ภายนอก |
| `Ctrl+O` | เปิดหรือปิดหน้าดู transcript |

การพิมพ์ `#` นำหน้าเพื่อจดความจำไม่มีในเอกสารแล้ว ให้ใช้ `/memory` แทน

### ลบข้อความในช่องพิมพ์

| ปุ่ม | ทำอะไร |
|---|---|
| `Ctrl+U` | ลบจากเคอร์เซอร์ไปจนต้นบรรทัด ถ้าข้อความมีหลายบรรทัดให้กดซ้ำ |
| `Ctrl+K` | ลบจากเคอร์เซอร์ไปจนท้ายบรรทัด |
| `Ctrl+Y` | เอาข้อความที่เพิ่งลบกลับมา |
| `Esc` (เครื่องที่ติดตั้ง mod `esc-clear`) | ไม่มีงานรันและมีข้อความในช่อง: ล้างช่องในการกดครั้งเดียว · มีงานรันอยู่: ไม่เกิดอะไรขึ้น งานจึงไม่ถูกหยุด · ช่องไม่มีข้อความหรือมีเมนูเปิดอยู่: ทำงานแบบค่าเริ่ม |

อย่าผูก `Esc` กับ `chat:clearInput` ใน `~/.claude/keybindings.json` เพราะตามเอกสาร คำสั่งนี้แค่วาดหน้าจอใหม่ ไม่ได้ลบข้อความ (ลองจริงบนเครื่องนี้ 2026-12-02 ทั้ง `Esc` และ `Ctrl+L` ไม่ล้างช่อง) และถ้า `Esc` ถูกผูกใหม่ โปรแกรมจะไม่ส่ง `Esc` ไปถึง mod

mod `esc-clear` อยู่ที่ `~/.claude/local-mods/esc-clear` ไม่ได้อยู่ใน repo มันจะรอดูปุ่ม `Esc` ในช่องพิมพ์ แล้วล้างข้อความด้วย `$.prompt.fill` ถ้าต้องการปิด mod ให้รัน `claude plugin disable esc-clear@local-mods` แล้วพิมพ์ `/reload-plugins`

## ดูสถานะและหาปัญหา

| คำสั่ง | ทำอะไร |
|---|---|
| `/status` | รุ่นโปรแกรม · model · บัญชี · การเชื่อมต่อ |
| `/usage` | ค่าใช้จ่ายของ session และขีดจำกัดของแผน (`/cost` และ `/stats` คือคำสั่งเดียวกัน) |
| `/context` | context ถูกใช้ไปกับอะไรบ้าง พร้อมคำแนะนำ |
| `/skill-doctor` | ต้นทุน context และความถี่ที่ใช้ของแต่ละ skill ใช้ดูว่ารายการ skill ยาวเกินงบหรือไม่ |
| `/doctor` | ตรวจการติดตั้ง · settings · CLAUDE.md แล้วเสนอวิธีแก้ (แก้หลังคุณยืนยัน) |
| `/statusline` | ตั้งบรรทัดสถานะใต้ช่องพิมพ์ |

โควตาเป็นเปอร์เซ็นต์ของรอบ 5 ชั่วโมงและรายสัปดาห์ ดูได้จาก repo นี้ด้วย `node plugins/superuser/skills/superuser/scripts/budget.mjs status`

## ตั้งค่า

| คำสั่ง | ทำอะไร |
|---|---|
| `/config` | เปิดหน้าตั้งค่า หรือตั้งตรง ๆ เช่น `/config theme=dark` |
| `/model` | เปลี่ยน model (กด `s` ที่แถว = เปลี่ยนเฉพาะ session นี้) |
| `/fast` | เปิดหรือปิดโหมดเร็ว (ปุ่มลัด `Alt+O`) |
| `/permissions` | ตั้งกฎว่าคำสั่งไหนอนุญาต ถามก่อน หรือห้าม |
| `/memory` | แก้ CLAUDE.md และเปิดหรือปิดความจำอัตโนมัติ |
| `/tui fullscreen` · `/tui default` | สลับไปหน้าจอแบบเต็มที่ไม่กะพริบ หรือกลับเป็นแบบเดิม |
| `/terminal-setup` | ตั้ง `Shift+Enter` ให้ขึ้นบรรทัดใหม่ใน terminal ที่ยังไม่รองรับ |
| `/keybindings` | เปิดไฟล์ตั้งปุ่มลัด `~/.claude/keybindings.json` แก้แล้วมีผลทันที |

## Artifact

`/artifacts` แสดง artifact ที่คุณเป็นเจ้าของหรือมีคนแชร์ให้ เลือกแล้วกด `o` เพื่อเปิดในเบราว์เซอร์ หรือ `c` เพื่อคัดลอกลิงก์ ส่วน `Ctrl+]` เปิด artifact ล่าสุดของ session นี้ซ้ำ

## แหล่งที่มา (เปิดดู 2026-11-30)

- [CLI reference](https://code.claude.com/docs/en/cli-reference.md) · [Commands](https://code.claude.com/docs/en/commands.md) · [Interactive mode](https://code.claude.com/docs/en/interactive-mode.md) · [Keybindings](https://code.claude.com/docs/en/keybindings.md)
- [Plugins CLI reference](https://code.claude.com/docs/en/plugins/cli-reference.md) · [Install plugins](https://code.claude.com/docs/en/plugins/install.md) · [Plugin loading](https://code.claude.com/docs/en/plugins/loading.md)
- [Subagents](https://code.claude.com/docs/en/sub-agents.md) · [Fullscreen](https://code.claude.com/docs/en/fullscreen.md) · [Artifacts](https://code.claude.com/docs/en/artifacts.md) · [Memory](https://code.claude.com/docs/en/memory.md)
- ปุ่มของแถบเหนือช่องพิมพ์ (`Ctrl+X Ctrl+A` · `Ctrl+X Tab` · การเลื่อน) มาจากไฟล์ type ของ Claude Code รุ่น 2.1.332 ที่ติดมากับ skill `plugin-authoring` ไม่ได้อยู่ในหน้าเอกสาร
