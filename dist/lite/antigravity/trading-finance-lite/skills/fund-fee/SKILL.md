---
name: fund-fee
description: Use to compare the fees of two funds over the years, ค่าธรรมเนียมกองทุน, TER ต่างกันเท่าไร, กองไหนค่าธรรมเนียมถูกกว่า
---

# What a fund fee costs over the years

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user:
   - `amount` = baht invested once · `years` = years held
   - for each fund: `name`, `terPct` = total fee per year (TER, ค่าใช้จ่ายรวม), % from the factsheet
2. No fee given: ask the user to look in the fund factsheet. Never guess a fee.
3. `grossReturnPct` = return before fees, % per year, the same for both funds. Not given: use 7 and say it is assumed.
4. Write a percent as it is read: 1.8% is `1.8`, not 0.018 and not 1.8%.
5. Run:
`node <skill folder>/scripts/calc.mjs amount=100000 years=25 grossReturnPct=7 funds.0.name=A funds.0.terPct=0.3 funds.1.name=B funds.1.terPct=1.8`
6. Only one fund: add a second one with `funds.1.name=ไม่มีค่าธรรมเนียม funds.1.terPct=0`
7. Check that the column "TER %" shows the fees the user gave. Different: fix it and run again.
8. Answer from the output: the value of each fund at the end, and the baht lost to the higher fee (หายไปเทียบกองถูกสุด).

Example answer: ผ่านไป 25 ปี กอง A เหลือ 505,953 บาท กอง B เหลือ 355,135 บาท ค่าธรรมเนียมที่สูงกว่าทำให้หายไป 150,818 บาท (สมมติผลตอบแทน 7% ต่อปี)

Never:
- say which fund to buy or sell
- say the return is certain
- add monthly savings. The script counts one payment only.

End with: ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน
