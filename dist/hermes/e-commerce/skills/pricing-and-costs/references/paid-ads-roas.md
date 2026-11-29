# Paid ads and break-even ROAS — Shopee Ads, GMV Max, TikTok Shop Ads, Lazada Sponsored

Use when a seller runs or plans marketplace ads and asks what ROAS (Return on Ad Spend: sales ÷ ad spend) keeps a SKU profitable, or when to stop an ad.

> **One rule:** an ad pays only while the ad cost per unit stays below the profit per unit before ads. Work out the break-even ROAS from this shop's own fees and cost first, then set the platform target above it. A benchmark ROAS from a blog or another shop is not a target.

## 1 · Work out profit per unit before ads

Use the same letters as [`marketplace-fees-pricing.md`](marketplace-fees-pricing.md) "Formula": `P` price incl. VAT · `C` cost per unit incl. packaging · `S` shipping the seller pays per order · `F` fixed fee per order · `r` all percentage fees on the price (add affiliate commission to `r` for creator orders) · `v` = 7/107 if VAT-registered, else 0.

```
u  = P − C − S − F − r·P − v·P        profit per unit before ads (baht)
Break-even ROAS   = P / u               ad spend per unit = u, profit 0
Break-even ACOS   = u / P × 100%        ACOS = ad spend ÷ sales, the platform's other view of the same thing
Target ROAS       = P / (u − g)         g = profit per unit the owner wants to keep after ads
```

- Run `price-calc.mjs` ([`script-and-promotions.md`](script-and-promotions.md)) at the real selling price and read the profit line: that profit is `u`. Do not recompute fees by hand.
- If `u` is 0 or below, no ROAS can make the ad pay. Fix the price or cost first.
- The higher the margin, the lower the ROAS the SKU can live with. Never reuse one ROAS target across SKUs.

## 2 · Adjust for what the platform counts

The platform's ROAS is not the shop's profit ROAS. Correct it before comparing with break-even.

| What the dashboard counts | Effect | What to do |
|---|---|---|
| Shopee "Placed" GMV includes orders later cancelled or returned; "Confirmed" counts paid orders and COD orders confirmed for shipping, still before any later return | Placed ROAS reads too high | Compare with **Confirmed ROAS**, then divide break-even by `(1 − return rate)` from the shop's own last 3 months |
| Shopee attribution: an order within 7 days of an ad click, or 1 day of a GMV Max ad view | Some orders would have come anyway | Treat ROAS just above break-even as a loss |
| TikTok Product GMV Max counts every order of a promoted product, including organic content and affiliate orders, on a 1-day window | ROI includes sales the ad did not cause, and affiliate orders still pay creator commission | Compare the product's total sales with and without the campaign; put affiliate commission in `r` |
| Campaign days add programme fees to `r` | `u` shrinks, break-even rises | Recompute break-even with campaign `r` before mega-sale days |

Sources for this table: Shopee Thailand ads metrics FAQ and TikTok "About Product GMV Max" (see Sources).

## 3 · What each platform offers

| Platform | Ad type | What the seller sets | Notes from the official page (viewed 2026-11-29) |
|---|---|---|---|
| Shopee | Product Search Ads, Shop Ads, Live and Video Ads | daily or total budget, keywords or automatic keywords, optional target ROAS | Seller Center → Marketing Center → Shopee Ads → Create New Ads |
| Shopee | GMV Max (one product per ad; Shop GMV Max picks products automatically) | budget, period, target ROAS from 1 to 50, or Shopee's suggestion | Turning on GMV Max replaces and pauses the product's existing ads. Shopee says a target set too high limits delivery and leaves budget unspent |
| Shopee | ROAS Protection on GMV Max Custom ROAS | nothing extra; weekly check by Shopee | 1:1 free ad credit back when achieved ROAS ÷ target ROAS is below 80% (below 70% with Rapid Boost or Campaign Surge), and the campaign met the weekly minimum ad sales and other conditions. This is ad credit, not cash |
| TikTok Shop | Product GMV Max | products, budget, ROI target | Runs across feed, search, Shop tab and TikTok Ad Network, creates and pauses ads itself, uses authorised affiliate videos. Only shop owner, main admin or ad manager roles see the Ads menu in Seller Center |
| Lazada | Sponsored Solutions (Sponsored Discovery and related) | budget, bid or ROI goal | (รอยืนยัน · agent: open Lazada Seller Center → Sponsored Solutions help in Lazada University; the public pages did not load on 2026-11-29, so no rule here is checked) |
| LINE / Facebook | Meta ads to a shop page or LINE | budget, audience | No platform fee in `r`, but payment fees apply ([`fee-structures.md`](fee-structures.md)) |

