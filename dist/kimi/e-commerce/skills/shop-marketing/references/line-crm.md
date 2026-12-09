# LINE customer care loop · segments, follow-up, re-order, member points, buyers from marketplaces

Open when the shop wants to keep buyers coming back through its LINE Official Account (LINE OA): segmenting customers, following up after the first chat, re-order reminders, a points or member card, or bringing marketplace buyers to LINE. Setup, quota and sending belong to `line-oa`; one win-back message belongs to `sales-copy` → [win-back-customers](../../sales-copy/references/win-back-customers.md) (not rewritten here).

## 1. Collect

LINE OA plan and monthly message quota (read from LINE's official page, `line-oa` → `references/line-broadcast.md` section 1) · where each customer came from (LINE chat, Facebook, walk-in, marketplace) · order history per person · the consent record per person (`pdpa-workflow` section 2). Missing → `(รอยืนยัน)`.

## 2. Three segments

| Segment | Who | Goal |
|---|---|---|
| ใหม่ (new) | first order or first chat in the last purchase cycle | second order |
| ซื้อซ้ำ (repeat) | 2 or more orders | keep, raise basket, ask for review |
| หายไป (lapsed) | no order for longer than that customer's own usual gap between orders | win back (`win-back-customers`) |

Define "usual gap" per product type from the shop's own order dates (for a consumable, the days it lasts; for a one-off item, a long gap is normal and the person is not lapsed). Keep the rule in a single sheet: customer · first order · last order · number of orders · total spend · consent yes/no · tags. Use `line-oa` → `references/segment-knapsack.md` to choose who to message within the quota.

## 3. Follow-up after the first chat

Over 90% of new LINE OA chats get no follow-up after the first reply, reported by one trade-press article on LINE's 2026 business solutions (Marketing Oops!, 11 Aug 2026, read through research notes 2026-12-09, single source). Use a simple routine and adjust by the shop's own results:

1. The chat ended with no order: one follow-up the next day or the day after, only to people who wrote to the OA, as a service message about their own question ("ยังสนใจ/ต้องการให้ช่วยอะไรเพิ่มไหม"), with no offer in it; offers need a marketing consent record. Never repeat it more than once.
2. After an order: a message when it ships, one when it should have arrived (`customer-care`), then one asking whether it was right and for a review where the platform allows it.
3. Tag every chat with: product asked, objection (price, size, timing), outcome. The tags are the next campaign's raw material.

Times above are starting guesses, not rules; compare reply and order rates after 4 weeks.

## 4. Re-order reminders

For consumable goods: remind at about the day the product runs out (date of purchase + typical use days from the shop's own data). One reminder, one clear link or "ตอบ 1 เพื่อสั่งซ้ำ" reply, a stop line in every message. Send only to customers with a marketing consent record (below); a transactional message about an order they placed is separate and needs no marketing consent.

## 5. Member card and points

Check LINE's own member-card and points feature for what it offers and costs (read the official LINE for Business page on the day; `(ยังไม่ได้ตรวจ)` here). If not used, a simple sheet works: 1 point per set spend, a reward the owner prices in `pricing-and-costs` first, expiry date written on the card. A reward that sells below cost is not offered. Points data is personal data: privacy notice and a way to leave (`pdpa-workflow`).

## 6. Bringing marketplace buyers to LINE, lawfully

- Marketplace buyers' contact data belongs to the platform. Never take buyers off-platform to pay or chat, never put a LINE ID or phone number in a Shopee, Lazada or TikTok Shop chat, listing or live (`customer-care` rules).
- Allowed routes: use the platform's own follower, shop-voucher and chat tools; promote the LINE OA on channels the shop owns (Facebook page, website, shop sign, social posts) with a clear benefit and a privacy notice; a person who finds the OA and adds it on their own is a LINE friend like any other.
- A QR code on a parcel insert is allowed only if the platform's seller policy permits it (รอยืนยัน: read each platform's policy page and note the date; ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09: sellercenter.lazada.co.th ต้องล็อกอิน · seller-th.tiktok.com/university เปิดได้แต่ยังไม่พบหน้ากฎเรื่องนี้, https://seller.shopee.co.th/edu/ loaded but showed no rule on this). If any doubt, leave it out.
- Marketing messages go only to people with a recorded marketing consent; no record → ask the owner first (`pdpa-workflow` section 2, `win-back-customers` "Who may be contacted").

## 7. Measure

Per message round: sent (counted against quota) · replies · orders attributed by a code or link tag · unsubscribes and blocks · cost of messages beyond the free quota. A round with rising blocks is cut or targeted tighter. Send the table to `marketing-report.md`.

## Check

- Each message has a named segment and a consent record; the owner approved the text.
- Quota counted before sending; at most one follow-up per silent chat.
- No marketplace buyer was contacted outside the platform.
- Every reward is priced above cost; every measure has a source.
