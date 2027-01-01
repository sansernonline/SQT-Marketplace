# skill: fix-bug

Use when something is broken or shows an error, แก้บั๊ก, error, พัง, ใช้ไม่ได้

# Fix a bug at its cause

1. Run the thing that fails. Copy the exact error message.
2. Find the line of the error that names a file in this project, the one nearest to where it broke: in Python the last one, in JavaScript the first one. Open that file at that line. The user only pasted the error: answer with that file and line, the likely cause, and the code to change.
3. Ask: where did the wrong value first appear? Go back until you find that place.
4. Write one line: `Cause: ...`
5. Change only that place. Do not clean up other code.
6. Run the same failing thing again. It must pass now.
7. If it still fails, undo your change and go back to step 3. After 3 tries, stop and list what you tried.

Never hide the error with an empty `try/except` or `catch`. Never say "fixed" before step 6 passes.

End with these 3 lines:
Cause: ราคารวมเป็น 0 เพราะ `qty` เป็นข้อความ ไม่ใช่ตัวเลข
Fix: แปลง `qty` เป็นตัวเลขตอนอ่านไฟล์ (`read_order.py` บรรทัด 12)
Verified: รันคำสั่งเดิมแล้วได้ 350

If you could not run it, write `Verified: not run` and why.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: handoff-note

Use to write a note so a new chat can continue the work, สรุปงานไว้ทำต่อ, ส่งต่องาน, ขึ้นแชทใหม่, จดไว้ก่อน

# Write a note for the next chat

The next chat remembers nothing. It only has your note.

1. Look back at this chat. Use only what really happened.
2. Keep every number, date, name and ban the user gave, in the same words. A problem not solved yet stays under ค้างอยู่.
3. Write these parts, in the user's language:
   - **เป้า**: what the user wants, and when it counts as done
   - **เสร็จแล้ว**: each item with its proof (test result, file opened)
   - **ค้างอยู่**: the next step first, with the exact command or action
   - **ไฟล์**: full paths of files to read or change
   - **ตกลงกันแล้ว**: choices and rules the user gave
4. Not checked: write `ยังไม่ได้ตรวจ`. A fact you do not know: write `(รอยืนยัน)`.
5. Give the path of a file instead of copying its content. Only a path you saw in this chat.
6. Save the note to a file if you can, and give its path. If not, show it in one block to copy.
7. Read it as a stranger: can you start the first step without asking? If not, add what is missing.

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

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
