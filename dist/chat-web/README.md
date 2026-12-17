# ChatGPT Custom GPT · Gemini บนเว็บ

> สร้างอัตโนมัติโดย scripts/build/build-targets.mjs · ห้ามแก้ไฟล์ในโฟลเดอร์นี้โดยตรง

1 โฟลเดอร์ `<plugin>/<บทบาท>/` = 1 บทบาท มี `instructions.md` กับ `knowledge/` รวมไม่เกิน 10 ไฟล์

## Gemini บนเว็บ (gemini.google.com)

Google กำลังเลิก Gem และเปลี่ยนเป็น skill (บัญชีส่วนตัวเริ่มพฤศจิกายน 2026 · Gem เดิมจะถูกย้ายเป็น skill ให้เอง) จึงใช้ได้ 2 แบบ (ยังไม่ได้ลองกับบัญชีจริง)

- **อัปทั้งโฟลเดอร์ ใช้ในแชตเดียว:** ในช่องแชต กด Add files → More Uploads → Import Code → Upload folder แล้วเลือกโฟลเดอร์บทบาท เช่น `software-development/developer/` จากนั้นพิมพ์ว่า "ทำตาม instructions.md ตลอดแชตนี้" · ทุกโฟลเดอร์มีไม่เกิน 10 ไฟล์ เพราะ Gemini นับไฟล์ในโฟลเดอร์รวมกับเพดาน 10 ไฟล์ต่อข้อความ
- **ใช้ซ้ำทุกแชต (skill):** สร้าง skill ใหม่ ใช้เนื้อหา `instructions.md` เป็นคำสั่งของ skill แล้วเพิ่มทุกไฟล์ใน `knowledge/` (ในหน้าต่างเลือกไฟล์กด Ctrl+A) · ไฟล์รวมไม่เกิน 100 MB ต่อ skill · เพิ่มไฟล์จาก Google Drive ก็ได้ และไฟล์จาก Drive อัปเดตให้ skill เอง

แหล่ง (อ่าน 2026-12-16): [อัปโหลดไฟล์และโฟลเดอร์](https://support.google.com/gemini/answer/14903178) · [skill แทน Gem](https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/) · [เพิ่มไฟล์จาก Drive เข้า skill](https://workspaceupdates.googleblog.com/2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html)

## ChatGPT Custom GPT

1. คัดลอก `instructions.md` ไปวางในช่อง Instructions
2. อัปโหลดทุกไฟล์ใน `knowledge/` เป็นไฟล์ความรู้ (Knowledge)

ขีดจำกัดที่ใช้ตอนสร้าง: Instructions ไม่เกิน 8000 ตัวอักษร (Custom GPT) ·
ไฟล์ความรู้ไม่เกิน 9 ไฟล์

บทบาทที่ยาวเกินช่อง Instructions → ย้ายเนื้อหาไปไว้ใน `knowledge/00-role.md`:
`e-commerce/learning-reviewer`, `e-commerce/reviewer`, `graphic-design/learning-reviewer`, `graphic-design/reviewer`, `personal-life/learning-reviewer`, `personal-life/reviewer`, `software-development/developer`, `software-development/devops-engineer`, `software-development/qa-tester`, `software-development/reverse-engineer`, `software-development/solution-architect`, `software-development/system-analyst`, `software-development/technical-writer`, `software-development/learning-reviewer`, `software-development/reviewer`, `superuser/learning-reviewer`, `superuser/reviewer`, `trading-finance/learning-reviewer`, `trading-finance/reviewer`

ข้อจำกัด: หน้าเว็บรันสคริปต์ใน skill ไม่ได้ และไม่มีคำสั่งสำเร็จรูป (slash command)
