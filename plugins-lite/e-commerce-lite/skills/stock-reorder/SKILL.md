---
name: stock-reorder
description: Use to know when and how many to reorder, สั่งของเพิ่มเมื่อไร, สต็อกพอไหม, จุดสั่งซื้อ
---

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
