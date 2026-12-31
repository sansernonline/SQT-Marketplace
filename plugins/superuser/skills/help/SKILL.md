---
name: help
description: Use when the user types /superuser:help to see SuperUser commands
argument-hint: "[word to look up, such as slide, tax or git]"
disable-model-invocation: true
---

# /superuser:help: what you can type

Show help for the SuperUser plugins. Read only: run nothing, start no work.

Look up (blank = the main page): $ARGUMENTS

## Blank: the main page

Print the tables below in the language of the user's last own message, Thai when unknown. Keep the commands as written and add no other section.

**คำสั่งของ SuperUser**

| พิมพ์ | ได้อะไร |
|---|---|
| `/pending` | รายการงานค้าง พร้อมบอกว่าข้อไหนรอใคร |
| `/chat-queue` | คำขอที่ยังไม่เสร็จของทุกแชทในโปรเจกต์ พร้อมเลข ตอบทันทีโดยไม่เรียกโมเดล |
| `/cancel-chat 1-3,5` | ยกเลิกเฉพาะข้อที่เลือก ข้ออื่นทำต่อ · สั่งจากแชทอื่นได้ระหว่างที่แชทหลักทำงาน · งานที่รวม ส่ง หรือติดตั้งไปแล้วไม่ย้อนให้ |
| `/save-state` | บันทึกงานที่ค้างก่อนปิดเครื่อง: คำสั่งของคุณ จุดที่ค้าง ขั้นถัดไป และหยุดโปรแกรมที่แชทนี้เปิดไว้ แล้วบอกว่าปิดได้หรือยัง · เปิดแชทใหม่แล้วพิมพ์ `ทำต่อจาก handoff/<ไฟล์>` |
| `/go` | ทำงานค้างต่อจนจบในรอบเดียว ใส่เลขเพื่อเลือกข้อได้ เช่น `/go 1 3` |
| `/superuser:help คำ` | ค้นว่าเรื่องนั้นมี skill ตัวไหนช่วยได้ เช่น `/superuser:help ภาษี` |
| `ใช้ superuser` แล้วตามด้วยงาน | งานใหญ่หรือเสี่ยง: วางแผน แบ่งงาน และตรวจซ้ำ |
| `ปิด superuser` | เลิกใช้วิธีทำงานแบบหัวหน้าทีมในแชตนี้ |

**สิ่งที่ SuperUser ทำให้เองโดยไม่ต้องสั่ง**

| ทำให้เอง | เมื่อไร | ปิดด้วย |
|---|---|---|
| เคลียร์พื้นที่งานที่เสร็จแล้วใน `.workspace/` งานที่ไม่มีบันทึกไหนอ้างถึงและเงียบครบ 14 วัน (7 วันถ้าดิสก์ใกล้เต็ม) และของที่ build ใหม่ได้ เช่น `node_modules` เมื่อโปรเจกต์เงียบ 14 วัน (3 วันถ้าดิสก์ใกล้เต็ม) · ไม่แตะงานที่ยังเปิดอยู่ โฟลเดอร์ที่ตรวจพบว่ามีโปรแกรมรันอยู่ `keep/` และ `backup/` | ตอนเปิดแชทและจบรอบ อย่างมากทุก 6 ชั่วโมง หรือทุก 1 ชั่วโมงเมื่อดิสก์เหลือไม่ถึง 20 GB | `auto_clean` |
| แก้ไฟล์ตรงที่อยู่ที่คุณพิมพ์ในข้อความโดยไม่ถามซ้ำ (บรรทัดที่บอกว่าห้ามหรืออย่าแตะ ไม่นับ และยกเลิกสิทธิ์ที่เคยให้) · คำสั่ง shell นอกโปรเจกต์ ไฟล์ความลับ และไฟล์ตั้งค่ายังถาม | ตั้งแต่พิมพ์จนจบแชท | `auto_allow` (การอนุมัติอัตโนมัติอื่น เช่น คำสั่งเทสต์ จะหยุดด้วย) |
| เตือน agent ให้จดเรื่องที่คุณพิมพ์ว่าอนุญาตไว้ใน `CONTEXT.md` แชทหน้าไม่ถามซ้ำ (ยกเว้นจ่ายเงิน รหัสผ่าน ลบข้อมูลจริง ส่งข้อความในชื่อคุณ) | ทุกครั้งที่พิมพ์ | `auto_allow` |
| ทำงานต่อเมื่อเน็ตกลับมา | รอบจบเพราะเน็ตหลุด รอได้นาน 12 ชั่วโมง | `network_resume` |
| ย้ายแถวเก่าใน `CONTEXT.md` ไปไฟล์เก็บ ไม่ลบทิ้ง | ตอนเปิดแชท | `context_trim` |
| บอกตัวสรุปแชทว่าต้องเก็บอะไร แล้วส่งข้อความล่าสุดของคุณแบบคำต่อคำ ไฟล์ที่เพิ่งแก้ และงานค้างกลับเข้าแชท | เมื่อแชทยาวจนถูกย่อ หรือสั่ง `/compact` | `recompact` |

ปิดเฉพาะโปรเจกต์: ใส่ `{"modules": {"auto_clean": false}}` ใน `.claude/superuser/config.json` เปลี่ยนชื่อเป็นตัวที่จะปิด

**คำสั่งของ Claude Code ที่ช่วยให้แชตสะดวก**

| พิมพ์หรือกด | ได้อะไร |
|---|---|
| `/btw คำถาม` | ถามแทรกโดยงานไม่สะดุด ตอบจากสิ่งที่อยู่ในแชต |
| `/focus` | สลับจอแบบย่อที่เหลือคำถามล่าสุดกับคำตอบ |
| `/copy` | คัดลอกคำตอบล่าสุด |
| `/clear ชื่องาน` | เริ่มแชตใหม่ และตั้งชื่อแชตเดิมไว้หาใน `/resume` |
| `/rewind` | ย้อนแชตหรือไฟล์ที่ Claude แก้ |
| `/voice` | เปิดหรือปิดพิมพ์ด้วยเสียง (ไม่มีภาษาไทย) |
| `/rc` | คุมแชตนี้จากมือถือหรือ claude.ai |
| `Ctrl+S` · `Ctrl+R` | พักข้อความที่พิมพ์ค้าง · ค้นข้อความที่เคยพิมพ์ |

**เรื่องที่สั่งเป็นประโยคธรรมดาได้เลย:** one line per SuperUser plugin that is enabled, taken from the skills you can see now, with one example sentence each. Never list a plugin that is not there.

Source for the Claude Code rows: the [commands](https://code.claude.com/docs/en/commands) and [interactive mode](https://code.claude.com/docs/en/interactive-mode) pages, viewed 2026-12-24.

## With a word: look it up

1. Match the word, in Thai or English, against the names and descriptions of the skills and agents you can see now, plus `/pending` (open work), `/save-state` (save before shutting down), `/go` (carry on) and `/superuser:help`, which your skill list does not show.
2. Show at most 5 matches in a table: `#` · ชื่อ · ช่วยเรื่องอะไร · ประโยคตัวอย่างที่พิมพ์ได้. The best match comes first.
3. No match: say so, and give the nearest one if it really helps. Never make up a name.
