# skill: screen-layout

Use to plan or build a simple app or web screen, ออกแบบหน้าจอ, ทำหน้าเว็บ, ทำฟอร์ม, จัด UI ให้ใช้ง่าย

# Plan a simple screen

1. Name the one job of the screen in one sentence.
2. The project already has screens: copy their colors, fonts and layout.
3. Ask only what the system cannot know. Fill in the logged-in user, compute totals, and start with the usual answer (today, last used).
4. The user listed the fields or gave a mockup: keep them all. Otherwise remove every field or step the job works without. Rare options go under "เพิ่มเติม".
5. One main button. Other buttons look weaker. Use the user's words, with text on unclear icons.
6. Spacing from 4 8 12 16 24 32 48 64 px. At most 5 text sizes. Text contrast at least 4.5:1.
7. Plan the states: empty (why, and a button), loading, error (cause and next step, beside the field), partial, success.
8. Phone, one hand: main button at the bottom, buttons 48 px or taller. A long list: a search box, a filter by status, the newest first, 1 card per item on a phone.
9. Count the taps and fields of the main path. Show the plan, then build it and open it to check.

Example plan:
```
งาน: พนักงานบันทึกค่าใช้จ่าย 1 รายการ
ช่อง: จำนวนเงิน · หมวด (เลือกอันล่าสุดไว้) · รูปใบเสร็จ
เติมเอง: วันที่ = วันนี้ · ชื่อ = ผู้ที่ล็อกอิน
ปุ่มหลัก: บันทึก
ว่าง: "ยังไม่มีรายการ" + ปุ่ม เพิ่มรายการ
ผิดพลาด: "กรอกจำนวนเงินเป็นตัวเลข" ใต้ช่อง
เส้นทาง: 3 ช่อง 1 ปุ่ม
```

Never:
- turn every database column into an input
- show an error by color alone
- add a button that does nothing

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: security-check

Use to check code for security holes, ตรวจความปลอดภัยโค้ด, โดนแฮกได้ไหม, before shipping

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
