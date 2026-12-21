# Official marketplace & messaging APIs for autonomous commerce · autonomous-commerce

All portals and endpoint groups verified from official developer documentation on `2026-12-21`. Always check current rate limits, OAuth token expiry, and API versions on the official portal before deploying.

## 1 · Official Marketplace APIs (Thailand / SEA)

| Platform | Official Portal | Core Product & Stock Endpoints | Core Order & Fulfillment Endpoints | Key Operational Nuance |
|---|---|---|---|---|
| **Shopee Open Platform** | `https://open.shopee.com/` | `v2.product.add_item`, `get_item_list`, `get_item_detail`, model stock update | `v2.order.get_order_list`, `v2.order.get_order_detail`, `v2.logistics.ship_order` | Access tokens expire on short intervals — implement automated refresh & retry with backoff |
| **Lazada Open Platform** | `https://open.lazada.com/` | Product API, `UpdatePriceQuantity` | Order API, `GetOrderItems`, `/order/fulfill/pack`, `/order/package/rts` | Tracks `SellableQuantity`, `WithholdQuantity` (unpaid/locked), and `OccupiedQuantity` separately — sync against sellable stock only |
| **TikTok Shop Partner Center** | `https://partner.tiktokshop.com/` | Products API (create/update/status/SKU stock) | Orders API + real-time Webhooks (`UNPAID` → `ON_HOLD` remorse window) | Wait until order leaves `ON_HOLD` before packing/shipping; subscribe to webhooks instead of aggressive polling |
| **LINE Messaging API** | `https://developers.line.biz/` | Rich Menu API, Webhook events | Reply API (free) vs Push/Broadcast API (billed per message) | Use Reply API for customer-initiated queries to control messaging cost; enforce PDPA consent before promotional pushes |

## 2 · Safety & Revenue Guardrails for Autonomous Bots
1. **Idempotent order ingestion:** deduplicate webhooks and polling results by `(platform, order_id)` so a retry never double-decrements stock or double-ships.
2. **Safety-stock reserve:** when central stock drops to ≤ `safety_buffer` (e.g. 2–3 units), zero out low-priority channels first to prevent overselling cancellation penalties (`shop-operations`).
3. **Price-floor circuit breaker:** wrap every price-update API call in a guard that rejects any price yielding net margin < `floor_net_margin_pct` after current fees + shipping + VAT.
4. **Least-privilege secrets:** store partner keys and refresh tokens in environment variables or a secret manager — never in git, logs, or chat.
