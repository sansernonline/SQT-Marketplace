# Search and SEO — marketplace keywords and the shop's own website

Use when a seller wants more visits from search: words in a Shopee, Lazada or TikTok Shop listing, or Search Engine Optimization (SEO) for the shop's website.

> **One rule:** use words that buyers really type, from the platform's own search suggestions, and change one thing at a time so the result can be read. No platform publishes its full ranking formula, so any "secret ranking trick" is a guess and is labelled as one.

## 1 · Marketplace search (Shopee, Lazada, TikTok Shop)

Keyword method, sheet and the "main keyword" test: [`keyword-and-photos.md`](../../sales-copy/references/keyword-and-photos.md). Listing text and titles: `sales-copy` `product-listing.md`. This file adds how to test and read the result.

1. **Pick the main keyword** by the method in `keyword-and-photos.md` (in search suggestions and in most top-seller titles). Never use a competitor's brand name: it breaks listing rules.
2. **Change one thing per test**: title order, or the first 2 photos, or price, not all at once. Write the date and the old value, so the change can be undone.
3. **Wait the owner's number of days**, then read the shop's own Seller Centre analytics for that listing: impressions or views, clicks, orders. The names of the report pages differ per platform and change (รอยืนยัน, open Seller Centre and note the page used; public help pages gave no list: ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09: sellercenter.lazada.co.th ต้องล็อกอิน · seller-th.tiktok.com/university เปิดได้แต่ยังไม่พบหน้ากฎเรื่องนี้).
4. **Judge on orders per view**, not on views alone: more visits from a keyword that does not buy are a cost when ads run on the same listing (see [`paid-ads.md`](paid-ads.md)).
5. **Keep a log**: date · listing · change · result · decision. A result with very few orders is noise; the owner decides how many orders count as enough (do not use a made-up threshold).
6. Claims in titles and descriptions follow [`claims-and-disclosure.md`](claims-and-disclosure.md): no "ดีที่สุด", no disease or body claims.

## 2 · The shop's own website

For a shop with its own site (WordPress, Shopify or custom), start from Google's own guidance and open it again before advising, since it is updated.

| Area | What to do | Source and status |
|---|---|---|
| Product data | Add Product structured data (name, image, price, availability) so Google can understand each page; test with Google's Rich Results Test | Google Search Central "Include structured data relevant to ecommerce" · ใช้แล้ว (Google guidance) |
| Product feed | Choose a way to share product data with Google (page markup, or a feed in Merchant Center) | Google Search Central e-commerce overview, page updated 2025-12-10 · ใช้แล้ว |
| URLs and site structure | Avoid crawling and URL-design problems specific to shops; use navigation and internal links to show which pages matter | Same overview page · ใช้แล้ว |
| Reviews | Write helpful product reviews or let real buyers write them; do not fake them (see claims file) | Same overview page · ใช้แล้ว |
| Page quality, speed, accessibility | Run the `web-audit` skill (plugin `software-development`, if installed) for speed, accessibility and SEO checks | Skill in this suite |
| Deep SEO work (audit, keyword clusters, technical fixes) | Hand to the agent `seo-specialist` (plugin `software-development`, if installed) with the shop's product list and goals | Agent in this suite |

- Ask the owner for Search Console access before any technical advice; never guess a site's current ranking, and never promise a position or a date.
- Keep product titles on the website the same as on the marketplaces, so a returning buyer recognises the product (`keyword-and-photos.md` photo rule).
- Do not buy links or copy a competitor's text: both are against Google's spam policies: buying or selling links for ranking is link spam unless marked `rel="sponsored"` or `rel="nofollow"`, and republishing others' content without added value is scraping ([Google, Spam policies](https://developers.google.com/search/docs/essentials/spam-policies), updated 2026-11-23, viewed 2026-12-09; ใช้แล้ว) and copying is also a copyright risk.

## 3 · What to report

Weekly, per listing or page tested: change made · date · views · clicks · orders · decision. Put it in [`marketing-report.md`](marketing-report.md).

General information. Last checked 2026-12-09 · Sources: [`sources-b.md`](sources-b.md) (search-and-seo) · `keyword-and-photos.md` (last checked per `sales-copy` sources)
