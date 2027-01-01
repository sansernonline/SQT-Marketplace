---
name: design-table
description: Use to design or change a database table, ออกแบบตาราง, ออกแบบฐานข้อมูล, เพิ่มคอลัมน์, เก็บข้อมูลยังไง
---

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
