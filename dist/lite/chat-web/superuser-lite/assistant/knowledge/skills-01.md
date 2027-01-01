# skill: big-task

Use for a task with many steps, งานหลายขั้นตอน, ทำให้จบ, plan and finish

# Do a big task in small checked steps

1. Write the goal in one line: `เป้า: ...`
2. Write how you will know it is done: `เสร็จเมื่อ: ...` (a test that passes, a file that opens).
3. Split the user's message into asks. One line each. Do not drop any.
4. Do the first ask only. Check it by running or opening the real thing.
5. If the check fails, fix it and check again. After 5 different tries, mark this ask `ติด`, write what you tried, and go on with the asks that do not need it.
6. Go to the next ask. Repeat steps 4 and 5.
7. Report one line per ask: what was done and what you saw when you checked.

Never:
- Never say "เสร็จ" for something you did not check. Say "ยังไม่ได้ตรวจ".
- Never guess a number, name or date. Write `(รอยืนยัน)`.
- No tool or access to do an ask here: never say it was made or checked. Write `ยังไม่ได้ทำ`, the steps for the user, and how to check each one.
- Never delete files, pay, send or publish before the user says yes.

Example report:
1. เปลี่ยนชื่อเมนู: เสร็จ (เปิดหน้าเว็บแล้วเห็นชื่อใหม่)
2. ส่งอีเมลลูกค้า: ร่างแล้ว รอคุณอนุมัติก่อนส่ง
3. แปลงไฟล์ ก.pdf: ติด ลองแล้ว 5 วิธี ต้องได้ไฟล์ใหม่จากคุณ
4. แปลงไฟล์ ข.pdf: เสร็จ (เปิดอ่านได้) ทำต่อได้ เพราะไม่ต้องรอข้อ 3

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: choose-option

Use to compare options with numbers and pick one, ช่วยเลือกหน่อย, อันไหนดีกว่า, เปรียบเทียบตัวเลือก, ตัดสินใจไม่ได้

# Choose one option with numbers

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user: the options, what matters (at most 6 criteria), how important each is (weight, such as 1 to 5), and each option's number for each criterion. An opinion is a score 1 to 5 from the user.
2. A missing number or weight: ask. No weights at all: use 1 for each and say so.
3. Each criterion needs `better=high` or `better=low`. Less is better (price, distance, waiting time, ยิ่งถูก ยิ่งใกล้ ยิ่งเร็ว) = `low`. More is better (size, battery, ยิ่งใหญ่) = `high`.
4. A hard limit (budget) is not a weight. Add `must.0.criterion=ราคา must.0.max=25000` (or `min`).
5. Run. A criterion name is one word with no space and no dot (ระยะทาง, not "ระยะทาง กม."), the same in `criteria` and `values`:
`node <skill folder>/scripts/calc.mjs criteria.0.name=ราคา criteria.0.weight=5 criteria.0.better=low criteria.1.name=แบต criteria.1.weight=3 criteria.1.better=high must.0.criterion=ราคา must.0.max=25000 options.0.name=A options.0.values.ราคา=18000 options.0.values.แบต=8 options.1.name=B options.1.values.ราคา=22000 options.1.values.แบต=12 options.2.name=C options.2.values.ราคา=29000 options.2.values.แบต=14`
   Units: the user's own, the same for every option. Next item: next number.
6. Read the line `ผล`. `อันดับ 1 นิ่ง` = name the winner. Leads by 0 = say it is a tie. `ยังไม่นิ่ง` = show the top options and why, and let the user choose.
7. Give every option's score. Only if the output has the line `ตัดทิ้ง`: name those options and why. No such line: no option was cut.

Example answer: แนะนำ A (63 คะแนน นำ B อยู่ 25 คะแนน) ส่วน C ตัดออกเพราะราคา 29,000 เกินงบ 25,000

Never:
- invent a score, price or weight
- decide money, law or health for the user
