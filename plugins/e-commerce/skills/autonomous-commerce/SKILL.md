---
name: autonomous-commerce
description: Use when automating shop selling, listings, stock sync and revenue ops
---

# autonomous-commerce — run an automated, margin-protected online selling loop

> **One rule:** automate product research, listing optimization, stock sync, customer routing, and daily net-profit tracking end-to-end — while enforcing a hard net-margin floor and owner approval on ad spend and live price cuts below floor.

## Use when
- Building or running an automated selling workflow across Shopee, Lazada, TikTok Shop, LINE OA, and a web store.
- Connecting official marketplace APIs (Shopee Open Platform, Lazada Open Platform, TikTok Shop Partner API) for inventory sync, order ops, dynamic pricing guardrails, and daily revenue/ROAS optimization.

Not for: writing one manual listing or live script → `sales-copy` · manual campaign calendar planning → `shop-marketing` · manual courier/fee spreadsheet → `pricing-and-costs` · accounting/VAT filing → `shop-books` / `thai-tax`.

## Steps

1. **Verify unit economics & floor margin before listing (`pricing-and-costs`).**
   - Fetch live platform commission, payment, campaign, and shipping fees from official Seller Centre pages (never memorized rates).
   - Set an explicit `floor_net_margin_pct` per SKU in config. Reject or flag any SKU or promotion whose net contribution after fees + packaging + return rate + target CPA falls below the floor.
2. **Lock shared brand context & conversion-ready listings (`shop-marketing` + `sales-copy`).**
   - Create or read `docs/MARKETING-CONTEXT.md` (`shop-marketing` `references/marketing-context.md`) and audit conversion drop-off (`shop-marketing` `references/cro-and-funnel.md`).
   - Pass every headline, image claim, and offer through `copy-claims-check` before publishing.
3. **Wire official marketplace & messaging APIs** per [`references/marketplace-apis.md`](references/marketplace-apis.md):
   - Sync inventory from **one central ledger** (`shop-operations` 1-stock-1-number rule) to Shopee (`v2.product.*`), Lazada (`UpdatePriceQuantity` accounting for `SellableQuantity`/`WithholdQuantity`/`OccupiedQuantity`), and TikTok Shop (`Products API` + real-time `Orders` webhooks) with safety-stock buffers to stop overselling penalties.
4. **Automate customer FAQ, order status, and consent-based retention (`line-oa` + `customer-care`).**
   - Route LINE OA / web chat via structured intent classification backed by live price/stock queries (never let an LLM invent prices or stock!).
   - Run win-back and re-order flows ONLY to contacts with recorded PDPA marketing consent (`pdpa-workflow`); never pull marketplace buyers off-platform.
5. **Run a daily automated P&L, ROAS & inventory feedback loop.**
   - Reconcile orders, returns/COD refusals, platform deductions, and ad spend daily; auto-flag winning SKUs running low on stock and underperforming ad creatives/listings for replacement.
6. **Hard owner-approval gates (`รออนุมัติ` per `superuser` `autonomy.md`).**
   - Product research, margin audits, draft listings, staging/sandbox API sync, and daily P&L dashboards run **100% autonomously**.
   - Raising ad budgets above the owner's ceiling, pushing live discounts below `floor_net_margin_pct`, or publishing/messaging on live customer accounts without pre-approved automation rules stays under `รออนุมัติ`.

## Check before done
- Every SKU has a live-verified fee breakdown and a hard `floor_net_margin_pct` that automation cannot breach.
- Inventory syncs from one central source of truth with safety-stock buffers across channels.
- All ad/listing claims pass `copy-claims-check`; customer outreach respects PDPA consent and platform non-circumvention rules.
- Live ad spend, live price cuts below floor, and unapproved live broadcasts remain under `รออนุมัติ`.

## References
- [`references/marketplace-apis.md`](references/marketplace-apis.md) — official Shopee, Lazada, TikTok Shop, and LINE Open Platform API pointers and sync guardrails (checked 2026-12-21)
