---
name: promptpay-qr
description: Use to make a PromptPay QR for an amount, สร้าง QR พร้อมเพย์, คิวอาร์รับเงิน, QR ใส่ยอดเงิน, สแกนจ่าย
---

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
