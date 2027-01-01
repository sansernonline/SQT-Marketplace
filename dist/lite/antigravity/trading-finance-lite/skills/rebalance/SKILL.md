---
name: rebalance
description: Use to rebalance a portfolio whose share % moved off its target, ปรับพอร์ต, หุ้นขึ้นเกินเป้าต้องขายเท่าไร, หุ้นกี่เปอร์เซ็นต์ของพอร์ต
---

# Bring a portfolio back to its target

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user, for each group (หุ้น, ตราสารหนี้, เงินสด):
   - `holdings.<name>` = value now, baht
   - `target.<name>` = target %. All targets together = 100.
2. Money added each month: `monthlyDca`. None: leave it out.
3. Use the same names in both, with no spaces. Run:
`node <skill folder>/scripts/calc.mjs holdings.หุ้น=780000 holdings.ตราสารหนี้=320000 target.หุ้น=60 target.ตราสารหนี้=40 monthlyDca=10000`
4. No target given: ask for it. Do not choose one for the user.
5. Answer from the output: which group is over, which is under, how many baht to move. Less than 5 points away: say no change is needed.
6. Never tell the user to sell RMF, ThaiESG or SSF before the holding time ends: the tax they saved must be paid back. Move other funds or new money.
7. Say that selling has fees and may have tax. New money first is cheaper than selling.

End with: ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน
