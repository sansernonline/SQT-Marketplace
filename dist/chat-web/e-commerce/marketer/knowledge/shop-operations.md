# skill: shop-operations

Use when stock oversells, a day starts or the shop is penalized

# shop-operations — one stock count, shown fairly on every channel

> **One rule:** the master stock sheet is the only truth; a platform's stock number changes only after the master changes.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| One stock sells on several marketplaces and orders get oversold | [references/multi-shop-stock.md](references/multi-shop-stock.md) |
| Name SKUs and set up the master sheet | [references/sku-and-sheet.md](references/sku-and-sheet.md) |
| When to reorder, and how much to order | [references/reorder-point.md](references/reorder-point.md) |
| Stock that has stopped selling | [references/stuck-stock.md](references/stuck-stock.md) |
| "What must I do today?" at the start of the shop day | [references/shop-daily-briefing.md](references/shop-daily-briefing.md) |
| Penalty points · TikTok Shop AHR or Store Rating dropped · listing removed · shop limited or suspended · appeal · brand owner's IP notice | [references/account-health.md](references/account-health.md) |
| Another shop copies our photos, listing or brand · our goods reported as fake | [references/brand-protection.md](references/brand-protection.md) |

Worked numbers for the parts: [references/worked-example.md](references/worked-example.md).

## Steps every part shares

1. Take the numbers from today's exports or the master sheet, never from memory.
2. Run `scripts/stock-calc.mjs` at each stock count, and use its output for the reorder point and the channel stock.
3. Write the date of the count next to every number.

## Check before done

- Each channel shows at most `available − buffer`; a bundle shows the smallest component count.
- Oversold SKUs (negative available) are flagged, and sales on extra channels stop.
- Returned goods go back to stock only after inspection; defective returns go to a `damaged` column, never `on_hand`.
- The daily briefing lists decisions and stops there: it sends no replies, cancels no order and places no reorder.
- A source that could not be exported today is named as missing in the report, never filled from yesterday.

Whole job with several steps → playbook [stock-sync](../../playbooks/playbook-stock-sync.md) · [shop-score-recovery](../../playbooks/playbook-shop-score-recovery.md) (score or points falling) · [account-hold](../../playbooks/playbook-account-hold.md) (shop suspended or payouts held).


## reference: account-health.md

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


## reference: brand-protection.md

# Brand protection: when another shop copies yours, or reports yours as fake

Use when: another shop copies the seller's photos, listing text, product or brand name · a platform tells the seller its own goods were reported as counterfeit · the seller wants to make copying harder before it happens.

General information, not legal advice. A lawyer's letter, a police contact or a court paper goes to a Thai lawyer (ทนายความ) at once. The law itself (trademark, copyright, PDPA) is not repeated here; read the shared notes in `superuser:thai-law-basics` if that skill is installed.

