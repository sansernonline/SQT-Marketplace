# skill: stock-ratios

Use for the P/E, ROE and D/E of one Thai stock, อ่านงบหุ้น, P/E เท่าไร, ROE ดีไหม, หนี้ต่อทุน, หุ้นแพงไหม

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


---

# skill: trade-review

Use to review closed trades, อัตราชนะ, win rate, expectancy, สรุปผลเทรด, เทรดแล้วกำไรจริงไหม

# Review of closed trades

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user, for each closed trade, oldest first:
   - `r_multiple` = result in R. R = net profit or loss ÷ baht they planned to risk. A loss has a minus: -1
   - `pnl_baht` = net profit or loss in baht
   - Only R, no baht: copy the list into `results`: `node <skill folder>/scripts/calc.mjs results=+2,-1,-1,+1.5`
   - Only totals, "ชนะ 7 ไม้ +1.5R แพ้ 8 ไม้ -1R": `results=1.5x7,-1x8`, and do not give Max drawdown: the order is not known.
2. No R and no planned risk: ask for the planned risk of each trade. Never put baht in `r_multiple`.
3. `capital` = money in the port at the start, baht.
4. Number the trades from 0. Leave out trades still open. Run:
`node <skill folder>/scripts/calc.mjs capital=100000 trades.0.r_multiple=2 trades.0.pnl_baht=2000 trades.1.r_multiple=-1 trades.1.pnl_baht=-1000 trades.2.r_multiple=-1.2 trades.2.pnl_baht=-1200`
5. A trade that broke the user's own rule (moved the stop): add `violation=yes` under that trade's own number, beside its result: `trades.2.violation=yes`. Practice trade only: `trades.2.account=paper`.
6. Check that the number of trades in the output is the number the user gave.
7. Answer from the output: อัตราชนะ, Expectancy, Max drawdown. Expectancy above 0 means a profit on average per trade.
8. Under 20 trades: say it is too few to judge the method.

Example answer: ชนะ 33.3% (1 ใน 3 รายการ) Expectancy -0.07R ต่อรายการ คือเฉลี่ยแล้วขาดทุน พอร์ตลดลงมากสุด 2.20R (2.2% ของทุน) แต่ 3 รายการยังน้อยเกินไปที่จะตัดสินวิธีเทรด

Never tell the user to buy, sell or trade bigger. End with: ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน
