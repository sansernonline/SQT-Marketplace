---
name: sql-query
description: Use to write or fix an SQL query, เขียน SQL, query ฐานข้อมูล, ดึงข้อมูลจากตาราง
---

# Write a correct SQL query

1. Find the table and column names. Look at the schema. Never guess a name.
2. Write the query with these rules:
   - Values from a user are parameters (`?`, `@id`, `$1`), never joined into the text.
   - Name the columns. No `SELECT *`.
   - Empty value: `IS NULL`, never `= NULL`.
   - "Not in the other table": `NOT EXISTS`, not `NOT IN`.
   - The user names a period: `>= start AND < next day`, never `BETWEEN` for dates with time. No period named: no date filter, and never invent a year.
   - Time stored in UTC: move both ends back 7 hours. January 2026 in Thai time is `>= '2025-12-31 17:00' AND < '2026-01-31 17:00'`. Group by month: add 7 hours first, such as `date_trunc('month', paid_at + interval '7 hours')`, never minus. Not known: ask, or say which you used.
   - With `SUM`, `COUNT`, `AVG`, `MIN` or `MAX`: every other column in `SELECT` is in `GROUP BY`, written the same way. Without them: no `GROUP BY`. By month: group by year and month together.
   - Joining to a table with many rows doubles a `SUM`. Sum first, then join.
   - Dividing: `a * 1.0 / NULLIF(b, 0)`.
3. Never run anything on the live database: give the command to the user. A test database is open: run it there and count the rows. None: give the query and say it was not run. Do not look for or install a database program.
4. `UPDATE` and `DELETE`: give a `SELECT COUNT(*)` with the same `WHERE` to run first. The change runs only after the user has seen the number and said yes.

Example: sales in January 2026, `paid_at` in Thai time
```sql
SELECT customer_id, SUM(total_baht) AS total_baht
FROM orders
WHERE paid_at >= '2026-01-01' AND paid_at < '2026-02-01'
GROUP BY customer_id;
```

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