Ad features and thresholds change often. Read the current rule in each Seller Center and write the date checked next to it.

## 4 · Worked example (ตัวอย่าง: made-up numbers, not this shop's rates)

One SKU on Shopee, not VAT-registered: `P` 299 · `C` 120 · `S` 15 · `F` 1.07 · `r` = 10.7% commission + 3.21% transaction = 13.91%.

| Line | Baht |
|---|---|
| Fees `r·P` = 299 × 0.1391 | 41.59 |
| Profit before ads `u` = 299 − 120 − 15 − 1.07 − 41.59 | 121.34 |
| Break-even ROAS = 299 ÷ 121.34 | **2.46** |
| Break-even ACOS = 121.34 ÷ 299 | 40.6% |
| Owner keeps `g` = 30 baht per unit → target ROAS = 299 ÷ 91.34 | **3.27** |
| Return rate 5% → Confirmed ROAS needed to break even = 2.46 ÷ 0.95 | 2.59 |

Same SKU if the shop is VAT-registered: `v·P` = 299 × 7/107 = 19.56, so `u` = 101.78 and break-even ROAS = 2.94. VAT on the ad invoice itself goes to the accountant (นักบัญชี).

So on GMV Max this SKU needs a target ROAS of about 3.3 to keep 30 baht per unit, and anything under 2.6 Confirmed ROAS loses money. Shopee's suggested target is a delivery setting, not a profit check; compare it with these numbers before accepting it.

## 5 · Test budget and stop rule

There is no official test budget or stop threshold. Use the shop's own numbers and let the owner set both before spending:

1. **Test budget:** the owner names a ceiling in baht per SKU per test, at most what they accept losing. The skill never raises it.
2. **Check point:** judge only after the campaign has spent at least the ceiling or run the days the owner set; earlier numbers swing too much.
3. **Stop:** if Confirmed ROAS (after the return adjustment) is below break-even at the check point, pause the ad for that SKU and report spend, sales, ROAS and loss.
4. **Keep or scale:** at or above the target ROAS, keep it; raise budget only by the owner's decision.
5. **Recheck** break-even whenever price, cost, fees or campaign programmes change.

## 6 · Books and report

- Ad spend is a selling expense. Keep the platform's ad invoice or top-up receipt for each month, tagged as in `shop-books` [`sme-bookkeeping.md`](../../shop-books/references/sme-bookkeeping.md).
- Report per SKU per period: spend · Confirmed sales · Confirmed ROAS · break-even ROAS · profit after ads in baht · decision (keep, pause, change target).

General information, not accounting or tax advice.

## Sources

- [Shopee Ads Thailand: ad metrics, Placed vs Confirmed, ROAS and ACOS](https://ads.shopee.co.th/learn/faq/74/62) · viewed 2026-11-29
- [Shopee Ads Thailand: GMV Max คืออะไร (setup, target ROAS 1–50)](https://ads.shopee.co.th/learn/faq/493/1797) · viewed 2026-11-29
- [Shopee Ads Thailand: Target ROAS settings](https://ads.shopee.co.th/learn/faq/493/1523) · viewed 2026-11-29
- [Shopee Ads Thailand: ROAS Protection ของ GMV Max](https://ads.shopee.co.th/learn/faq/493/2075) · viewed 2026-11-29
- [TikTok Business Help Center: About Product GMV Max (updated September 2026)](https://ads.tiktok.com/help/article/about-product-gmv-max) · viewed 2026-11-29
- [TikTok Shop Seller University Thailand: Ads FAQ and roles](https://seller-th.tiktok.com/university/essay?knowledge_id=10012745) · viewed 2026-11-29
- Lazada Sponsored Solutions: no official page loaded (รอยืนยัน)
