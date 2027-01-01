---
name: document-total
description: Use for VAT, tax withheld 3% and the total of a quotation or invoice, ใบเสนอราคา, ใบแจ้งหนี้, รวม VAT, หัก ณ ที่จ่าย, ลูกค้าต้องจ่ายเท่าไร
---

# Total of a Thai quotation or invoice

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. For each line get `name`, `qty`, `price` (baht for one).
2. Choose `vatMode`:
   - `exclusive` = VAT is added on top (ราคายังไม่รวม VAT)
   - `inclusive` = the price already has VAT (ราคารวม VAT แล้ว)
   - `none` = the seller is not registered for VAT
3. Tax withheld (หัก ณ ที่จ่าย): add `whtRate=3` only if the user says so, with the % they say. VAT 7% is added by the script; never put 7 in `whtRate`.
4. Put every line of the document in one command. `vatMode` and `whtRate` come once. Run:
`node <skill folder>/scripts/calc.mjs vatMode=exclusive whtRate=3 items.0.name=ค่าบริการ items.0.qty=1 items.0.price=50000 items.1.name=ค่าเดินทาง items.1.qty=2 items.1.price=1000`
5. One line only: leave out `items.1`. Third line: `items.2`. Money off a line: `items.0.discount=500`. A name with spaces: put quotes around the whole word, `"items.0.name=ค่า บริการ"`.
6. Answer in digits, copied from the output: มูลค่าก่อน VAT (or รวมเป็นเงิน), VAT, tax withheld, ยอดชำระสุทธิ.
7. Writing the document itself: copy the amount in Thai words from the output too. Do not spell a number yourself.

Example answer: ก่อน VAT 52,000.00 บาท VAT 3,640.00 บาท หัก ณ ที่จ่าย 1,560.00 บาท ยอดชำระสุทธิ 54,080.00 บาท

Company name, address, tax number or document number missing: write `(รอยืนยัน)`. Never make one up.
