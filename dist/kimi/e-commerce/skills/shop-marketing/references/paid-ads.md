# Paid ads — Shopee, Lazada, TikTok Shop and Meta: budget, test, stop the losers

Use when a seller wants to start, size, test or stop paid ads on a marketplace or on Meta (Facebook, Instagram) and needs a plan the owner can approve.

> **One rule:** an ad is a test with a baht ceiling set by the owner. Money goes in only after break-even Return on Ad Spend (ROAS) is known for that SKU, and the ad stops when the numbers say so. The break-even formula lives in [`paid-ads-roas.md`](../../pricing-and-costs/references/paid-ads-roas.md); this file does not repeat it.

Rule status words used below: ใช้แล้ว = in force · ร่าง = draft · ข้อเสนอ = proposed or under study. Every platform rule carries a check date; ad features change often, so reopen the page before a paid run.

## 1 · Before any money

1. Work out `u` (profit per unit before ads), break-even ROAS and target ROAS with `paid-ads-roas.md` sections 1 and 2. If `u` is 0 or below, stop: fix price or cost first.
2. Pick the SKU: one with stock for the whole test, a clean listing (photos and keywords done in `sales-copy`) and a margin that leaves room. A weak listing wastes ad money because ads only buy visits.
3. Ask the owner for 3 numbers and write them down: **test ceiling** (baht per SKU per test, the most they accept losing), **test length** (days) and **who may pause the ad**. The skill never raises the ceiling and never fills a missing number.

## 2 · Where each platform's ads live

| Platform | Ad types the seller sets up | Official page to open (viewed 2026-11-29 unless stated) | Status |
|---|---|---|---|
| Shopee | Product Search Ads, Shop Ads, Live and Video Ads, GMV Max | Seller Centre → Marketing Centre → Shopee Ads; Shopee Ads Thailand help (FAQ 493/1797 for GMV Max) | ใช้แล้ว |
| TikTok Shop | Product GMV Max | TikTok Business Help Center "About Product GMV Max"; Seller University Thailand Ads FAQ | ใช้แล้ว |
| Lazada | Sponsored Solutions | Lazada Seller Center → Sponsored Solutions help (no public page loaded on 2026-11-29) | (รอยืนยัน) ลองเปิดทั้งจาก cloud และ built-in browser https://sellercenter.lazada.co.th 2026-12-09 ไม่ได้: ต้องล็อกอิน |
| Meta | Ads to a page, a website or a LINE link | Meta Ads Manager; Meta ad standards (transparency.meta.com/th-th/policies/ad-standards) | ใช้แล้ว |

- Fees, minimum budgets, bid ranges and any ad credit offers are set by the platform and change. Read them in Seller Centre on the day; do not copy a number from a blog or from memory.
- Meta in Thailand: advertisers whose ads reach Thailand and who meet Meta's risk criteria must verify who benefits from and pays for the ads, and failing the deadline stops delivery in Thailand (Meta for Developers post, 2025-10-27, viewed 2026-12-09; start date not given, so (รอยืนยัน) whether this shop is asked; a law-firm note reports a Thai notification in force 2026-11-01 that makes platforms verify every advertiser, see [`claims-and-disclosure.md`](claims-and-disclosure.md) section 5; ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09: etda.or.th เปิดได้แต่ไม่พบประกาศนี้ในหน้าแพลตฟอร์มดิจิทัลและข่าว pr-news หน้าแรก · ratchakitcha.soc.go.th ติด bot check). Status: ใช้แล้ว for notified advertisers.
- Ad wording is subject to the same claims rules as organic posts: run [`claims-and-disclosure.md`](claims-and-disclosure.md) before any ad text or image goes live.

## 3 · Run the test

| Step | Do | Check |
|---|---|---|
| 1 | Create one campaign per SKU, one change at a time (budget, keyword set or target ROAS, not all at once) | Name it `SKU-platform-date` so the report can match it |
| 2 | Set the owner's ceiling as the total or daily budget so the platform itself cannot overspend | Daily budget × days is not above the ceiling |
| 3 | Judge only at the check point: spend has reached the ceiling or the owner's days have passed | Earlier numbers swing too much to decide |
| 4 | Read Confirmed ROAS (not Placed), adjusted for the shop's own return rate, per `paid-ads-roas.md` section 2 | Compare with break-even for this SKU, not with a blog benchmark |
| 5 | Decide and write it in the weekly report ([`marketing-report.md`](marketing-report.md)) | Keep · pause · change target · change listing |

## 4 · Stop the losers

- **Pause** a campaign when Confirmed ROAS at the check point is below break-even. Report spend, sales, ROAS and the loss in baht.
- **Pause, not delete.** Pausing keeps the history and the settings; deletion needs the owner's yes. A paused ad stops spending, but check in Seller Centre that it shows as paused, and that no other campaign (for example an automatic GMV Max that replaced a manual ad) is still spending on the same SKU.
- **Do not chase.** Raising budget on a losing ad, or restarting the same campaign unchanged, needs a new decision by the owner with a reason (listing fixed, price changed, stock back).
- **Scale only the winners**, and only by the owner's decision, in steps the owner names. After any change recheck break-even, since price, cost, fees or campaign programmes may have moved.

## 5 · Money safeguards

1. The ceiling is the owner's; ask before any top-up or increase.
2. Do not delete the owner's ads, audiences or creatives without asking.
3. After pausing or deleting, list the shop's campaigns again and confirm the state, then report the real spend.
4. Stop is not destroy: a paused campaign keeps its data and may still hold unspent prepaid balance, so say where the balance sits (รอยืนยัน the refund rule in Seller Centre; public help pages: ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09: sellercenter.lazada.co.th ต้องล็อกอิน · seller-th.tiktok.com/university เปิดได้แต่ยังไม่พบหน้ากฎเรื่องนี้).

Keep ad invoices or top-up receipts monthly for the books (`shop-books`, as in `paid-ads-roas.md` section 6). General information, not accounting, tax or legal advice.

Last checked 2026-12-09 · Sources: [`sources-b.md`](sources-b.md) (paid-ads) · formulas and Shopee and TikTok pages: `paid-ads-roas.md` Sources (viewed 2026-11-29)
