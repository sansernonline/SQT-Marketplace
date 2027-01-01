---
name: net-salary
description: Use for the monthly pay of an employee after social security and tax, เงินเดือนสุทธิ, หักประกันสังคม, สลิปเงินเดือน
---

# Net salary of an employee in Thailand

Always run the script before you answer, even when the question looks easy. Do not calculate yourself and do not use rates from memory. The script has them. Answer only in the language the user wrote.

1. Get `gross` = salary per month in baht. Daily pay: × the days worked in the month.
2. Run: `node <skill folder>/scripts/calc.mjs employees.0.name=A employees.0.gross=50000`
3. The user gave only the salary: add nothing. Add only what the user said:
   - the user wrote กองทุนสำรองเลี้ยงชีพ, provident fund or PVD: `employees.0.pvd_employee_pct=` and their % as a number, no % sign
   - husband or wife with no income: `employees.0.spouse=true`
   - children: `employees.0.children=1` · parents supported: `employees.0.parents=2`
   "ประกันสังคม 5%" is not PVD: add nothing, the script already takes it off.
   - 10 or more people in the firm and no provident fund, pay from January 2027 on: `employees.0.welfare_fund_pct=0.25` (กองทุนสงเคราะห์ลูกจ้าง). Say the rate should be checked with 1506. Under 10 people: leave it out. Number of people not said: leave it out, and say that such a firm must also take off 0.25%
4. Second person: use `employees.1.`
5. Answer from the output: social security, tax per month, net pay. Say the date the rates were checked, as printed.

The result does not include bonus, overtime, or someone who starts in the middle of the year. Say this.

Example answer: รับสุทธิ 47,420.83 บาท (หักประกันสังคม 875 และภาษี 1,704.17)
