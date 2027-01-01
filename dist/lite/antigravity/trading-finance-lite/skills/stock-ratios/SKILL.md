---
name: stock-ratios
description: Use for the P/E, ROE and D/E of one Thai stock, อ่านงบหุ้น, P/E เท่าไร, ROE ดีไหม, หนี้ต่อทุน, หุ้นแพงไหม
---

# Ratios of one Thai stock

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get these from the user, from the company's statement (งบการเงินรวม). Missing: ask. Never use figures from memory.
   - `symbol` · `price` = baht per share · `priceDate` · `statementDate` = end date of the statement. No `priceDate`: use today. No `statementDate`: ask, and never put today as the statement date
   - `netProfit` = profit (ส่วนของบริษัทใหญ่) of 12 months (4 quarters added), not 1 quarter
   - `equity` = ส่วนของผู้ถือหุ้นบริษัทใหญ่ · `totalLiabilities` = หนี้สินรวม
   - `unit` = unit of those 3 numbers. The user says ล้าน: `unit=1000000` and copy each number as said, 1,240 ล้าน = `1240`, 1.2 พันล้าน = `1200`, 1.2 หมื่นล้าน = `12000`. พันบาท: 1000
   - `shares` = number of shares, all digits. 1,000 ล้านหุ้น = 1000000000
2. The user names a special profit inside `netProfit` (กำไรพิเศษ, ขายที่ดิน): add `oneOff=` the number, same unit. A special loss has a minus. Not named: leave `oneOff` out and do not ask.
   Other companies: leave `sector` out. A bank: add `sector=bank`. Insurance: `sector=insurance`. D/E is not used for them.
3. Run:
`node <skill folder>/scripts/calc.mjs symbol=AAA statementDate=2026-09-30 price=40 priceDate=2026-11-07 unit=1000000 shares=1000000000 netProfit=2500 equity=20000 totalLiabilities=15000`
4. Answer with P/E, ROE and D/E from the table, and both dates. With `oneOff`: give the P/E after ตัดกำไรพิเศษแล้ว first, and check that the baht taken out is what the user said.
5. Pass on every line under "จุดที่ต้องเปิดงบดู".
6. "Is it cheap?": say to compare with the same company's past and with its own sector. Give no verdict.

Example answer: AAA มี P/E 16.0 เท่า ROE 12.5% D/E 0.75 เท่า (งบ ณ 2026-09-30 ราคา ณ 2026-11-07)

Never say buy, sell, hold, cheap or expensive. End with: ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน
