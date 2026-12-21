# playbook · autonomous-commerce — build and run a multi-channel revenue loop

Use when: setting up or automating online shop sales end to end · syncing catalog, pricing and stock across Shopee, Lazada, TikTok Shop and LINE OA · running a daily P&L, margin-floor and conversion optimization loop
Result: unit-economics & margin-floor sheet, brand/CRO conversion pack, official marketplace API sync & order-webhook workflow, daily P&L/ROAS dashboard template, and `รออนุมัติ` approval list for live spend or external sends
Main principles: [`shop-principles`](../principles/shop-principles/SKILL.md) · [`shop-money.md`](../principles/shop-principles/references/shop-money.md) · [`marketing.md`](../principles/shop-principles/references/marketing.md) · [`selling.md`](../principles/shop-principles/references/selling.md)
Main skills: `autonomous-commerce` (`references/marketplace-apis.md`) · `pricing-and-costs` · `shop-marketing` (`references/marketing-context.md` · `references/cro-and-funnel.md`) · `shop-operations` · `sales-copy` · `line-oa` · `pdpa-workflow` · `graphic-design:copy-claims-check` (if installed)

## ขั้นตอน (Steps — copy into the todo exactly)

1. Open `shop-money.md`, `selling.md` and `autonomous-commerce` first. Audit product cost, current platform fee tables (with source URL and check date), shipping, VAT and target `floor_net_margin_pct` using `pricing-and-costs`; flag any missing owner cost data as `(รอยืนยัน · ผู้ใช้: <what>)` and proceed without stopping to ask · ใคร: `shop-manager` ตัวใหม่
2. Establish `MARKETING-CONTEXT.md` (positioning, ICP, proof points) and run a conversion funnel check (`shop-marketing/references/marketing-context.md` and `cro-and-funnel.md`), then draft compliant multi-channel listings, promotions and PDPA-consented LINE follow-up flows (`sales-copy` · `line-oa`) checked for banned Thai advertising/FDA claims · ใคร: `marketer` ตัวใหม่
3. Design and build the central stock-master and official partner API integration (`Shopee Open Platform`, `Lazada Open Platform` `SellableQuantity`/`WithholdQuantity`/`OccupiedQuantity`, `TikTok Shop Partner Center` `UNPAID`/`ON_HOLD` webhooks, `LINE Messaging API` per `autonomous-commerce/references/marketplace-apis.md`) with safety-stock buffers, hard `floor_net_margin_pct` price guardrails, and daily P&L / ROAS reporting (delegate code modules to software-development ecommerce-engineer if installed, otherwise use a fresh worker) · ใคร: `shop-manager` ตัวใหม่ และ `worker` ตัวใหม่
4. Verify in sandbox/staging mode that stock reservations prevent overselling, repricing rejects any price below `floor_net_margin_pct`, webhook replays are idempotent, and LINE broadcast drafts exclude contacts without PDPA consent · ใคร: `line-admin` ตัวใหม่
5. Check (ตรวจ) all unit-economics tables, claims/disclosures, PDPA consent checks, API safety guardrails and daily P&L formulas against `shop-money.md`, `marketing.md` and `selling.md`, ensuring live ad budgets, below-floor discounts, live price/stock pushes and customer broadcasts remain under `รออนุมัติ` · ใคร: `reviewer` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์)
6. Deliver the revenue-loop pack, sandbox verification evidence, logged `D<n>` decisions, and `รออนุมัติ` release items for the shop owner · ใคร: หัวหน้าทีม

## Done when

Every SKU has a verified unit-economics table and hard `floor_net_margin_pct` · claims and PDPA consent rules pass review · sandbox stock-sync and repricing guardrails are proven · live ad spend, below-floor discounts, live channel pushes and customer messages sit under `รออนุมัติ`
