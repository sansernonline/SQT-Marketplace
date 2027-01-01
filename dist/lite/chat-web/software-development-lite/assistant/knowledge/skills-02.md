# skill: design-table

Use to design or change a database table, ออกแบบตาราง, ออกแบบฐานข้อมูล, เพิ่มคอลัมน์, เก็บข้อมูลยังไง

# Design a database table

1. Ask what is stored and how tables relate. Look at existing tables and keep their style.
2. Names: `snake_case`, table plural (`orders`), foreign key `customer_id`. Avoid `user` and `order` as names.
3. Every table has `id` (bigint), `created_at` and `updated_at` (time with time zone).
4. Types:
   - money: `numeric(19,4)` plus `currency char(3)`, never float
   - event time: store UTC · birthday or due date: `date` · years: CE, not BE
   - a price that can change: copy it into the item row as `unit_price` when it is sold
   - status: text with `CHECK`, never a bare number
5. Put rules in the database: `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`. Delete rule `RESTRICT`; `CASCADE` only for parts such as order items.
6. Add an index on every foreign key.
7. Mark personal data columns. Do not store ID card or card numbers that are not needed. ID number needed: encrypt it, such as `national_id_enc bytea NOT NULL` (the app encrypts, the key is not in the database), plus `national_id_hash bytea UNIQUE` (HMAC) to search or stop repeats. Never `char(13)`. Payment card: keep only the provider's token.
8. Show the SQL. Do not run it on real data without the user's yes.

Example (PostgreSQL):
```sql
CREATE TABLE orders (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id  bigint NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  total_amount numeric(19,4) NOT NULL CHECK (total_amount >= 0),
  currency     char(3) NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_orders_customer_id ON orders (customer_id);
```

Never:
- invent a column the user did not need
- drop or rename a column in use without a plan to move the data

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: review-code

Use to review code or a diff, รีวิวโค้ด, ตรวจโค้ด, ดูโค้ดให้หน่อย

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
