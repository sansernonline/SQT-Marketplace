# skill: selling-price

Use to set a selling price after platform fees, ตั้งราคาขาย, ขายเท่าไรดี, กำไร Shopee Lazada TikTok

# Selling price after fees

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get these from the user:
   - `cost` = cost of one piece in baht
   - `shipping` = shipping or packing the shop pays per piece (none = leave out)
   - `margin_pct` = profit wanted, % of the selling price. Given in baht: ask for the %
   - `fees_pct.total` = all platform fees added together, %, VAT included. Two or more fees: one word each, such as `items.0.fees_pct.commission=8 items.0.fees_pct.payment=3`. Before VAT (ยังไม่รวม VAT): write `fees_before_vat_pct` instead of `fees_pct`, the script adds the VAT
2. No fee given: ask the user to look in Seller Centre. Never guess a fee.
3. Run. `rates_checked` = the day the user looked at the fees in Seller Centre. Not said: use today and say so.
`node <skill folder>/scripts/calc.mjs rates_checked=2026-12-29 items.0.cost=120 items.0.shipping=15 items.0.margin_pct=20 items.0.fees_pct.total=14`
4. A fixed fee per order: add `items.0.fixed=3`. Shop registered for VAT: add `items.0.vat_registered=true`. Second product: use `items.1.`
5. Answer with the rounded price (ราคาที่ปัด) and the profit in baht from the output.

Example answer: ตั้งราคา 209 บาท ได้กำไร 44.74 บาทต่อชิ้น หลังหักค่าธรรมเนียม 14%


---

# skill: stock-reorder

Use to know when and how many to reorder, สั่งของเพิ่มเมื่อไร, สต็อกพอไหม, จุดสั่งซื้อ

# When to reorder and how many

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get these from the user, for each product:
   - `on_hand` = pieces in stock · `reserved` = pieces already sold, not sent (none = leave out)
   - `avg_daily` = pieces sold per day on average · `max_daily` = on the best day
   - `lead_avg` = days from order to arrival, usual · `lead_max` = days when it is late
   - `cover_days` = how many days the new stock should last (user did not say: 30, and tell them)
2. Run:
`node <skill folder>/scripts/calc.mjs skus.0.sku=BAG skus.0.on_hand=100 skus.0.avg_daily=4 skus.0.max_daily=9 skus.0.lead_avg=10 skus.0.lead_max=14 skus.0.cover_days=45`
3. Goods ordered but not arrived: add `skus.0.on_order=50`. Second product: use `skus.1.`
4. Answer from the output: จุดสั่งซื้อ (reorder when stock falls to this number) and how many to order now. A `-` in the order column means do not order yet.

Example answer: สั่งเพิ่มตอนนี้ 206 ชิ้น จุดสั่งซื้อคือ 126 ชิ้น
