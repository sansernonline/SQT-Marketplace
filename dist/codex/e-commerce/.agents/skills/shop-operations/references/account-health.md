# Account health, penalties, suspension and IP notices

> General information, not legal advice. A counterfeit or IP case that reaches a lawyer's letter or the police goes to a Thai lawyer (ทนาย).

Use when: a Shopee, Lazada or TikTok Shop seller got penalty points, a listing was removed, the shop was limited or suspended, or a brand owner filed an intellectual property (IP) notice against the shop.

A suspended shop earns nothing, so treat this as the first job of the day. Most points come from the back office (late shipping, cancelling for no stock), so the fix usually sits in `multi-shop-stock.md`, not in the appeal letter.

## How the point systems work

| Platform | What we know | Status |
|---|---|---|
| Shopee | Penalty points for conduct (นโยบายระบบคะแนนความประพฤติ). Points add up during a quarter and reset when a new quarter starts. Shopee's own policy page gives worked examples of a shop getting 3 points in a given week. The more points, the more privileges the shop loses step by step. | Policy page exists (Shopee Seller Education, article 7052, opened 2026-11-29; only the title and the summary line rendered). Quarterly reset also in a second source. Opened in the built-in browser 2026-12-09 ([article 7052](https://seller.shopee.co.th/edu/article/7052), updated 9 Apr 2026, platform policy in force): points are counted weekly and shown every Monday, reset to 0 at the new quarter, each lost privilege lasts 28 days, and more than one IP or counterfeit listing offence in a quarter may get the shop suspended. Point thresholds and the penalties per tier: (รอยืนยัน · the tier table on article 7052 is an image, not text; read it in Seller Centre) |
| Lazada | Points add up and link to Account Health and service metrics; small offences get warnings, big ones get suspension. | One third-party source only (รอยืนยัน · agent: read the penalty policy in Lazada Seller Center help, it needs login · ลองเปิดทั้งจาก cloud และ built-in browser https://community.lazada.co.th/article/overview-to-seller-non-compliance-point-on-policy-violation-1179600-hc 2026-12-09 ไม่ได้) |
| TikTok Shop | Account Health Rating (AHR) replaced violation points in 2026: a score from 0 to 1,000 that goes **down** with each violation, plus a buyer-facing Store Rating. Details in the next section. | In force (platform policy). TikTok Shop Thailand Academy, [Account Health Rating](https://seller-th.tiktok.com/university/essay?knowledge_id=8901265719953153&lang=en) (official, page dated 23 Sep 2026, checked 2026-12-09): 0–1,000 scale, start 200, replaces Violation Points |

Common causes on all three (third-party summary, so treat as a checklist, not a rule): shipping late or cancelling because stock ran out · cancellation or return rate above the platform line · banned items, wrong category, someone else's photos or brand · slow chat and many 1-star reviews (lower visibility, not always points) · fake orders or fake reviews (brushing), which can lead to suspension.

Typical ladder (same source): warning and lower visibility → no campaign or promotion access → shop suspended or closed. Check the real tier in Seller Center before you tell the owner what will happen.

## TikTok Shop Thailand: AHR and Store Rating

Status: in force (policy, not law). Official Thai page: [TikTok Shop Academy, Account Health Rating](https://seller-th.tiktok.com/university/essay?knowledge_id=8901265719953153&lang=en), checked 2026-12-09: tiers 200–1,000 healthy · 151–199 needs improvement · 1–150 at risk · 0 deactivated; the milestone table below matches it, and at 50 campaign, growth and free-shipping enrolment is also blocked for 60 days. Store Rating, AHT and change-of-mind details come from [BigSeller blog, 14 Oct 2026](https://www.bigseller.com/blog/articleDetails/tiktok-shop-thailand-shop-health-store-rating-aftersales-policy-guide-2026.5011.htm), a software vendor summarising TikTok's Policy Center, checked 2026-12-09 from research notes (แหล่งเดียว). The United States version uses the same 0–1,000 scale and 200 start but different penalties per tier ([PPC Land, 29 Jun 2026](https://ppc.land/tiktok-shop-blocks-new-listings-and-campaigns-when-seller-ahr-hits-150/), opened 2026-12-09), so never apply US tiers to a Thai shop. Read the Thai table in Seller Center before quoting it to the owner.

**AHR (seen only by the seller).** New shops start at 200. Points come off for counterfeit goods (−50, up to closure), poor buyer communication (up to −50), replying to chats slower than 12 hours, and high seller-caused cancellation, late-shipment or return rates.

| AHR reaches | What the shop loses (Thailand, TikTok Shop Academy page above) | For how long |
|---|---|---|
| 150 | no new campaigns, affiliate or free-shipping programmes | 7 days |
| 100 | no new or edited listings, and fewer live viewers | 14 days |
| 50 | shop deactivated | 28 days |
| 0 | shop closed for good | permanent |

**Store Rating (0–5, buyers see it).** Combines the negative-review rate, seller-caused returns, cancellations, fast dispatch, after-sales handling time (AHT) and the 12-hour chat reply. AHT counts from July 2026; keep it under 15 hours. A return request the shop does not answer in time is approved by the system and counts against the shop.

**"Change of mind" returns** (from 1 Oct 2026): only listings the shop tagged for it; these returns do not hurt the shop's metrics. Tag the items where a return costs little (cheap to resend, no hygiene issue) rather than leaving every listing exposed to "not as described" claims.

Daily routine for a TikTok live shop (put it in `shop-daily-briefing.md` output):

1. Read AHR and Store Rating in Seller Center; write both with the date. A drop of any size gets a cause before the next live.
2. Answer every chat and every return request inside the clock: chats under 12 hours, after-sales under 15 hours. Name who covers chats during and after a live.
3. Ship before the ship-by time; never cancel for no stock (`multi-shop-stock.md`).
4. When AHR falls below the shop's starting score, pause new campaigns and fix the causes first; at 150 or below, tell the owner campaigns stay closed for 7 days, and at 100 or below that for 14 days the shop cannot add or edit listings and live reach drops (table above).
5. A counterfeit or IP report costs the most points in one hit: follow [`brand-protection.md`](brand-protection.md) the same day.

Shopee and Lazada: no 2026 point table was confirmed this round; the table at the top stays (รอยืนยัน · Shopee article 7052 opened 2026-12-09 but its tier table is an image; Lazada: ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09 ไม่ได้).

## Steps when points or a notice arrive

1. Open the shop's health page in Seller Center (Shopee: Account Health · Lazada: Account Health · TikTok Shop: shop performance). Write down the date, the current points, each violation, and the deadline shown. Never work from memory or a screenshot from last week.
2. Sort each violation into one of 3 kinds, because each has a different fix:
   - **Operations** (late ship · seller cancel · out of stock) → fix the stock and the ship-by routine first: `multi-shop-stock.md` (buffer · oversell flag) and `shop-daily-briefing.md` (orders near the ship-by time).
   - **Listing** (banned item · wrong category · missing อย. or มอก. number · copied images) → check the product with `sales-copy` `references/restricted-products-check.md`, then fix or delete the listing.
   - **IP notice** (a brand owner says the item is fake or uses their trademark, photos or copyright) → follow the IP section below.
3. Decide whether to appeal. Appeal only when you hold proof the decision is wrong (courier scan time, the buyer's chat asking to cancel, an invoice from the brand or its distributor). Without proof an appeal wastes the deadline; fix the cause instead.
4. Draft the appeal for the owner to send. Keep it short: order or listing number · what the platform says happened · what really happened · the proof attached · what the shop has changed so it does not repeat. Use the platform's own appeal button or form inside Seller Center; TikTok Shop: use the dispute link in the penalty notice; at most 2 disputes per penalty, the first within 30 days of the notice and the second within 15 days of the first being rejected; deducted points reset after 90 days ([Seller penalty policy](https://seller-th.tiktok.com/university/essay?knowledge_id=10014872), updated 1 Oct 2026, ตรวจ 2026-12-09, platform policy in force). Shopee: eligible sellers appeal points from Account Health in Seller Centre, with official proof such as the shipping confirmation ([article 7052](https://seller.shopee.co.th/edu/article/7052), ตรวจ 2026-12-09); deadline not stated (รอยืนยัน). Lazada: (รอยืนยัน · needs Seller Center login).
5. Put the appeal under **รออนุมัติ** (awaiting approval). The agent drafts; the owner submits, because the shop owner answers for what the appeal claims.
6. Record the case in the shop log: date, points before and after, cause, fix, appeal result. If the same cause shows up twice in a quarter, the fix did not work; go back to step 2.

## IP notice against the shop

A notice-and-takedown system lets a rights owner ask the platform to remove a listing. The listing goes first; the seller answers after. Repeat notices can close the shop.

1. Do not relist the same item under a new listing or a new shop. Platforms and the brand owner track repeat sellers, and Thai IP owners report that removed sellers return under new names, which is exactly what enforcement looks for.
2. Ask the supplier for proof the goods are genuine: an invoice from the brand, its Thai distributor, or a licensed importer. A screenshot of a 1688 or Taobao page is not proof.
3. If you have the proof, file a counter-notice or appeal through the platform's IP form with the documents. Shopee's IP page ([การคุ้มครองทรัพย์สินทางปัญญาของ Shopee](https://help.shopee.co.th/portal/4/article/80736), official, checked 2026-12-09) covers only how rights owners report, not a seller counter-notice; the counter-notice steps: (รอยืนยัน · agent: read the Lazada and TikTok Shop IP pages and Shopee's terms section 8 · ลองเปิด https://help.shopee.co.th/portal/4/article/80736 2026-12-09: no counter-notice steps on it).
4. If you have no proof, remove every listing of that item on every channel, stop buying from that supplier, and tell the owner what stock is now unsellable (units × cost, as in `stuck-stock.md`).
5. If the notice comes as a lawyer's letter or police contact, not a platform message, stop and hand it to a lawyer. Selling or offering goods with a counterfeit registered trademark is a criminal offence in Thailand: up to 4 years in jail, a fine up to ฿400,000, or both; for an imitated mark up to 2 years or ฿200,000 (Trademark Act B.E. 2534, sections 108–110, status: in force; [DIP copy of the Act](https://www.ipthailand.go.th/images/633/law_a2534-2-edit.pdf), official, checked 2026-12-09), so the agent does not answer it.

## Avoid the notice in the first place

- Before listing a branded item, keep the supplier invoice that links the goods to the brand. No invoice → do not use the brand name in the title or tags.
- Use your own photos. Copied photos are a listing violation even when the product is genuine.
- Words like "เกรดเดียวกับแบรนด์" or "งานมิเรอร์" (mirror copy) still point to a trademark; drop them.
- Context on enforcement: since 2021 the Department of Intellectual Property (กรมทรัพย์สินทางปัญญา) has run a memorandum of understanding (MOU) on online counterfeits with platforms (Lazada among the first 20 signers), the Department of Business Development and brand owners. Members share infringement reports and work toward one reporting standard across platforms (Tilleke & Gibbins summary; the DIP page itself was not readable this round).

## Check before done

- Every number (points, tier, deadline) carries the date it was read from Seller Center.
- Each violation has a cause and a fix, not only an appeal.
- Appeals and counter-notices sit under รออนุมัติ; nothing was sent by the agent.
- No item with an open IP notice is listed on any channel.
- Values marked (รอยืนยัน) stay marked until someone reads the platform page.

## Sources

- [Shopee Seller Education: นโยบายคะแนนความประพฤติ (article 7052)](https://seller.shopee.co.th/edu/article/7052) · viewed 2026-11-29 (search result summary and seller policy menu only; body did not render)
- [Shopee Seller Education search, keyword คะแนนโทษ](https://seller.shopee.co.th/edu/search?keyword=%E0%B8%84%E0%B8%B0%E0%B9%81%E0%B8%99%E0%B8%99%E0%B9%82%E0%B8%97%E0%B8%A9) · viewed 2026-11-29
- [TikTok Shop Academy Thailand](https://seller-th.tiktok.com/university/home) · viewed 2026-11-29 (home page only)
- [TikTok Shop Academy Thailand: Account Health Rating](https://seller-th.tiktok.com/university/essay?knowledge_id=8901265719953153&lang=en) · checked 2026-12-09 (official, page dated 23 Sep 2026)
- [Shopee Help Center: การคุ้มครองทรัพย์สินทางปัญญาของ Shopee (article 80736)](https://help.shopee.co.th/portal/4/article/80736) · checked 2026-12-09 (official; rights-owner reporting only)
- [DIP: Trademark Act B.E. 2534, sections 108–110](https://www.ipthailand.go.th/images/633/law_a2534-2-edit.pdf) · checked 2026-12-09 (official)
- [BigSeller: TikTok Shop Thailand shop health, store rating and after-sales guide 2026](https://www.bigseller.com/blog/articleDetails/tiktok-shop-thailand-shop-health-store-rating-aftersales-policy-guide-2026.5011.htm) · checked 2026-12-09 via research notes (vendor blog · แหล่งเดียว for the Thai tiers)
- [PPC Land: TikTok Shop AHR at 150 (United States)](https://ppc.land/tiktok-shop-blocks-new-listings-and-campaigns-when-seller-ahr-hits-150/) · viewed 2026-12-09 (US market; used only for scale and start score)
- [Flash Fulfillment: seller penalty points on Shopee and Lazada](https://www.flashfulfillment.co.th/en/knowledge-center/seller-penalty-points-rules-shopee-lazada-20260711) · viewed 2026-11-29 (third party)
- [Tilleke & Gibbins: Beyond takedowns, online IP infringement in Thailand](https://www.tilleke.com/insights/beyond-takedowns-tackling-online-ip-infringement-in-thailand) · viewed 2026-11-29
- [Tilleke & Gibbins: platforms, brand owners and government against online counterfeiting](https://www.tilleke.com/insights/e-commerce-platforms-team-up-with-brand-owners-and-government-to-fight-online-counterfeiting-in-thailand) · viewed 2026-11-29
