---
name: retirement-plan
description: Use to know how much to save for retirement, วางแผนเกษียณ, เกษียณต้องมีเงินเท่าไร, ออมเดือนละเท่าไร, บำนาญประกันสังคม
---

# How much to save for retirement

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user:
   - `age` = age now · `retireAge` = age to stop work
   - `spendMonthly` = baht per month they will spend, at today's prices
   - `returnPct` = return on new savings, % per year. Not known: use 5 and say it is assumed.
2. If they have them, add:
   - `sso.monthsNow` = months of social security (ม.33 or ม.39) paid so far. 10 years = 120. Stopped paying: add `sso.monthsPerYear=0`. ม.40, or no social security: write no `sso` at all
   - `sso.avgWage` = average wage a month. ม.39 for the last 5 years before retiring: 4800
   - `assets.0.name` `assets.0.balance` `assets.0.monthly` = savings now and baht added per month. Next one: `assets.1.`
   - `assets.0.returnPct` = its own return, if the user gives one
   - `planToAge` = age the money must last to. The user says "ถึง 90": `planToAge=90`
   - `inflationPct`, if the user gives one
   Leave out what the user did not give. Never copy the example's numbers.
3. Run:
`node <skill folder>/scripts/calc.mjs age=35 retireAge=60 spendMonthly=30000 returnPct=5 sso.monthsNow=120 assets.0.name=PVD assets.0.balance=200000 assets.0.monthly=4000`
4. Not given: the script uses age 85, 3% inflation and 3% return on old savings. Say so.
5. Answer from the output: เงินที่ต้องมี, ส่วนที่ขาด, ต้องออมเพิ่มต่อเดือน.
6. Then give the 2 other choices from the table: retire 3 years later, or spend 5,000 less.
7. Pension shown: say how many years paid you used, that it counts paying every month until retirement, and to check it with 1506. No `sso.avgWage` given: say it is the highest possible.

Example answer: ต้องมี 18,844,001 บาท ยังขาด 13,186,966 บาท ต้องออมเพิ่มเดือนละ 22,144 บาท ถ้าเกษียณช้าลง 3 ปี เหลือเดือนละ 16,766 บาท

Never promise a return or name a fund to buy. End with: ตัวเลขประมาณ คิดใหม่ทุกปี ไม่ใช่คำแนะนำการลงทุน
