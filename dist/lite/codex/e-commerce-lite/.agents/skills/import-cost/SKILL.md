---
name: import-cost
description: Use for the cost per piece of goods imported from China, ต้นทุนนำเข้า, สั่งของจากจีน, ภาษีนำเข้า
---

# Cost per piece of imported goods

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it, with VAT. Answer only in the language the user wrote.

1. Get these from the user:
   - `qty` = number of pieces
   - `goods_cny` = price of all goods in yuan. 25 yuan each × 200 = 5000. Never change yuan to baht: the script does it
   - `fx_thb_per_cny` = baht for 1 yuan
   - `freight_thb` = shipping from China to Thailand in baht, exactly the number the user gave
   - `duty_pct` = import duty %, from the customs tariff. Never guess it. VAT is not duty: the script adds the 7% VAT itself. No duty (ไม่มีอากร) = 0
2. Run:
`node <skill folder>/scripts/calc.mjs qty=200 goods_cny=5000 fx_thb_per_cny=5 freight_thb=2400 duty_pct=20`
3. Add only if the user gave them: `cn_shipping_cny` (shipping inside China, yuan) · `insurance_pct` · `broker_thb` (customs clearance fee, ค่าบริการชิปปิ้งและพิธีการ, ค่าเคลียร์ของ; not freight) · `th_delivery_thb` (delivery in Thailand).
4. Answer with "ต้นทุนต่อชิ้น (ยังไม่จด VAT)" from the output. Use the other line only if the shop is registered for VAT.
5. If the output has a warning, tell the user.

Example answer: ต้นทุนชิ้นละ 175.91 บาท รวมอากรและ VAT แล้ว ตรวจอัตราอากรกับกรมศุลกากรก่อนสั่ง
