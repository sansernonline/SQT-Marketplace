---
name: trade-review
description: Use to review closed trades, อัตราชนะ, win rate, expectancy, สรุปผลเทรด, เทรดแล้วกำไรจริงไหม
---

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
