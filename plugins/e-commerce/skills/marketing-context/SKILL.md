---
name: marketing-context
description: Use when setting brand positioning, ICP or shared marketing context
---

# marketing-context — one shared source of truth for every marketing skill

> **One rule:** write the brand positioning, target buyer (ICP), proof points, and banned claims once in `docs/MARKETING-CONTEXT.md` so `shop-marketing`, `sales-copy`, `cro-and-funnel`, and `campaign-set` speak with one voice.

## Use when
- Starting marketing for a shop, product, or service and no shared marketing brief exists yet.
- Updating target audience, positioning, differentiators, or competitor comparisons across channels.

Not for: monthly campaign calendars, ads, or LINE CRM execution → `shop-marketing` · writing a single listing or ad copy → `sales-copy` · visual logo and colour rules → `graphic-design:brand-kit`.

## Steps

1. **Gather real facts first** from the repo, store pages, past sales, or owner notes: product/SKU list, unit price and margin (`pricing-and-costs`), top 3 buyer segments (ICP), jobs-to-be-done, top 3 competitors, real proof points (reviews, certifications, numbers with date), and forbidden claims (`sales-copy` `references/prohibited-claims.md`). Mark anything unknown `(รอยืนยัน)` and keep going.
2. **Draft `docs/MARKETING-CONTEXT.md`** using [`templates/MARKETING-CONTEXT.md`](templates/MARKETING-CONTEXT.md) with 6 short sections: Product & Offer · Target Buyer (ICP) · Positioning & Differentiators · Proof & Numbers (with source + date) · Voice & Banned Claims · Competitors.
3. **Keep numbers verifiable.** Never invent market share, customer counts, or review averages. Every claim that touches health, beauty, food, or finance passes `copy-claims-check` before entering the context file.
4. **Link downstream skills** to read `docs/MARKETING-CONTEXT.md` first before drafting campaigns, copy, or funnel tests, and record the review date at the top of the file.

## Check before done
- `docs/MARKETING-CONTEXT.md` has all 6 sections, with unknowns marked `(รอยืนยัน)`.
- Positioning names a concrete differentiator a competitor cannot copy word for word.
- Every proof number carries a source and date; no banned or unverified claims.
- Voice rules match the brand's actual channel register (Shopee/LINE/web).

## References
- [`templates/MARKETING-CONTEXT.md`](templates/MARKETING-CONTEXT.md) — ready-to-fill shared marketing context template
