# Principle · Online shop money (pricing, import cost, cash, stock, shipping, books)
> The shop's money must show how much real profit each order leaves, whether cash is enough for the next purchasing round, and whether the numbers match the documents kept.

## What good work looks like
1. **Price must cover every layer of fees, and profit per order is worked out before every campaign (Thailand only: Shopee, Lazada, TikTok Shop rates)** — Platforms charge commission, transaction fees and platform fees. Some are charged on the price after shop discounts, and the payment fee includes the shipping the buyer pays. Rates change often with each platform's announcements, so open the current rate table every time and do not rely on old numbers. · Check: every Stock Keeping Unit (SKU) has a profit-per-order line after fees, discounts, shipping and ads; no SKU is negative by accident; and the date of the rate table matches this month (S1, S2, S3)
2. **Landed cost (the cost of getting imports into your hands) counts everything from the goods price to goods entering the warehouse (Thailand only)** — Duty is charged on the goods value plus freight and insurance (Cost, Insurance and Freight: CIF). The rate depends on the customs tariff code. From 1 Jan 2569 BE, parcels worth up to 1,500 baht no longer get a duty exemption, and Value Added Tax (VAT) of 7% is collected on every parcel. Incoterms set who pays freight, insurance and tax, and who carries the risk at which stage. · Check: the cost-per-piece table has separate lines for goods, freight, insurance, duty, VAT and clearance fees, with the trade term agreed with the overseas seller (S4, S5, S6, S7)
3. **Profit is not cash, so plan cash by the real rhythm of money in and out** — A recorded sale may not have reached the account yet. Buying stock, paying tax or the owner withdrawing money reduces cash without reducing profit. In the US, half of small businesses hold less than one month of expenses in reserve. · Check: a forward cash in-and-out table follows the purchasing round and the platform payout round, and sets tax money and reserves apart from spending money (S8, S9, S10)
4. **One stock, one number, for every shop and channel** — Stock data that does not match causes overselling, cancelled orders and platform penalty points. Safety stock must be worked out from sales variability and the supplier's lead time. · Check: a physical count compared with the system differs by no more than the set tolerance, and best-selling items have a written reorder point (S11, S12, S13)
5. **Choose the carrier by total cost and chance of damage, not shipping cost per piece alone** — Carriers charge by volumetric weight when the box is larger. COD (Cash on Delivery) fees differ, claim times differ, and insurance has exclusions, such as poor packing. · Check: compare 3 carriers using real boxes of the 3 best-selling items, including COD fee, claim time and compensation cap (S14, S15, S16)
6. **The shop's books match real documents and are kept at least 5 years (Thailand only)** — The Accounting Act (พ.ร.บ.การบัญชี) section 14 and the Revenue Code (ประมวลรัษฎากร) section 87/3 require keeping them at least 5 years (the Director-General can order up to 7 years). Large platforms must report sellers' income to the Revenue Department (กรมสรรพากร), and a business should have a business bank account. · Check: sample 5 orders; each can be traced from the order and the transfer received to the income record (S10, S17, S18, S19, S20)
7. **Reconcile monthly between platform, bank and books** — The amount a platform transfers differs from sales because of fees and returns, and reconciling catches mistakes early. · Check: every transfer matches a group of orders, and the differences can be explained (S3, S9, S20)
8. **Automated multi-channel selling enforces a hard margin floor and official partner APIs** — An automated listing, repricing, or stock-sync workflow connects only through official partner portals (Shopee Open Platform, Lazada Open Platform, TikTok Shop Partner Center, LINE Messaging API), calculates `floor_net_margin_pct` after current fees, keeps a safety-stock buffer, checks PDPA consent before outbound broadcasts, and leaves live ad spend and below-floor discounts under `รออนุมัติ`. · Check: automated repricing blocks any price below `floor_net_margin_pct`, stock sync accounts for reserved/unpaid orders, and live ad or broadcast sends wait under `รออนุมัติ` (S1, S11, S21, S22, S23, S24)

## Common mistakes
- Adding a profit percentage on cost without counting fees, shipping and returns → sells well but loses money on each order (S1, S3)
- Using last year's fee rate table → the price is set below real cost after a rate rise is announced (S1, S2)
- Counting import cost as the web price plus shipping, forgetting duty and VAT → real cost is higher than thought (S4, S5)
- Paying for a big stock lot before a campaign while platform money has not arrived → cash runs out even though sales are high (S8, S9)
- Setting stock separately for each shop with no sync → overselling, cancelled orders and penalty points (S11, S13)
- Choosing the cheapest carrier without declaring value and without photos before shipping → cannot claim when goods are damaged (S14, S15)

