# skill: api-endpoint

Use to design an HTTP API endpoint, ออกแบบ API, สร้าง endpoint, ส่งข้อมูลเข้าระบบ, API รับอะไรคืนอะไร

# Design an HTTP endpoint

1. Read the project's existing endpoints and follow their style. A missing fact: `(รอยืนยัน)`.
2. Path: plural noun, lowercase with hyphens, `/v1/orders/{id}`. Read `GET`, create `POST`, change part `PATCH`, delete `DELETE`. An action: `POST /v1/orders/{id}/cancel`.
3. Say who may call it. Check on the server that the record is theirs.
4. Write the request and response as JSON examples. Field names `camelCase`, ids as strings, money as string plus currency, time in UTC ending `Z`.
5. A list always has `limit` (default 20, max 100) and `cursor`, inside `{"data": [], "page": {}}`.
6. Errors, same shape everywhere: `status`, `title`, `requestId`, and `errors` with `field`, `code`, `message`.
   400 broken data · 401 not logged in · 403 not allowed · 404 not found · 409 duplicate · 422 breaks a rule · 500 no internal details
7. A `POST` that pays or sends something outside takes an `Idempotency-Key` header, so a retry does not repeat it.

Example:
```
POST /v1/orders          (login required)
{"items":[{"productId":"15","qty":2}]}
201 {"id":"1042","status":"NEW","createdAt":"2026-09-25T09:42:13Z"}
422 {"status":422,"title":"Invalid data","requestId":"a3f9c1b2",
     "errors":[{"field":"items[0].qty","code":"min_value","message":"must be over 0"}]}
```

Never:
- remove or rename a field that callers already use
- show a stack trace or SQL in an error

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: csv-question

Use to answer a question from a CSV or Excel export by running code, วิเคราะห์ CSV, ยอดขายจาก Excel, หายอดรวม, สรุปข้อมูลในไฟล์

# Answer a question from a data file

Every number comes from code output.

1. Write the question in one line. Keep the original file unchanged.
2. Look at the column names and row count first. Do not print names, phones, emails or ID numbers.
3. Write a Python script and run it:
   - read all as text (`dtype=str`), then convert each column
   - encoding `utf-8-sig`, then `cp874` for old Thai files
   - remove `,` from numbers · blank means unknown, not 0 · year above 2400 is BE, subtract 543
   - drop total rows
   - drop a row only when every column, order number too, equals another row. One order can hold many items: keep them. No order number: keep equal rows and say so
   - print how many rows were read and dropped
4. Check: do the parts (months, branches) add up to the grand total?
5. Answer in one sentence with the number, then the limits (missing rows, short period). A guess about the cause: label it `อนุมาน`.
6. A status column: leave out cancelled and refunded rows, and say so.
7. You cannot run code here: give the script and say it was not run. Up to 20 rows in the chat: also add them row by row in writing, and say it was added by hand. Never write made-up output.

Example for a clean file. Add what step 3 and step 6 need, such as total rows and status:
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

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
