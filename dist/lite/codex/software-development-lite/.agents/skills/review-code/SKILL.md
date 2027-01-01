---
name: review-code
description: Use to review code or a diff, รีวิวโค้ด, ตรวจโค้ด, ดูโค้ดให้หน่อย
---

# Review code

1. Read what the change is for. Then read the whole changed code.
2. Look for these, in this order:
   1. Wrong result: wrong condition, a loop that skips the first or last item (lists start at 0, so `range(1, n)` skips one), empty or null value, wrong unit.
   2. Unsafe: user text joined into SQL or HTML, a password in the code, no permission check.
   3. Lost data: an error that is hidden, a file or row overwritten.
   4. Hard to read: only when it would cause a mistake.
3. For each problem, find a real input that breaks it. No such input: do not report it.
4. Report at most 5 problems, the worst first. Found more: say how many are left.

Use this form for each:
**สูง** `cart.js:42` ถ้าตะกร้าว่าง `items[0].price` จะ error → เช็ก `items.length` ก่อน

Levels: สูง (wrong result, unsafe, lost data) · กลาง · ต่ำ.

Only when the list is empty: say `ไม่พบปัญหา` and what you checked. Do not praise. Do not change the code unless asked.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
