---
name: electricity-check
description: Use when the electricity bill looks high, ค่าไฟแพง, ใช้ไฟผิดปกติ
---

# Is the electricity bill too high?

Always run the script before you answer, even when the question looks easy. Answer only in the language the user wrote.

Compare units (หน่วย), not baht. The price of a unit changes.

1. Get the units of 4 months from the bills, the oldest first. The bill also shows past months.
2. Run:
`node <skill folder>/scripts/calc.mjs months.0.units=300 months.1.units=310 months.2.units=290 months.3.units=420`
3. Read the last column of the output. More than 20% above the average of the 3 months before = high.
4. High: give this list to check, in this order:
   1. Air conditioner: filter not cleaned, set below 26 °C, on for more hours.
   2. Water heater, old fridge, fridge door seal.
   3. More people at home, or hot weather.
   4. Turn everything off and look at the meter. Still turning: electricity is leaking. Call an electrician and touch nothing.
5. Not high in units but high in baht: the Ft rate or the price step changed. Look at the Ft line on the bill.

Example answer: เดือนนี้ใช้ 420 หน่วย สูงกว่าค่าเฉลี่ย 40% ลองเช็กแอร์ก่อน
