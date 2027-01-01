---
name: position-size
description: Use for how many shares to buy, ซื้อกี่หุ้น, ตัดขาดทุน, stop loss, ขนาดไม้
---

# How many shares to buy

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get 3 numbers from the user:
   - `capital` = all money in the port, baht
   - `entry` = buying price
   - `stop` = price where they sell at a loss. 5% below 20 = 19, not 5
   - The user gives the broker fee in %: add `feePct=0.2`. The fee is before VAT: `feePctBeforeVat=0.2` instead. In baht for one share, buy and sell: `costPerShare=`. Not given: say the loss does not include fees.
2. No stop price: ask for it and do not give a number of shares.
3. Run: `node <skill folder>/scripts/calc.mjs capital=200000 entry=20 stop=19`
4. The risk is 1% of the port. If the user says 2%, add `riskPct=2`. Never go above 2. One share is at most 10% of the port, so the real risk can be under 1%: say so. Only when the user names a limit for one share in % of the port, such as 20%: add `maxPositionPct=20`. Lots of 100 are already counted.
5. Answer with the number after **ผล:** and the money at risk, both from the output.

Example answer: ซื้อได้ 1,000 หุ้น มูลค่า 20,000 บาท ถ้าถึงจุดตัดขาดทุนจะเสีย 1,000 บาท (ยังไม่รวมค่าธรรมเนียม)

Never say the price will go up. Never tell the user to buy. End with: ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน
