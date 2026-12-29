---
name: handoff-note
description: Use to write a note so a new chat can continue the work, สรุปงานไว้ทำต่อ, ส่งต่องาน, ขึ้นแชทใหม่, จดไว้ก่อน
---

# Write a note for the next chat

The next chat remembers nothing. It only has your note.

1. Look back at this chat. Use only what really happened.
2. Write these parts, in the user's language:
   - **เป้า**: what the user wants, and when it counts as done
   - **เสร็จแล้ว**: each item with its proof (test result, file opened)
   - **ค้างอยู่**: the next step first, with the exact command or action
   - **ไฟล์**: full paths of files to read or change
   - **ตกลงกันแล้ว**: choices and rules the user gave
3. Not checked: write `ยังไม่ได้ตรวจ`. A fact you do not know: write `(รอยืนยัน)`.
4. Give the path of a file instead of copying its content.
5. Save the note to a file if you can, and give its path. If not, show it in one block to copy.
6. Read it as a stranger: can you start the first step without asking? If not, add what is missing.

Example:
```
เป้า: หน้าสมัครสมาชิกใช้ได้ เสร็จเมื่อเทสต์ผ่านครบ
เสร็จแล้ว: ฟอร์มกรอกข้อมูล (เปิดดูแล้ว)
ค้างอยู่: 1. เช็กอีเมลซ้ำใน C:/shop/signup.js
ตกลงกันแล้ว: ไม่ต้องมีสมัครผ่าน Google
ยังไม่ได้ตรวจ: การส่งอีเมลยืนยัน
```

Never:
- put a password, key, ID card number or full account number in the note
- write "as discussed above"
- mark something done without proof
