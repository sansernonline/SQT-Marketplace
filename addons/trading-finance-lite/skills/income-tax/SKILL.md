---
name: income-tax
description: Use for Thai personal income tax, คำนวณภาษีเงินได้, ลดหย่อนภาษี, ซื้อ RMF ThaiESG ช่วยเท่าไร
---

# Thai personal income tax

Always run the script before you answer, even when the question looks easy. Do not calculate yourself and do not use tax rates from memory. The script has them. Answer only in the language the user wrote.

1. Get `salary` = income for the whole year in baht. Monthly pay × 12.
2. Get what they already pay, for the year. Type every one the user names: `deductions.socialSecurity` (ประกันสังคม) · `deductions.pvd` (กองทุนสำรองเลี้ยงชีพ) · `deductions.lifeInsurance` (เบี้ยประกันชีวิต) · `deductions.ownHealth` (เบี้ยประกันสุขภาพตัวเอง)
3. Get what they plan to buy: `buy.rmf` · `buy.thaiesg`
4. Tax for 2570 or a plan for next year: add `year=2570`. Without it the script uses 2569.
5. Run, with only the items the user gave:
`node <skill folder>/scripts/calc.mjs salary=720000 deductions.socialSecurity=10500 buy.rmf=50000`
6. The 60,000 personal deduction and the expense deduction are already in. Do not add them.
7. Answer from the output: tax before, tax after, money saved, and the tax year printed on the first line.

Example answer: ภาษีปี 2569 คือ 34,925 บาท ถ้าซื้อ RMF 50,000 บาท เหลือ 27,450 บาท ประหยัด 7,475 บาท

Never tell the user to buy a fund only for tax. End with: ข้อมูลทั่วไป ตรวจกับกรมสรรพากรก่อนยื่น
