---
name: fix-bug
description: Use when something is broken or shows an error, แก้บั๊ก, error, พัง, ใช้ไม่ได้
---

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
