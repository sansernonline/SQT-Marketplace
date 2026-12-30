---
name: seller-tax
description: Use for the yearly income tax of an online seller, ต้องจด VAT ไหม, ภาษีแม่ค้าออนไลน์, หักเหมา 60%, หักค่าใช้จ่ายตามจริง, ขายของต้องเสียภาษีเท่าไร
---

# Income tax of an online seller

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote. Do not use tax rates from memory.

1. This card is for one person who sells goods and has no other income. A company, or a seller with a salary too: say an accountant must calculate it.
2. Get for the whole year, in baht:
   - `sales` = all sales from every channel, before platform fees. Monthly sales: × 12, and say the yearly number you used
   - `actual_expenses` = all real costs of the shop. Monthly costs: × 12 too. Not known, or the user asks only about หักเหมา: use 0, answer only with the หักเหมา 60% number, and say so.
3. Run:
`node <skill folder>/scripts/calc.mjs sales=1200000 actual_expenses=900000`
4. The 60,000 personal allowance is already in. The user has more: add `allowances=` with the total of all of them, the 60,000 included.
5. The user asks about VAT: run the script too, and answer first with its line about VAT. Yearly sales over 1,800,000 = must register within 30 days. At or under = not yet.
6. Answer from the row "ภาษีที่ต้องจ่าย": the tax with หักเหมา 60%, the tax with หักตามจริง, and which is lower.
7. หักตามจริง needs a receipt for every cost. No receipts: tell the user to use the หักเหมา 60% number.
8. Say what to file: ภ.ง.ด.94 by 30 September for January to June, and ภ.ง.ด.90 by 31 March of the next year.
9. The line says the shop must register for VAT: always tell the user. The VAT to pay is not in this result.

Example answer: หักเหมา 60% เสียภาษี 19,500 บาท หักตามจริงเสีย 6,000 บาท หักตามจริงถูกกว่า แต่ต้องมีใบเสร็จทุกบาท

Never:
- tell the user to hide sales or to use false receipts
- say this includes VAT

End with: ข้อมูลทั่วไป ตรวจกับกรมสรรพากรหรือนักบัญชีก่อนยื่น
