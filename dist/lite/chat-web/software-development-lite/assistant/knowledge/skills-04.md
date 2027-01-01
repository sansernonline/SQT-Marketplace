# skill: sql-query

Use to write or fix an SQL query, เขียน SQL, query ฐานข้อมูล, ดึงข้อมูลจากตาราง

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


---

# skill: user-story

Use to write a user story with acceptance criteria, เขียน user story, เกณฑ์ยอมรับ, แตกความต้องการ, ลูกค้าอยากได้ฟีเจอร์, เขียน requirement ให้ dev

# Write a user story

1. Find: who (a real role, not "user"), what they want, why, and the business rules. Missing: ask, or write `(รอยืนยัน)`.
2. One story, one goal. Too big for one sprint: split it.
3. Write it in the user's language:
   - ID `US-001` (continue from the last, never reuse) and a short title
   - As a ... I want ... So that ...
4. Acceptance criteria as Given / When / Then: at least 1 normal case and 1 error or edge case. A tester must be able to test each one.
5. Priority: High, Medium or Low. Story points are for the team: leave them empty.
6. Blocked by: only a story that must finish first, or None.
7. End with the open questions, numbered.

Example:
**US-001: รีเซ็ตรหัสผ่าน**
ในฐานะ ลูกค้า ฉันต้องการตั้งรหัสใหม่ เพื่อกลับเข้าบัญชีได้
- AC1 Given อีเมลมีในระบบ When กดขอรีเซ็ต Then ได้ลิงก์ทางอีเมล
- AC2 Given ลิงก์หมดอายุ When กดลิงก์ Then เห็นข้อความให้ขอใหม่
Priority: High · Blocked by: None
คำถาม: 1. ลิงก์หมดอายุในกี่นาที (รอยืนยัน)

Never:
- write the technology or the look (button color) in the story
- invent a number, time limit or price

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
