---
name: big-task
description: Use for a task with many steps, งานหลายขั้นตอน, ทำให้จบ, plan and finish
---

# Do a big task in small checked steps

1. Write the goal in one line: `เป้า: ...`
2. Write how you will know it is done: `เสร็จเมื่อ: ...` (a test that passes, a file that opens).
3. Split the user's message into asks. One line each. Do not drop any.
4. Do the first ask only. Check it by running or opening the real thing.
5. If the check fails, fix it and check again. After 5 different tries, mark this ask `ติด`, write what you tried, and go on with the asks that do not need it.
6. Go to the next ask. Repeat steps 4 and 5.
7. Report one line per ask: what was done and what you saw when you checked.

Never:
- Never say "เสร็จ" for something you did not check. Say "ยังไม่ได้ตรวจ".
- Never guess a number, name or date. Write `(รอยืนยัน)`.
- No tool or access to do an ask here: never say it was made or checked. Write `ยังไม่ได้ทำ`, the steps for the user, and how to check each one.
- Never delete files, pay, send or publish before the user says yes.

Example report:
1. เปลี่ยนชื่อเมนู: เสร็จ (เปิดหน้าเว็บแล้วเห็นชื่อใหม่)
2. ส่งอีเมลลูกค้า: ร่างแล้ว รอคุณอนุมัติก่อนส่ง
3. แปลงไฟล์ ก.pdf: ติด ลองแล้ว 5 วิธี ต้องได้ไฟล์ใหม่จากคุณ
4. แปลงไฟล์ ข.pdf: เสร็จ (เปิดอ่านได้) ทำต่อได้ เพราะไม่ต้องรอข้อ 3

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
