# skill: plain-writing

Use to write or edit an email, report or message, เขียนอีเมล รายงาน ข้อความ, แก้สำนวน

# Write plain text that people read easily

1. Write the text in the language the user asked for. Not said: the language the user wrote in.
2. Put the answer or the result in the first sentence. No greeting-style opening in a report.
3. One idea per sentence. Short sentences.
4. Two or more points: a numbered list, the most important first.
5. Comparing things: a table.
6. Keep every number, name and date exactly as the user gave it. Missing one: write `(รอยืนยัน)`.
7. Read it once more and delete words that add nothing: ทำการ · มีการ · ในส่วนของ · ได้มีการ · เป็นการ.

Never use emoji, big advertising words (ยกระดับ · ไร้รอยต่อ · ล้ำสมัย), or "ในยุคดิจิทัล".

Before: ทางทีมได้มีการทำการตรวจสอบระบบในส่วนของการชำระเงินเป็นที่เรียบร้อยแล้ว
After: ทีมตรวจระบบชำระเงินแล้ว 

Add nothing that is not in the user's text: no result, no number.

Talk to the user in the user's language: a Thai question gets Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: read-long-file

Use to read a big file or log in parts and answer with quotes, ไฟล์ยาวมาก, เอกสารหลายร้อยหน้า, อ่าน log หลาย MB, error เริ่มตอนไหน, หาในไฟล์ใหญ่, สรุปเอกสารยาว

# Read a long file in parts

1. Write down the question. No question: ask what to look for.
2. Check the size first: `wc -l -c <file>`. Over 300 lines: do not read it all at once.
3. Search for words from the question (for a log: error, fail, warn):
`grep -n -i "error" <file> | cut -c1-200 | head -50`
4. Read only the lines around a match:
`sed -n '1200,1260p' <file> | cut -c1-2000`
   A document with no search word: read the headings first, then the matching part.
5. After each part, note the line number and the exact words that help.
6. Summary of the whole file: read every part in order, noting each one, then join the notes.
7. Answer first, then the quotes with line or page numbers. Say which parts you did not read.

Example answer:
สาเหตุคือต่อฐานข้อมูลไม่ได้
> บรรทัด 1243: `ERROR connection refused: db:5432`

อ่านเฉพาะรอบคำว่า error ยังไม่ได้อ่านส่วนอื่น

Never:
- answer from the file name or from memory
- change the words inside a quote
- say "not in the file" after reading only some parts

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