Why it matters now: on TikTok Shop Thailand a counterfeit finding takes 50 points off the Account Health Rating in one hit, up to closing the shop ([BigSeller, 14 Oct 2026](https://www.bigseller.com/blog/articleDetails/tiktok-shop-thailand-shop-health-store-rating-aftersales-policy-guide-2026.5011.htm), vendor blog, checked 2026-12-09 · แหล่งเดียว · status: platform policy in force). Shopee teaches brand and IP protection in its seller courses ([Brand Inside, 25 Oct 2024](https://brandinside.asia/shopee-seller-education/), news, older source).

## 1. Before anyone copies: build the proof file

Proof decides every report and every appeal, so keep it ready, in one folder per brand:

| Keep | Why |
|---|---|
| Original photo files with the camera date, and the first post date of each listing | shows who published first |
| Trademark filing or registration number from the Department of Intellectual Property (DIP, กรมทรัพย์สินทางปัญญา), if the seller filed one | Shopee's IP complaint asks for the DIP registration certificate (หนังสือสำคัญแสดงการจดทะเบียนเครื่องหมายการค้า), plus a company certificate if a company files and a power of attorney for an agent ([Shopee Help Center article 80736](https://help.shopee.co.th/portal/4/article/80736), official, checked 2026-12-09, platform policy in force). Lazada and TikTok Shop forms: (รอยืนยัน · ลองเปิดทั้งจาก cloud และ built-in browser https://community.lazada.co.th 2026-12-09 ไม่ได้; TikTok IP page not found) |
| Supplier or factory invoice and any written agreement | shows the goods are genuine, and who may sell them |
| Authorisation letters for resellers or live hosts allowed to use the brand | separates allowed sellers from copiers |

Small habits: a light watermark or the shop name inside the photo frame, and the same photo style across channels, so a copy is easy to point at. Do not rely on a watermark alone; it is easy to crop.

Trademark filing: a registered mark is much stronger than "we used it first" when reporting a copier. Filing fees and steps: https://www.ipthailand.go.th (รอยืนยัน fee and current online channel · ลองเปิดทั้งจาก cloud และ built-in browser https://www.ipthailand.go.th/th/trademark-006.html 2026-12-09 ไม่ได้: 404).

## 2. Another shop copies the seller

1. Record it the same day: screenshots with the URL and date, the copier's shop name and ID, order a sample only if the owner agrees to pay for it.
2. Sort the copy, because each needs a different report:
   - **Photos or text copied** (copyright in the seller's own photos and words).
   - **Brand name or logo used** (trademark; strongest with a DIP registration).
   - **Same product, own name and own photos**: usually not something the platform removes; compete on service instead.
3. File through the platform's own IP or brand-protection form with the proof file (Shopee, status in force, checked 2026-12-09 on [Help Center article 80736](https://help.shopee.co.th/portal/4/article/80736): Shopee Mall and selected sellers use the Brand IP Portal https://brandipp.shopee.com; other sellers use the web form https://help.shopee.co.th/portal/webform/46f5cf5fc4dd421ba27937cd80c99617. Lazada and TikTok Shop form path: รอยืนยัน · ลองเปิดทั้งจาก cloud และ built-in browser https://community.lazada.co.th 2026-12-09 ไม่ได้; TikTok IP page not found). Never post accusations publicly or message the copier's buyers; that can create a defamation risk for the seller.
4. The report goes to **รออนุมัติ**: the agent drafts, the owner files, because the owner answers for what the report claims. A false report can hurt the seller's own account.
5. Log it: date, platform, copier ID, report number, result. Copiers often return under new shop names; the log shows the pattern.

## 3. The seller's own goods are reported as fake

Follow the IP-notice steps in [`account-health.md`](account-health.md) (proof from supplier, counter-notice, or take every listing down). Then add:

- Check whether the reporter is the real brand owner or a competitor. If it is a competitor using a mark it does not own, say so in the counter-notice with the proof file.
- On TikTok Shop, answer the report the same day: the point loss is large and the AHR tiers in `account-health.md` start limiting the shop at 150.
- On marketplaces covered by the Electronic Transactions Development Agency (ETDA) Online Marketplace rule (in force 31 Dec 2025), reports on goods regulated by the Thai FDA (อย.) or TISI (สมอ.) must be handled in 3 days, and the seller has 3 days to dispute with evidence ([Tilleke & Gibbins, 17 Jul 2025](https://www.tilleke.com/insights/thailand-introduces-new-obligations-for-online-marketplaces/11/), law firm, opened 2026-12-09 · แหล่งเดียว). More in `thai-business-docs` [`consumer-and-platform-law.md`](../../thai-business-docs/references/consumer-and-platform-law.md).

## Check before done

- Every report and counter-notice sits under รออนุมัติ; the agent sent nothing.
- Each claim in a report points at a file in the proof folder.
- Every platform rule quoted carries its link, the date checked, and (รอยืนยัน) where the platform page was not read.
- Anything from outside the platform (lawyer's letter, police) went to a lawyer, not answered by the agent.

## Sources

- [BigSeller: TikTok Shop Thailand shop health guide 2026](https://www.bigseller.com/blog/articleDetails/tiktok-shop-thailand-shop-health-store-rating-aftersales-policy-guide-2026.5011.htm) · checked 2026-12-09 via research notes (vendor blog · แหล่งเดียว)
- [Brand Inside: Shopee seller education, 25 Oct 2024](https://brandinside.asia/shopee-seller-education/) · from research notes, older source
- [Tilleke & Gibbins: new obligations for online marketplaces, 17 Jul 2025](https://www.tilleke.com/insights/thailand-introduces-new-obligations-for-online-marketplaces/11/) · opened 2026-12-09
- [Shopee Help Center: การคุ้มครองทรัพย์สินทางปัญญาของ Shopee (article 80736)](https://help.shopee.co.th/portal/4/article/80736) · checked 2026-12-09 (official)
- Lazada and TikTok Shop IP forms, DIP trademark fees: (รอยืนยัน · ลองเปิดทั้งจาก cloud และ built-in browser https://community.lazada.co.th 2026-12-09 ไม่ได้; https://www.ipthailand.go.th/th/trademark-006.html 2026-12-09 ตอบ 404)


## reference: multi-shop-stock.md

<!-- merged from skill `multi-shop-stock` on 2026-11-27 · description was: Use when one stock sells on several marketplaces and oversells -->
# Multi-shop Stock — one master count, each channel shown only what it may sell

> **One rule:** the master sheet is the only truth. Never change a platform's stock without changing the master.

An oversold order on Shopee or Lazada is a cancellation that hurts the shop's rating; on TikTok Shop it can cost a penalty (รอยืนยัน the current penalty rules in each Seller Centre).

## Use when
- One stock sells on 2 or more marketplaces (Shopee · Lazada · TikTok Shop · LINE/FB) and orders get oversold.
- Setting up SKU codes, the master sheet, or sync rules; or running the daily count, reorder, or stuck-stock check.

Not for: pricing and fees → `pricing-and-costs` · listings and variant names → `sales-copy` · live allocation script → `sales-copy`.

## Steps
1. **Name SKUs** with one scheme, the same code in every platform's "seller SKU" field. Scheme and examples: [`sku-and-sheet.md`](sku-and-sheet.md).
2. **Build the master sheet** in Google Sheets (so the phone can update it), one row per SKU. Columns: `on_hand` · `reserved` (paid, not shipped) · `available = on_hand − reserved` · `buffer` · a column per channel · avg/day · lead days · reorder point · reorder qty · supplier · last count. Template in the same file.
3. **Count once:** physical count into `on_hand`, dated.
4. **Set each channel's shown stock** from the sync rules below.
5. **Daily, at the same time before the courier cut-off:** read new orders from each platform and subtract in the master · add goods received · update each platform's stock from the master.
6. **Weekly:** compare the master with a physical count of the 10 fastest SKUs; fix differences and write the reason.
7. **Reorder** when `available` falls to the reorder point (below).
8. **Run `scripts/stock-calc.mjs` at every stock count**; do not work these out by hand. It gives per SKU: available, buffer, days left, stock level and what each channel may show, safety stock, reorder point and quantity, with warnings for oversold (negative available) and no-sales SKUs. Optional fields `on_order`, `unit_cost`, `days_since_sale` add the stuck-stock check.
   ```bash
   node scripts/stock-calc.mjs scripts/example.json     # BAG-TOTE-BLK-L → safety 86 · reorder point 126 · order 180 · stuck stock ฿6,970 in 2 SKUs
   node scripts/stock-calc.mjs --self-test
   ```
   Script path: installed from the marketplace → `ls -d ~/.claude/plugins/cache/*/e-commerce/*/skills/shop-operations/scripts/stock-calc.mjs | sort -V | tail -1` · in the SQT-Marketplace repo → `plugins/e-commerce/skills/shop-operations/scripts/stock-calc.mjs`. Node only.
9. **At each monthly count, check stuck stock** (below).

### Sync rules
Every channel draws on one shared pool, so each channel shows at most `available − buffer`. The shown numbers do not add up to the pool; the buffer and the sync schedule stop overselling. Sync at least twice a day (more during a live).

| Situation | Shown stock per channel |
|---|---|
| Plenty (more than 14 days of sales left) | every channel shows `available − buffer` |
| Low (3–14 days left) | full `available − buffer` on the busiest channel only; others show a fixed small number (3–5) |
| Very low (under 3 days left, or available ≤ buffer) | sell on one channel only; set the others to 0 |
| During a live or flash sale | allocate a fixed quantity to that channel in advance; others get `available − buffer − allocation` |
| Bundle SKU | shown stock = min(component available ÷ units per bundle) |

- Days of sales left = `available ÷ average daily sales` (all channels). A fixed unit count does not work (50 units = 12 days at 4 a day, 250 days at 0.2 a day). The 14-day and 3-day lines are starting values, not measured; tune them to the supplier lead time.
- **Buffer** = average orders arriving between two syncs + 2. Syncs twice a day and 8 orders/day → 4 + 2 = 6. The +2 covers bursts (starting value, not measured; raise it if you still oversell).
- Multi-channel tools (BigSeller · Zort · Duoke) sync by seller SKU, so they work only if step 1 is done. Prices and features change; compare before paying (รอยืนยัน current plans).

### Reorder point
Reorder point = average daily sales × lead time + safety stock. Reorder qty = daily sales × days of cover wanted − (available + ordered but not arrived − reorder point). Count goods already on the way, or the same gap gets ordered twice. Before a big campaign (9.9 · 10.10 · 11.11 · 12.12 · payday), raise average daily sales from last year's window, not this month's. Leave days the SKU was out of stock out of average daily sales. Formulas, season rules, and a worked example: [`reorder-point.md`](reorder-point.md).

### Stuck stock (สินค้าค้างสต็อก)
Check it at every monthly count. Slow mover (เคลื่อนไหวช้า): no sale for 28 days · dead stock (สต็อกตาย): 90 days · overstock (ล้นสต็อก): more than 120 days of sales on hand. The script flags them, never reorders them, and prints money tied in stuck stock first (`เงินจมในสต็อกค้าง`). Put that baht line at the top of the report, then give the owner 3 choices per stuck SKU (keep · discount or bundle · delist) with the deciding numbers. Never reorder a slow or dead SKU, even below the reorder point; the owner decides. Choices, tests, and sources: [`stuck-stock.md`](stuck-stock.md).

## Check before done
- [ ] Every SKU has one code, the same on every platform.
- [ ] No channel shows more than `available − buffer` (or its allocation).
- [ ] Cancelled or returned items go back to stock only after inspection (`customer-care`); defective returns go to a `damaged` column, never `on_hand`.
- [ ] Every manual adjustment has a reason; unexplained shrinkage above 2% of on-hand a month means a process problem.
- [ ] Sheets are kept as long as the tax records, at least 5 years (`thai-tax`).

## References
- [`sku-and-sheet.md`](sku-and-sheet.md) — open at steps 1–2: SKU naming and the master sheet template.
- [`reorder-point.md`](reorder-point.md) — open when computing reorder point and quantity by hand or checking the script.
- [`stuck-stock.md`](stuck-stock.md) — open when the script reports stuck SKUs: the 3 choices and their tests.
- [`sources.md`](sources.md) — where the stuck-stock thresholds come from.


## reference: reorder-point.md

# Reorder point — formulas and worked example

Moved from `SKILL.md`. `scripts/stock-calc.mjs` computes all of this; open this file only to understand or check a result by hand.

```
Reorder point = average daily sales × supplier lead time (days) + safety stock
Safety stock  = (max daily sales × max lead time) − (average daily sales × average lead time)
Position      = available + on order (ordered, not yet arrived)
Reorder qty   = average daily sales × days of cover wanted − (position − reorder point)
```

Reorder only when position ≤ reorder point. Goods already on the way count, or the same gap gets ordered twice.

Worked example — `BAG-TOTE-BLK-L`, all channels together:

| Item | Value |
|---|---|
| Average daily sales (last 30 days) | 4.0 |
| Max daily sales (normal days, excl. 11.11) | 9 |
| Lead time average / max | 10 / 14 days |
| Safety stock | 9 × 14 − 4 × 10 = 126 − 40 = **86** |
| Reorder point | 4 × 10 + 86 = **126** |
| Days of cover wanted | 45 |
| Reorder qty when available = 126, nothing on order | 4 × 45 − (126 − 126) = **180** |
| Reorder qty when available = 126, 30 on order | position 156 > 126, so no order yet |

## Campaigns, seasons, and stock-outs

- Before a big campaign (9.9 · 10.10 · 11.11 · 12.12 · payday), raise average daily sales for the window from last year's numbers, not this month's. Adjust for season only with a full year of history; with less, ask the owner what last year's peak looked like.
- Days the SKU was out of stock are not zero-demand days. Leave them out of average daily sales.


## reference: shop-daily-briefing.md

<!-- merged from skill `shop-daily-briefing` on 2026-11-27 · description was: Use when a Thai online seller starts the day -->
# Shop Daily Briefing

Turns this morning's order, chat and stock exports into 3–6 decisions for today, most money at risk first.

> **One rule:** every item comes from data pulled today, carries a number and a deadline, and ends with the next step. Yesterday's numbers are not today's briefing.

## Use when / not when

| Situation | Use |
|---|---|
| "วันนี้ต้องทำอะไรก่อน", start of the shop day, after a campaign night, back from a day off | this skill |
| Sync stock across platforms, reorder points | `multi-shop-stock.md` |
| Write the reply to one chat | `customer-care` |
| Decide one return, dispute or review | `customer-care` |
| Will cash run short in the coming weeks | `shop-books` |
| Weekly or monthly review of reviews | `customer-care`, monthly review |

## Steps

1. **Ask for today's exports**, not a summary from memory. Per platform (Shopee, Lazada, TikTok Shop, LINE or Facebook orders): orders to ship, orders past their ship-by time, open return or refund requests and disputes, unanswered chats, and the master stock sheet. A source the owner cannot export today is named in the briefing as missing; never fill it from yesterday.
2. **Collect candidate items** from 6 checks:

| Check | Item when | Next step points to |
|---|---|---|
| Orders past or near ship-by time | any order whose ship-by time is today or passed | pack and hand over before the courier cut-off; late shipping can cost shop rating points (รอยืนยัน the penalty in each Seller Centre) |
| Return, refund or dispute requests | any request with a response deadline today or tomorrow | `customer-care` decision table; a missed deadline is usually an automatic refund |
| Payment problems | COD refused parcels coming back, unpaid LINE or Facebook orders older than the shop's hold time | cancel or chase per shop policy |
| Parcels stuck | tracking unchanged for longer than the courier's normal time | open a courier claim (`pricing-and-costs`) and tell the buyer (`customer-care` T3) |
| Stock | SKU at or below its reorder point, or oversold (negative available) | `multi-shop-stock.md`: stop selling on extra channels, reorder |
| Chats | unanswered chats, sorted by the "Which chat first" table | `customer-care` |

3. **Rank** by baht at risk first (order value, refund amount, sales lost per day of stock-out), then by the nearest deadline.
4. **Write 3–6 items**, each 1 line: what, how many, baht at risk, deadline, next step. Example shape: "ออเดอร์ 4 ใบเลยเวลาเตรียมส่ง รวม 2,360 บาท · ส่งให้ทันรอบรถ 17:00 วันนี้".
5. **Fold the rest** into 1 line with the count ("อีก 9 เรื่องเล็ก: แชตถามสินค้า 7 · สต็อกใกล้จุดสั่ง 2"). One line joined with `·`, not a sub-list and no advice per folded item; advice there makes them items again. More than 6 items in the list means nothing stands out.
6. **Stop there.** The briefing lists decisions; the owner picks. Do not send replies, cancel orders or reorder from inside the briefing.

Ship-by and response deadlines differ by platform and change often. Read them from the shop's own Seller Centre and write the date checked next to them (รอยืนยัน each platform's current rule; none are stored in this skill).

## Worked example

Exports to briefing, 6 items (illustrative): [references/worked-example.md](worked-example.md)

## Check before handing over

1. Every item has a number in baht or units, a deadline and a next step.
2. No more than 6 items; the rest folded into 1 line.
3. Every source used was exported today; missing sources are named.
4. No platform deadline is stated as fact without the Seller Centre date checked.

Sources: [references/sources.md](shop-daily-briefing/sources.md)


## reference: sku-and-sheet.md

# SKU naming and master sheet template

Open at step 1 and 2 when naming SKUs or building the master sheet.

## SKU naming

`<CATEGORY 2–3 letters>-<PRODUCT 3–4>-<VARIANT>-<SIZE>`

| Example | Meaning |
|---|---|
| `BAG-TOTE-BLK-L` | bag, tote model, black, large |
| `SKN-SERM-30ML` | skincare, serum, 30 ml |
| `SET-TOTE2-BLK` | bundle of 2 black totes — a bundle has its own SKU and its components listed in the sheet |

Rules: capitals, hyphens, no Thai letters or spaces (some exports break on them), never reuse a retired code, colour codes fixed once (BLK, WHT, NVY, BEI…).

## Master sheet template

| SKU | Name (TH) | on_hand | reserved | available | buffer | Shopee | Lazada | TikTok | LINE/FB | avg/day | lead days | reorder point | reorder qty | supplier | last count |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BAG-TOTE-BLK-L | กระเป๋าผ้า ดำ L | 140 | 6 | =on_hand−reserved | 4 | | | | | 4.0 | 10 | | | | 2026-10-06 |

- `reserved` = paid orders not yet shipped
- `available` = `on_hand − reserved`
- `buffer` = units never shown anywhere, to absorb sync delay


## reference: sources.md

# Sources · multi-shop-stock

- The 28, 90 and 120-day lines for stuck stock are starting values taken from Anthropic's inventory-planner (`anthropics/knowledge-work-plugins` small-business, Apache-2.0, read 2026-11-10), not measured on Thai shops; tune them to your lead time.

# Sources · account-health and brand-protection

Last checked 2026-12-09. TikTok Shop Thailand AHR tiers, Store Rating, AHT under 15 hours, change-of-mind returns from 1 Oct 2026 (status: platform policy in force): [BigSeller, 14 Oct 2026](https://www.bigseller.com/blog/articleDetails/tiktok-shop-thailand-shop-health-store-rating-aftersales-policy-guide-2026.5011.htm) (vendor blog · แหล่งเดียว) · AHR scale 0–1,000 and start at 200, United States version: [PPC Land, 29 Jun 2026](https://ppc.land/tiktok-shop-blocks-new-listings-and-campaigns-when-seller-ahr-hits-150/) · ETDA 3-day report handling: [Tilleke & Gibbins, 17 Jul 2025](https://www.tilleke.com/insights/thailand-introduces-new-obligations-for-online-marketplaces/11/) · TikTok Shop Thailand AHR, official (0–1,000, start 200, tier table): https://seller-th.tiktok.com/university/essay?knowledge_id=8901265719953153&lang=en (checked 2026-12-09) · Shopee IP reporting and forms, official: https://help.shopee.co.th/portal/4/article/80736 (checked 2026-12-09) · Trademark Act s.108–110, official: https://www.ipthailand.go.th/images/633/law_a2534-2-edit.pdf (checked 2026-12-09) · Shopee and Lazada point tables, appeal paths, Lazada and TikTok IP forms, DIP fees: (รอยืนยัน · Shopee article 7052 opened 2026-12-09 in the built-in browser but its tier table is an image; ลองเปิดทั้งจาก cloud และ built-in browser community.lazada.co.th, ipthailand.go.th/th/trademark-006.html (404) 2026-12-09 ไม่ได้).


## reference: stuck-stock.md

# Stuck stock (สินค้าค้างสต็อก)

Open at the monthly count when the script reports slow, dead, or overstock SKUs.

Reorder rules only see what runs out; the money lost quietly sits in what never sells.

| Status | Test | What the script does |
|---|---|---|
| Slow mover (เคลื่อนไหวช้า) | no sale for 28 days | no days-of-cover figure, never reorders |
| Dead stock (สต็อกตาย) | no sale for 90 days | same, flagged louder |
| Overstock (ล้นสต็อก) | more than 120 days of sales on hand | counts only the units beyond 120 days |

These lines are starting values, not measured on Thai shops (source in `references/sources.md`).
1. Put **one line in baht at the top of the report**: money tied in stuck stock = units × cost per unit. The script prints it first (`เงินจมในสต็อกค้าง`).
2. For each stuck SKU give the owner 3 choices with the numbers that decide them (units left · sales per day · gross profit per unit, `pricing-and-costs`): **Keep** (stock is small, or a campaign sold it last year) · **Discount or bundle** (price still above cost after campaign fees; bundle with a fast seller) · **Delist** (no sale in 90 days and a discount would sell below cost; clear through a sale lot or return to the supplier if terms allow).
3. Never reorder a slow or dead SKU, even below the reorder point. The owner decides, the sheet does not.



## reference: worked-example.md

# Worked example · shop-daily-briefing

Exports at 08:30 (illustrative numbers): Shopee 23 orders to ship, 4 of them past ship-by; Lazada 1 return request due tomorrow, ฿890; TikTok Shop 2 parcels with no tracking update for 5 days; master sheet shows `BAG-TOTE-BLK-L` available 12, reorder point 126; 14 unanswered chats, 1 says "จะแจ้ง สคบ.".

Briefing:

1. Shopee ออเดอร์ 4 ใบเลยเวลาเตรียมส่ง รวม ฿2,360 · แพ็กก่อน ส่งทันรอบรถ 17:00
2. แชตลูกค้าขู่แจ้ง สคบ. (ออเดอร์ ฿1,250) · เจ้าของตอบเองภายในชั่วโมงนี้ ด้วยข้อเท็จจริงเท่านั้น
3. Lazada คำขอคืน ฿890 ครบกำหนดตอบพรุ่งนี้ · ตัดสินตามตารางใน `customer-care`
4. `BAG-TOTE-BLK-L` เหลือ 12 ชิ้น ต่ำกว่าจุดสั่ง 126 · ขายแค่ช่องทางเดียว และสั่งของวันนี้ (รัน `stock-calc.mjs`)
5. TikTok Shop พัสดุ 2 ชิ้นไม่ขยับ 5 วัน (฿640) · เปิดเคลมกับขนส่งและแจ้งลูกค้า
6. อีก 13 แชตถามสินค้า · ตอบหลังข้อ 1–5
