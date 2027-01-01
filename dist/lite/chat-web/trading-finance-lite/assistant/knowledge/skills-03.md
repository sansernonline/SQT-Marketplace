# skill: rebalance

Use to rebalance a portfolio whose share % moved off its target, ปรับพอร์ต, หุ้นขึ้นเกินเป้าต้องขายเท่าไร, หุ้นกี่เปอร์เซ็นต์ของพอร์ต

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


---

# skill: refinance

Use to compare a home loan refinance, รีไฟแนนซ์บ้าน, ลดดอกเบี้ยบ้าน, ย้ายธนาคารดอกถูกกว่า, ค่าจดจำนอง, คุ้มไหม

# Is a refinance worth it?

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get these from the user:
   - `balance` = baht still owed · `payment` = baht paid per month
   - `stay.rate` = interest now, % per year
   - for each offer: `name`, `rate` = new interest %, `cost` = all costs to move, baht
2. No cost given: ask. A free offer still has costs, such as the mortgage fee and the appraisal.
3. Run:
`node <skill folder>/scripts/calc.mjs balance=2400000 payment=18000 stay.rate=6.5 options.0.name=A options.0.rate=3.2 options.0.cost=28200`
4. It compares 36 months. Another length: add `months=24`. Second offer: `options.1.`
   The rate changes by year: do not average it. Instead of `options.0.rate` give each period: `options.0.rates.0.months=12 options.0.rates.0.rate=2.5 options.0.rates.1.rate=4.5`
5. Answer from the output: money saved after costs (the column "ดีกว่า อยู่เฉย ๆ"; copy it, do not add or subtract), and the month it breaks even (คุ้มทุน).
6. Say: ask the present bank for a lower rate first (รีเทนชัน), and check the penalty for leaving early in the contract.

Example answer: ย้ายไป A ประหยัด 211,332 บาทใน 3 ปี คุ้มทุนในเดือนที่ 5
