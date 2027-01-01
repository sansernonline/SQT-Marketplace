# skill: promptpay-qr

Use to make a PromptPay QR for an amount, สร้าง QR พร้อมเพย์, คิวอาร์รับเงิน, QR ใส่ยอดเงิน, สแกนจ่าย

# PromptPay QR text

Always run the script before you answer, even when the question looks easy. Do not write or change the QR text yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user:
   - `id` = PromptPay number of the shop: mobile (10 digits), national or tax ID (13) or e-Wallet (15). Keep the 0 in front.
   - `amount` = baht to pay, at most 2 decimals. Leave it out if the payer types the amount.
2. The user gave the number: run now, do not ask again. No number: ask. Never use the number in the example. A deposit (มัดจำ) is an `amount` too.
3. Run:
`node <skill folder>/scripts/calc.mjs id=0812345678 amount=1500`
4. The script stops: tell the user which value to check. Do not change a digit to make it pass.
5. Copy the long line that starts with 000201 into a code block, every character the same.
6. Outside that line, show only the last 4 digits of the number: xxx-xxx-5678.
7. Say: this is text, not a picture. Put it into a QR maker (QR library, error correction M) to get the picture.
8. Say: scan it with 2 bank apps before use. The account name and the amount must be right.

Example answer: QR พร้อมเพย์ xxx-xxx-5678 ยอด 1,500 บาท
`00020101021229370016A000000677010111011300668123456785802TH530376454071500.0063046960`

Never:
- say the QR picture is made
- say a slip proves payment. Check the money in the bank app before sending goods.


---

# skill: seller-tax

Use for the yearly income tax of an online seller, ต้องจด VAT ไหม, ภาษีแม่ค้าออนไลน์, หักเหมา 60%, หักค่าใช้จ่ายตามจริง, ขายของต้องเสียภาษีเท่าไร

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
