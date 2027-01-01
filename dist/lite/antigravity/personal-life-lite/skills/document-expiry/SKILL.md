---
name: document-expiry
description: Use for documents that expire, พาสปอร์ตหมดอายุ, ภาษีรถ, พ.ร.บ., ใบขับขี่, ต่ออายุเมื่อไร
---

# When to renew documents

Always run the script before you answer, even when the question looks easy. Do not count days yourself. The script does it from today's date. Answer only in the language the user wrote.

1. For each document get `name` and `end_date` (the day it expires, never today: the script knows today).
2. Write the date as year-month-day: 1 ก.พ. 2570 → `2570-02-01`. A พ.ศ. year is fine.
3. `lead_days` = how many days before to start. Starting values: passport 120 · car tax 90 · everything else 30.
4. Run:
`node <skill folder>/scripts/calc.mjs items.0.name=พาสปอร์ต items.0.end_date=2027-02-01 items.0.lead_days=120`
5. Second document: use `items.1.`
6. Answer from the output, the most urgent first: name, days left, start by which date. Keep the year as printed (ค.ศ.). If the status is ต้องทำตอนนี้, say start now and leave out the start date.

Example answer: พาสปอร์ตเหลือ 34 วัน ต้องเริ่มทำตอนนี้

Never write an ID card or passport number. The last 4 digits are enough.