## Use with
skills: `pricing-and-costs` · `shop-books` · `shop-operations` · `autonomous-commerce` · `buyer-help` · playbook: `pricing-check` · `buy-decision` · `stock-sync` · `monthly-close` · `autonomous-commerce`

## Sources (checked 2026-11-27)
- S1 · อัปเดตค่าธรรมเนียมขายของออนไลน์ Shopee, Lazada และ TikTok Shop ปี 2569, FlowAccount · https://flowaccount.com/blog/commission-fees-ecommerce-shopee-lazada-tiktok/ · principle 1 (fee rates and fee bases)
- S2 · Thai Commerce Ministry joins 3 e-commerce platforms to cut SME fees, The Nation Thailand · https://www.nationthailand.com/business/40072839 · principle 1
- S3 · Lazada Thailand ปรับค่าธรรมเนียม ส.ค. 2569 ออเดอร์ของคุณยังกำไรไหม, BigSeller · https://www.bigseller.com/blog/articleDetails/lazada-thailand-service-fee-2026-profit.4872.htm · principles 1, 7
- S4 · ภาษีนำเข้าปี 2569 ทำไมซื้อ 1 บาทก็ต้องจ่าย (interview with the Director-General of the Customs Department), ไทยรัฐ · https://www.thairath.co.th/money/business_marketing/executive_interviews/2904184 · principle 2
- S5 · A guide to import duty in Thailand, DHL · https://www.dhl.com/discover/en-my/logistics-advice/essential-guides/a-guide-to-import-duty-in-thailand.html · principle 2 (confirm the VAT base with Customs)
- S6 · Incoterms explained, DHL Global Forwarding · https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/incoterms-explained.html · principle 2
- S7 · Thailand Country Commercial Guide: Import Tariffs and Customs, International Trade Administration · https://www.trade.gov/knowledge-product/thailand-customs-regulations · principle 2
- S8 · Cash Flows, Balances, and Buffer Days, JPMorgan Chase Institute (US data, 2015) · https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/report-cash-flows-balances-and-buffer-days · principle 3
- S9 · Accounting and Cash Flow, Santa Clara University Miller Center · https://www.scu.edu/mobi/business-courses/starting-a-business/accounting-and-cash-flow/ · principles 3, 7
- S10 · Manage your finances, U.S. Small Business Administration · https://sba.gov/business-guide/manage-your-business/manage-your-finances · principles 3, 6
- S11 · Overselling, Shopify · https://www.shopify.com/blog/overselling · principle 4 (a software seller with an incentive to sell)
- S12 · Safety Stock Guide, Finale Inventory · https://www.finaleinventory.com/blog/guides/safety-stock/ · principle 4
- S13 · Seller penalty points rules: Shopee and Lazada, Flash Fulfillment · https://www.flashfulfillment.co.th/en/knowledge-center/seller-penalty-points-rules-shopee-lazada-20260711 · principle 4
- S14 · Thailand Shipping Costs Comparison 2025, Kamnuan (approximate figures) · https://kamnuan.vercel.app/en/blog/thailand-shipping-costs-comparison/ · principle 5
- S15 · Shipping insurance: a quick guide, DHL Thailand · https://www.dhl.com/discover/th-th/logistics-advice/essential-guides/shipping-Insurance-a-quick-guide · principle 5
- S16 · มาตรการส่งดี เก็บเงินปลายทาง, Thai PBS · https://www.thaipbs.or.th/news/content/344889 · principle 5
- S17 · ข้อหารือกรมสรรพากร เรื่องการเก็บรักษาเอกสาร (Accounting Act s.14, Revenue Code s.87/3) · https://rd.go.th/25480.html · principle 6
- S18 · สรุป "ขายของออนไลน์" ต้องจ่ายภาษีอะไรบ้าง, ไทยรัฐ · https://www.thairath.co.th/money/personal_finance/finance_banking/2778210 · principle 6
- S19 · Why should I keep records?, Internal Revenue Service · https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping · principle 6
- S20 · Thailand Requires Electronic Platforms to Report Income from Business Operators, Tilleke & Gibbins · https://www.tilleke.com/insights/thailand-requires-electronic-platforms-to-report-income-from-business-operators · principles 6, 7
- S21 · Shopee Open Platform Documentation · https://open.shopee.com/ · principle 8 (checked 2026-12-21)
- S22 · Lazada Open Platform Documentation (SellableQuantity / WithholdQuantity / OccupiedQuantity) · https://open.lazada.com/ · principle 8 (checked 2026-12-21)
- S23 · TikTok Shop Partner Center Documentation (order status UNPAID / ON_HOLD webhooks) · https://partner.tiktokshop.com/ · principle 8 (checked 2026-12-21)
- S24 · LINE Developers Messaging API Documentation · https://developers.line.biz/en/docs/messaging-api/ · principle 8 (checked 2026-12-21)
