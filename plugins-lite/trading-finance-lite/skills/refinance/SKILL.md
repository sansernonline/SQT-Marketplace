---
name: refinance
description: Use to compare a home loan refinance, รีไฟแนนซ์บ้าน, ลดดอกเบี้ยบ้าน, ย้ายธนาคารดอกถูกกว่า, ค่าจดจำนอง, คุ้มไหม
---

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
