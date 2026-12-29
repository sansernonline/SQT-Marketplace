---
name: csv-question
description: Use to answer a question from a CSV or Excel export by running code, วิเคราะห์ CSV, ยอดขายจาก Excel, หายอดรวม, สรุปข้อมูลในไฟล์
---

# Answer a question from a data file

Every number comes from code output. Never count or add in your head.

1. Write the question in one line. Keep the original file unchanged.
2. Look at the column names and row count first. Do not print names, phones, emails or ID numbers.
3. Write a Python script and run it:
   - read all as text (`dtype=str`), then convert each column
   - encoding `utf-8-sig`, then `cp874` for old Thai files
   - remove `,` from numbers · blank means unknown, not 0 · year above 2400 is BE, subtract 543
   - drop total rows and duplicate rows
   - print how many rows were read and dropped
4. Check: do the parts (months, branches) add up to the grand total?
5. Answer in one sentence with the number, then the limits (missing rows, short period). A guess about the cause: label it `อนุมาน`.
6. Python or a library is missing: say the data was not calculated. Do not guess.

Example (the numbers must come from your run):
```python
import pandas as pd
df = pd.read_csv("sales.csv", dtype=str, encoding="utf-8-sig")
amount = pd.to_numeric(df["amount"].str.replace(",", ""))
print("rows", len(df), "blank", amount.isna().sum())
print(amount.groupby(df["branch"]).sum(), amount.sum())
```
Example answer: สาขาสยามขายมากที่สุด <ยอดจากผลรัน> บาท (อ่าน <n> แถว ว่าง <n> แถว)

Never:
- edit the source file
- give a number the output does not show
