# Promotions — coupons, free gifts, bundles and flash sales that do not lose money

Use when a seller plans a discount, coupon (คูปอง), free gift (ของแถม), bundle or flash sale and needs to know if it still makes a profit.

> **One rule:** run the profit check before the promotion goes live, and write down the end date. A promotion is a trade of margin for extra units; it works only when the extra units pay back the margin given away.

Prices, fees and the script come from `pricing-and-costs`: [`script-and-promotions.md`](../../pricing-and-costs/references/script-and-promotions.md) (state SKUs, depth and end date first; show profit before and after) and [`marketplace-fees-pricing.md`](../../pricing-and-costs/references/marketplace-fees-pricing.md) (letters `P` `C` `S` `F` `r` `v` and the `price-calc.mjs` run). Use those letters here; run the script for the fee part, do not recompute fees by hand.

## 1 · The check, in 4 lines

Let `u` = profit per unit at the normal price (from `price-calc.mjs`) and `u2` = profit per unit under the promotion (re-run the script with the promotion price, the `campaign` fee and the `voucher` amount).

```
u2 = (promo price) − C − S − F − r·(promo price) − v·(promo price) − voucher − gift cost
Pass 1: u2 > 0                         each unit earns something
Pass 2: units_promo × u2 ≥ units_normal × u     total profit is not lower than not promoting
Break-even uplift = u / u2             the promotion needs this many times the normal units
```

- `units_normal` and `units_promo` are the owner's own numbers from the shop's last weeks; mark any guess as "owner's guess" and never fill it in.
- If `u2` is 0 or below, the promotion loses money on every sale. Change the depth, or drop the promotion.
- Count the campaign programme fee (9.9, 11.11 and the like) inside `r` as in `script-and-promotions.md`. Fees that platforms change are read in Seller Centre on the day, with the date written next to them.

## 2 · Each type

| Type | What to count | Watch for |
|---|---|---|
| Coupon or shop voucher (คูปอง) | The voucher amount per used order goes into `u2`; a percentage voucher comes off the price. Who pays (shop or platform) is shown in the voucher setup | Used-rate unknown before launch: price the worst case (every order uses it) |
| Free gift (ของแถม) | Gift cost plus packaging plus the extra weight in `S` per order | The gift's own stock; tax treatment of a free gift goes to the accountant (นักบัญชี) (รอยืนยัน) |
| Bundle (ซื้อคู่ถูกกว่า, add-on deal) | Sum of unit costs, shipping for the whole parcel once, fees on the bundle price | Compare the bundle `u2` with selling the same items singly; a bundle that sells only the slow item is a clearance, say so |
| Flash sale | Deepest discount on the fewest units; `u2` at the flash price | Platforms ask for stock committed and a price condition: read the current rules in Seller Centre (รอยืนยัน, not opened; ลองเปิด https://seller.shopee.co.th/edu/ 2026-12-09: loaded but showed no flash-sale rules; ลองเปิดทั้งจาก cloud และ built-in browser https://sellercenter.lazada.co.th 2026-12-09 ไม่ได้: ต้องล็อกอิน); do not commit stock that you cannot ship |
| Tiered discount (ซื้อมากลดมาก) | `u2` at each tier | The top tier must still pass check 1 |

## 3 · Choose the mildest option that reaches the goal

Same order as `script-and-promotions.md`: keep the price · shorter promotion · only the overstocked variants (`shop-operations`, stuck stock) · then the smallest discount that reaches the owner's goal. If the owner set a maximum discount, call it the owner's limit, not the platform's.

## 4 · Honest wording

- Show the real normal price and a real end date. A "ราคาเดิม" the shop never charged, or "เหลือ 3 ชิ้นสุดท้าย" when stock is not low, is misleading advertising risk: see [`claims-and-disclosure.md`](claims-and-disclosure.md) (สคบ. section).
- Lucky-draw (ชิงโชค) and prize promotions in a business need a licence under the Gambling Act B.E. 2478 and Ministerial Regulation No. 17 (B.E. 2503). The fee depends on the time from the first entry to the draw: THB 300 for 1 day, 600 up to 7 days, 1,500 up to 1 month, 6,000 up to 6 months, 9,000 up to 1 year; each draw and each separate entry pool needs its own licence ([กรมการปกครอง fee guide](https://multi.dopa.go.th/service/official_letter/download/103), undated, viewed 2026-12-09). Status ใช้แล้ว. The guide does not say where to apply: the owner confirms that with the district office (ที่ว่าการอำเภอ) or a lawyer before announcing one.
- Write the promotion in the shop's own channels with consent rules from [`email-marketing.md`](email-marketing.md) or `pdpa-workflow`, and never push marketplace buyers off-platform.

## 5 · After it ends

1. Compare units, revenue and profit after fees with the plan; report in [`marketing-report.md`](marketing-report.md).
2. Check stock and returns for the promotion SKUs (`shop-operations`).
3. Decide: repeat, change depth, or do not repeat. A promotion without an end date becomes the new normal price.

General information, not accounting, tax or legal advice. Last checked 2026-12-09 · Sources: `script-and-promotions.md` and `marketplace-fees-pricing.md` (their own source dates) · [`sources-b.md`](sources-b.md) (promotions)
