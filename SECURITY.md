# นโยบายความปลอดภัย

## แจ้งช่องโหว่

แจ้งผ่านหน้า Security ของ repo `sansernonline/SQT-Marketplace` บน GitHub (Report a vulnerability) อย่าเปิด issue สาธารณะสำหรับช่องโหว่ · ใส่ plugin ที่เกี่ยว ขั้นที่ทำซ้ำได้ และผลที่เห็น

(รอยืนยัน · ผู้ใช้: เปิด private vulnerability reporting ใน Settings > Code security ของ repo ถ้ายังไม่เปิด · ถ้าไม่เปิด ให้เจ้าของระบุช่องทางอื่นแทนบรรทัดนี้)

## สิ่งที่ plugin ทำกับเครื่อง

มีเพียง plugin `superuser` ที่มี hook (`plugins/superuser/hooks/hooks.json`) · อีก 5 plugin (`e-commerce` · `graphic-design` · `personal-life` · `software-development` · `trading-finance`) มีแค่ไฟล์ข้อความ (skill · agent · playbook) ไม่มี hook ไม่มี script ที่รันเอง

| ส่วนของ hook | อ่าน | เขียน | รันอะไร |
|---|---|---|---|
| `superuser-hook.mjs` (ทุก event: session เริ่ม · ข้อความผู้ใช้ · ก่อน/หลังใช้ tool · จบ · ขอสิทธิ์) | ข้อความที่ Claude Code ส่งให้ hook · transcript ของ session · ไฟล์ตั้งค่าใน `.claude/superuser/` ของโฟลเดอร์งาน · `~/.claude/CLAUDE.md` และ `~/.claude/superuser-style.md` · `~/.claude/superuser/` | `.claude/superuser/` ของโฟลเดอร์งาน (log · inbox · requests) · `~/.claude/superuser/` · ไฟล์สถานะสั้นใน temp ของระบบ | `git rev-parse --abbrev-ref HEAD` อย่างเดียว (หาชื่อ branch) |
| `ui-scan-hook.mjs` (หลังแก้ไฟล์ UI) | ไฟล์ UI ที่เพิ่งแก้ | แคชผลสแกนใน temp ของระบบ | `python` รัน `slop_scan.py` ที่มากับ plugin กับไฟล์นั้น |
| `code-pattern-warn.mjs` (หลังเขียนโค้ด) | ข้อความที่เพิ่งเขียน | ไฟล์จดว่าเตือนข้อไหนไปแล้วใน temp ของระบบ | ไม่รันอะไร |
| `statusline.mjs` (ถ้าผู้ใช้ตั้งเป็น status line เอง) | ข้อมูล session ที่ Claude Code ส่งมา · โควตาใน `~/.claude/superuser/quota/` | log สถานะใน `.claude/superuser/log/` (เมื่อเปิดโมดูล log) | `git branch --show-current` และ `git status --porcelain -uno` |

- hook ไม่เรียกเครือข่าย: ในโค้ดของ hook ไม่มี `fetch` `http` `net` และไม่เรียก `curl` (ตรวจ 2026-12-10)
- log ลบข้อมูลลับตามแบบที่รู้จักก่อนเขียน และตัดโฟลเดอร์บ้านเป็น `~`
- hook จับ error ทุกจุดและออกด้วย 0 จึงไม่ทำให้งานหลักล้ม
- ปิดโมดูลของ hook ทีละตัวได้ที่ `.claude/superuser/config.json` (รายการใน `plugins/superuser/skills/superuser/references/modules.md`) · ปิดสแกนโค้ดทั้งเครื่องด้วย `SQT_CODE_PATTERNS=off` · ปิดการอนุมัติอัตโนมัติด้วย `SUPERUSER_AUTO_ALLOW=0`
- hook รันด้วยสิทธิ์ของผู้ใช้เครื่อง: อ่านโค้ดใน `plugins/superuser/hooks/` ก่อนติดตั้งในเครื่องที่ไว้ใจน้อย

## ประกาศ network ใน plugin.json

schema ทางการมี field `network` (ประกาศโฮสต์ ไม่ได้บล็อกหรืออนุญาตอะไร) · plugin ชุดนี้ไม่เรียกโฮสต์ใด จึงไม่ประกาศ
