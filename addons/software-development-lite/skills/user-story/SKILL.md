---
name: user-story
description: Use to write a user story with acceptance criteria, เขียน user story, เกณฑ์ยอมรับ, แตกความต้องการ, ลูกค้าอยากได้ฟีเจอร์, เขียน requirement ให้ dev
---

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
