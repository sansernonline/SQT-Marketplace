# skill: income-tax

Use for Thai personal income tax, คำนวณภาษีเงินได้, ลดหย่อนภาษี, ซื้อ RMF ThaiESG ช่วยเท่าไร

# Thai personal income tax

Always run the script before you answer, even when the question looks easy. Do not calculate yourself and do not use tax rates from memory. The script has them. Answer only in the language the user wrote.

1. Get the pay in baht. Pay for one month: `monthlySalary=60000`, the script does × 12. Pay for the whole year: `salary=720000`. Use only one.
2. Get what they already pay, for the year. Type every one the user names: `deductions.socialSecurity` (ประกันสังคม) · `deductions.pvd` (กองทุนสำรองเลี้ยงชีพ) · `deductions.lifeInsurance` (เบี้ยประกันชีวิต) · `deductions.ownHealth` (เบี้ยประกันสุขภาพตัวเอง)
   Family, in baht, not how many people: `deductions.spouse=60000` (husband or wife with no income) · `deductions.child` = 30000 × children under 20, or under 25 and studying (a 2nd child or later born in 2561 or after: 60000) · `deductions.parents` = 30000 × parents supported (age 60 or more, own income at most 30,000 a year, and no brother or sister claims the same parent)
3. Get what they plan to buy: `buy.rmf` · `buy.thaiesg`
4. Always write the year. Income of 2570, or a fund bought from 1 Jan 2570, which includes buying now: `year=2570`. Filing the income of 2569: `year=2569`.
5. Run, with only the items the user gave:
`node <skill folder>/scripts/calc.mjs year=2570 salary=720000 deductions.socialSecurity=10500 buy.rmf=50000`
6. The 60,000 personal deduction and the expense deduction are already in. Do not add them.
7. Answer from the output, with the tax year printed on the first line. Nothing to buy: give only the tax. Something to buy: tax before, tax after, money saved, and every คำเตือน about a limit, in baht.

Example answer: ภาษีปี 2570 คือ 34,925 บาท ถ้าซื้อ RMF 50,000 บาท เหลือ 27,450 บาท ประหยัด 7,475 บาท

Never tell the user to buy a fund only for tax. End with: ข้อมูลทั่วไป ตรวจกับกรมสรรพากรก่อนยื่น


---

# skill: position-size

Use for how many shares to buy, ซื้อกี่หุ้น, ตัดขาดทุน, stop loss, ขนาดไม้

# How many shares to buy

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get 3 numbers from the user:
   - `capital` = all money in the port, baht
   - `entry` = buying price
   - `stop` = price where they sell at a loss. 5% below 20 = 19, not 5
   - Broker fee (ค่าคอม): the user wrote no fee = add nothing, and say the loss does not include fees. The user wrote a fee in %: add `feePct=` with their number, the script adds VAT. They wrote that VAT is already in it (รวม VAT แล้ว): `feePctWithVat=` instead. In baht for one share, buy and sell: `costPerShare=`.
2. No stop price: ask for it and do not give a number of shares.
3. Run: `node <skill folder>/scripts/calc.mjs capital=200000 entry=20 stop=19`
4. The risk is 1% of the port. If the user says 2%, add `riskPct=2`. Never go above 2. One share is at most 10% of the port, so the real risk can be under 1%: say so. Only when the user names a limit for one share in % of the port, such as 20%: add `maxPositionPct=20`. Lots of 100 are already counted.
5. Answer with the number after **ผล:** and the money at risk, both from the output.

Example answer: ซื้อได้ 1,000 หุ้น มูลค่า 20,000 บาท ถ้าถึงจุดตัดขาดทุนจะเสีย 1,000 บาท (ยังไม่รวมค่าธรรมเนียม)

Never say the price will go up. Never tell the user to buy. End with: ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน
