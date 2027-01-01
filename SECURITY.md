# นโยบายความปลอดภัย

## แจ้งช่องโหว่

แจ้งผ่าน [Report a vulnerability](https://github.com/sansernonline/SQT-Marketplace/security/advisories/new) ในหน้า Security ของ repo `sansernonline/SQT-Marketplace` บน GitHub · อย่าเปิด issue สาธารณะสำหรับช่องโหว่ · ใส่ plugin ที่เกี่ยว ขั้นที่ทำซ้ำได้ และผลที่เห็น

## สิ่งที่ plugin ทำกับเครื่อง

มีเพียง plugin `superuser` ที่มี hook (`plugins/superuser/hooks/hooks.json`) · อีก 5 plugin (`e-commerce` · `graphic-design` · `personal-life` · `software-development` · `trading-finance`) มีไฟล์ข้อความ (skill · agent · playbook) กับสคริปต์ที่ Claude รันเมื่องานต้องใช้ ไม่มี hook และไม่มีอะไรรันเอง · ส่วนเสริม `weekly-lessons` ใน `extension/` มี hook ของตัวเองที่อ่าน log ในเครื่องและเขียนไฟล์สถานะ `weekly-lessons.json` ไม่ใช้เครือข่าย

| ส่วนของ hook | อ่าน | เขียน | รันอะไร |
|---|---|---|---|
| `superuser-hook.mjs` (ทุก event: session เริ่ม · ข้อความผู้ใช้ · ก่อน/หลังใช้ tool · จบ · ขอสิทธิ์) | ข้อความที่ Claude Code ส่งให้ hook · transcript ของ session · ไฟล์ตั้งค่าใน `.claude/superuser/` ของโฟลเดอร์งาน · `~/.claude/CLAUDE.md` และ `~/.claude/superuser-style.md` · `~/.claude/superuser/` | `.claude/superuser/` ของโฟลเดอร์งาน (log · inbox · requests · ย้ายแถวเก่าใน `CONTEXT.md` ไป `HISTORY.md` และ `CONTEXT-archive.md`) · `~/.claude/superuser/` · ไฟล์สถานะสั้นใน temp ของระบบ | `git rev-parse` (ชื่อ branch) · `git status` ก่อน push · ตัวตรวจใน `scripts/check/` ของ repo ก่อน commit · `node --check` กับไฟล์ที่เพิ่งแก้ · `node` อีกตัวเพื่อถามทะเบียนแพ็กเกจ (`package_check`) · `sweep.mjs` เบื้องหลัง (แถวถัดไป) · สคริปต์ที่คุณวางเองเมื่อเปิดโมดูล `listeners` |
| `sweep.mjs` (โมดูล `auto_clean` · ตอนเปิดแชทและจบรอบ อย่างมากทุก 6 ชั่วโมง หรือทุก 1 ชั่วโมงเมื่อดิสก์เหลือไม่ถึง 20 GB) | โปรเจกต์ที่เปิดอยู่: `.claude/superuser/` · `docs/` · `.workspace/` · worktree อื่นของ repo เดียวกัน | **ลบ** (1) โฟลเดอร์งานใน `.workspace/` ที่จดว่าเสร็จและเงียบ 1 วัน หรือไม่มีใครอ้างถึงและเงียบ 14 วัน (2) ไฟล์ใน temp ของระบบที่งานนั้นจดไว้ใน `paths.txt` (3) ของที่ build ใหม่ได้ทั่วโปรเจกต์ เช่น `node_modules` ที่มี lock file `obj` `.next` เมื่อเงียบ 14 วัน · ดิสก์เหลือไม่ถึง 20 GB รอสั้นลงเป็น 2 ชั่วโมง 7 วัน และ 3 วัน · เว้น `keep/` `backup/` patch และ repo · เขียนผลลง `log/sweep.json` | `git` แบบอ่านอย่างเดียว · อ่านรายชื่อโปรแกรมที่เปิดอยู่ (`powershell` บน Windows · `ps` บนระบบอื่น) เพื่อไม่ลบของที่ใช้อยู่ |
| `network-resume.mjs` (เมื่อรอบจบเพราะเน็ตหลุด) | ข้อความ error ที่ Claude Code ส่งให้ | ไฟล์สถานะใน temp ของระบบ | ไม่รันอะไร · เปิดการเชื่อมต่อทดสอบ (ดูข้อถัดไป) |
| `compact-keep.mjs` (ก่อนและหลังแชทถูกย่อ) | transcript ของแชทนั้น 8 MB ท้าย · `CONTEXT.md` และ `requests.jsonl` ใน `.claude/superuser/` | ไม่เขียนไฟล์ · ส่งข้อความกลับเข้าแชทเดิมเท่านั้น โดยตัดข้อความที่วางมาและข้อมูลลับตามแบบที่รู้จัก | ไม่รันอะไร |
| `ui-scan-hook.mjs` (หลังแก้ไฟล์ UI) | ไฟล์ UI ที่เพิ่งแก้ | แคชผลสแกนใน temp ของระบบ | `python` รัน `slop_scan.py` ที่มากับ plugin กับไฟล์นั้น |
| `code-pattern-warn.mjs` (หลังเขียนโค้ด) | ข้อความที่เพิ่งเขียน | ไฟล์จดว่าเตือนข้อไหนไปแล้วใน temp ของระบบ | ไม่รันอะไร |
| `statusline.mjs` (ถ้าผู้ใช้ตั้งเป็น status line เอง) | ข้อมูล session ที่ Claude Code ส่งมา · โควตาใน `~/.claude/superuser/quota/` | log สถานะใน `.claude/superuser/log/` (เมื่อเปิดโมดูล log) | `git branch --show-current` และ `git status --porcelain -uno` |

- hook ใช้เครือข่าย 2 จุด ไม่ส่งข้อความ โค้ด หรือคีย์ของคุณ (ตรวจโค้ด 2026-12-29): (1) `network_resume` เปิดการเชื่อมต่อไป `api.anthropic.com` หรือที่ตั้งใน `ANTHROPIC_BASE_URL` แล้วปิด เพื่อดูว่าเน็ตกลับมาหรือยัง (2) `package_check` ถาม `registry.npmjs.org` หรือ `pypi.org` ว่ามีแพ็กเกจชื่อนั้นไหมก่อนติดตั้ง ชื่อแพ็กเกจจึงไปถึงทะเบียนนั้น · ปิดแต่ละตัวได้ด้วย `false`
- log ลบข้อมูลลับตามแบบที่รู้จักก่อนเขียน และตัดโฟลเดอร์บ้านเป็น `~`
- hook จับ error ทุกจุดและออกด้วย 0 จึงไม่ทำให้งานหลักล้ม
- ปิดโมดูลของ hook ทีละตัวได้ที่ `.claude/superuser/config.json` (รายการใน `plugins/superuser/skills/superuser/references/modules.md`) · ปิดสแกนโค้ดทั้งเครื่องด้วย `SQT_CODE_PATTERNS=off` · ปิดการอนุมัติอัตโนมัติด้วย `SUPERUSER_AUTO_ALLOW=0`
- hook รันด้วยสิทธิ์ของผู้ใช้เครื่อง: อ่านโค้ดใน `plugins/superuser/hooks/` ก่อนติดตั้งในเครื่องที่ไว้ใจน้อย

## ประกาศ network ใน plugin.json

schema ทางการมี field `network` (ประกาศโฮสต์ ไม่ได้บล็อกหรืออนุญาตอะไร) · plugin ชุดนี้ยังไม่ประกาศ · โฮสต์ที่ `superuser` ติดต่ออยู่ในรายการข้างบน
