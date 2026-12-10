# Marketing report — one page a week: ROAS, cost to win a customer, repeat rate, lifetime value

Use when the owner asks "การตลาดสัปดาห์นี้เป็นยังไง", wants a weekly or monthly marketing report, or needs to decide which channel or campaign to keep, pause or scale.

> **One rule:** report only numbers that came from the shop's own dashboards or books, name the source and the period, and say plainly where data is missing. The report ends in decisions (keep, pause, change), not in a table of figures.

## 1 · What goes in each week

Ask the owner for the exports; never fill a gap with a guess. Platform dashboards differ and change, so write which page each number came from.

| Number | Plain meaning | How to get it |
|---|---|---|
| Ad spend | Baht spent on ads in the week, per campaign | Seller Centre or Ads Manager; match the invoice at month end ([`paid-ads-roas.md`](../../pricing-and-costs/references/paid-ads-roas.md) section 6) |
| Confirmed sales | Sales from paid, confirmed orders | The platform's confirmed figure, not placed |
| ROAS (Return on Ad Spend) | Confirmed sales ÷ ad spend | Compare with that SKU's break-even in `paid-ads-roas.md`, never with a blog benchmark |
| New customers | Buyers whose first order with the shop falls in the week | Own channels: LINE OA, website, Facebook. Marketplaces show buyers only partly (รอยืนยัน what each shows; ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09: sellercenter.lazada.co.th ต้องล็อกอิน · seller-th.tiktok.com/university เปิดได้แต่ยังไม่พบหน้ากฎเรื่องนี้) |
| CAC (customer acquisition cost) | Marketing spend ÷ new customers in the same period | Include ad spend, creator commission and sample cost; state what was left out |
| Repeat rate | Customers with 2 or more orders ÷ customers in the period | Own channels; for marketplaces use the platform's own repeat-buyer figure if shown (รอยืนยัน; same pages, 2026-12-09 ไม่ได้) |
| AOV (average order value) | Sales ÷ orders | Orders export |
| LTV (customer lifetime value) | Gross profit per customer over their life with the shop | Section 3 |

These are standard definitions used as formulas here, not outside facts; if the owner uses a different definition, write theirs and keep it the same every week.

## 2 · Weekly report layout

1. **Headline** in one line: profit after marketing this week against last week, in baht.
2. **Table per channel** (ads by platform · LINE broadcast · email · creators/affiliate · organic): spend · confirmed sales · ROAS or return · orders · note on data quality.
3. **Winners and losers**: the 3 campaigns or SKUs with the best and worst profit after ads, each with a recommendation tied to the stop rule in [`paid-ads.md`](paid-ads.md).
4. **Customers**: new · repeat · repeat rate · CAC, and the lapsed list size if `win-back-customers` is in use.
5. **Decisions for the owner**: keep · pause · change target · test next; each with the reason in one line.
6. **Data gaps**: what was missing and how it was handled.

Do not compare two weeks that had different promotions without saying so; link the promotion check in [`promotions.md`](promotions.md). With very few orders in a week, say the week is too thin to judge and carry the numbers forward instead of drawing a conclusion; the owner sets how many orders count as enough.

## 3 · Lifetime value, kept simple

```
LTV (gross profit) = AOV × orders per customer × gross margin %
LTV : CAC          = LTV ÷ CAC
```

- Use margin after platform fees, shipping paid and cost of goods (`marketplace-fees-pricing.md`), not revenue.
- Orders per customer must come from the shop's own history (12 months or more, as in `win-back-customers`), not from a guess; a new shop reports "not enough history" instead.
- A channel is worth scaling only if LTV is clearly above CAC; the owner names how clearly. No ratio is given here as a rule because no source was found for one (รอยืนยัน).

## 4 · Worked example (ตัวอย่าง: made-up numbers for one week, not this shop's data)

| Line | Value |
|---|---|
| Ads spend, Shopee | 2,400 baht |
| Confirmed sales from those ads | 7,900 baht (ROAS 3.29) |
| Break-even ROAS of the SKU | 2.46 (from `paid-ads-roas.md` section 4) |
| New own-channel customers | 12 |
| Spend counted for CAC (ads 2,400 + creator commission 300) | 2,700 baht, so CAC = 225 baht |
| AOV 380 baht · 2.0 orders per customer · margin 30% | LTV = 380 × 2.0 × 0.30 = 228 baht |
| LTV ÷ CAC | 1.01, so each new customer roughly pays back its cost and no more |

Reading: the ad clears break-even (3.29 against 2.46), but the new-customer economics are thin; decision for the owner: keep the ad, test a follow-up message to raise orders per customer (`line-oa`) before adding budget. (ตัวอย่างเท่านั้น: the numbers are not benchmarks.)

## 5 · Keep it honest

- Name the period, the source page and the date it was read on every number.
- Marketplace and LINE customers overlap in the real world but not in the data; do not add them together as unique people.
- Customer data in the report stays aggregate; no names or phone numbers (`pdpa-workflow`).
- Save the report next to the month's books so the numbers can be audited (`shop-books`).

General information. Last checked 2026-12-09 · Sources: [`sources-b.md`](sources-b.md) (marketing-report) · `paid-ads-roas.md` (viewed 2026-11-29)
