---
name: debt-payoff
description: Use to plan paying off several debts, ปลดหนี้, หนี้บัตรเครดิต, จ่ายก้อนไหนก่อน
---

# Plan to pay off debts

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get `budget` = baht per month for all debts together.
2. For each debt get:
   - `name` · `balance` = baht still owed
   - `rate` = interest % per year. 2% a month = 24
   - `min` = lowest payment per month, baht (a % of the balance: use `minPct` instead)
3. Run:
`node <skill folder>/scripts/calc.mjs budget=8000 debts.0.name=card debts.0.balance=15000 debts.0.rate=16 debts.0.min=1000 debts.1.name=loan debts.1.balance=50000 debts.1.rate=24 debts.1.min=2000`
4. In the output, avalanche = pay the highest interest first (cheapest). snowball = pay the smallest debt first (quick win).
5. The first sentence names the debt to pay first: the one with the highest interest, unless the user wants the smallest debt gone first. Then how many months, total interest, and the difference between the 2 ways.

If the budget is lower than all the minimum payments together, say so. Tell the user to ask each lender to restructure the debt (ปรับโครงสร้างหนี้) before missing a payment; help line: ธปท. 1213. คลินิกแก้หนี้ (1443) takes only debts unpaid for more than 120 days. Never advise a new loan from an app or outside the system.
