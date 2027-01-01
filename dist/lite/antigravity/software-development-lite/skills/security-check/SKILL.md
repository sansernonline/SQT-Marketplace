---
name: security-check
description: Use to check code for security holes, ตรวจความปลอดภัยโค้ด, โดนแฮกได้ไหม, before shipping
---

# Check code for security holes

Search the code for each row. Open every hit and read it before you report it.

| # | Look for | Safe when |
|---|---|---|
| 1 | Passwords, keys, tokens in code or git | They come from the environment |
| 2 | SQL built with `+`, `%` or `f"..."` | Values are parameters |
| 3 | User text put in HTML (`innerHTML`, `\|safe`) | It is escaped |
| 4 | User text in a shell command (`os.system`, `shell=True`, `exec`) | Arguments are a list, no shell |
| 5 | File paths from the user | The final path is checked to stay in one folder |
| 6 | A page or API that reads or changes data | The server checks who the user is AND that the row is theirs |
| 7 | Uploads | Type and size are checked |
| 8 | Old packages | `npm audit` or `pip-audit` is clean |
| 9 | How user passwords are saved | Hashed with argon2 or bcrypt, never plain text, MD5 or plain SHA |

Report every hole you find, not only the first: what an attacker gets, then the fix. Use only file names the user gave.
**สูง** `api/order.py:18` ต่อ `order_id` เข้า SQL ตรง ๆ → ใช้ parameter
**สูง** `api/order.py:15` ไม่เช็กว่าใครล็อกอินอยู่ ใครก็เปิดดูได้ → เช็กสิทธิ์ก่อนอ่านข้อมูล
**สูง** `pay.js:2` มี key ในโค้ด → ยกเลิก key เดิมที่ผู้ให้บริการ ออกใหม่ แล้วเก็บใน environment variable

- A real key found: tell the user first. It must be changed at the provider. Deleting it from the file is not enough. Show only its last 4 characters.
- A row you could not check: write `ยังไม่ได้ตรวจ`. Never write "ปลอดภัย 100%".

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
