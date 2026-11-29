# Restricted products check — may this product be sold online at all?

Use before writing a listing for a new product, a new supplier or an imported lot: check whether it needs an อย. number, a มอก. licence, or may not be sold online, before any copy is written.

> **One rule:** no licence number checked in the official database today means no listing. The seller's word, the supplier's word or a number printed on the box is not a check.

This file decides **whether** a product can be listed. What the copy may claim is a separate check in [`prohibited-claims.md`](prohibited-claims.md). General information, not legal advice; when unsure, ask the agency before listing.

## 1 · Sort the product into a group

| Group | Examples | Who controls it | What the listing needs |
|---|---|---|---|
| Health products (ผลิตภัณฑ์สุขภาพ) | food and dietary supplements · drugs · cosmetics · medical devices · household hazardous substances (วัตถุอันตราย, e.g. insecticide, some cleaners) · herbal products · cannabis and hemp products | สำนักงานคณะกรรมการอาหารและยา (อย., Thai Food and Drug Administration) | a valid อย. number for this exact product (food number เลขสารบบอาหาร, cosmetic notification เลขที่ใบรับจดแจ้ง, drug or device registration). Some groups, such as prescription drugs, cannot be sold online by a normal shop at all (รอยืนยัน · agent: read the อย. rule on online sale of drugs and medical devices for each group) |
| Industrial goods under a mandatory standard (มาตรฐานบังคับ) | hair dryers · power strips · power banks · adapters · electric fans · cables · motorcycle helmets (examples named by สมอ. in June 2026) | สำนักงานมาตรฐานผลิตภัณฑ์อุตสาหกรรม (สมอ., Thai Industrial Standards Institute, TISI) | a มอก. licence for the maker or importer and the มอก. mark on the product. News reports 151 standards under control (รอยืนยัน · agent: read the current mandatory standard list on tisi.go.th; the site blocked automated reading on 2026-11-29) |
| Banned or tightly limited online | alcoholic drinks (online sale banned since Dec 2020, per the repo note in `live-selling-script.md`) · tobacco and e-cigarettes · weapons and parts · items each platform lists as prohibited | several laws plus each platform's own list | do not list (รอยืนยัน · agent: open each platform's prohibited and restricted items page in Seller Center, and the current alcohol and e-cigarette rules) |
| Everything else | clothing, bags, most home goods without power | no licence before sale | still check the platform's own restricted list for the category |

If the product fits more than one group (a hair dryer that also claims a scalp treatment), every group's check applies.

## 2 · Check the number in the official database

**อย. number**

1. Open the อย. search service: fda.moph.go.th → "ตรวจสอบการอนุญาต สถานที่/ผลิตภัณฑ์สุขภาพ" ([search page](https://porta.fda.moph.go.th/fda_search_center_new/)).
2. Search the number exactly as on the label. Match the product name, brand, maker or importer and the status (still valid, not cancelled).
3. If the listing will advertise food, drug or device benefits, also check the advertising permit in "สืบค้นข้อมูลใบอนุญาตโฆษณา" ([search page](https://alimentum.fda.moph.go.th/MAIN_SEARCH/MAIN/SEARCH_USER)).
4. No match, a different product name, or a cancelled number → stop and tell the owner. อย. hotline 1556 answers questions.

**มอก. licence**

1. Ask the supplier for the licence holder's name and the มอก. number of the standard.
2. Check it in the สมอ. e-licence system ([i.tisi.go.th/e-license](https://i.tisi.go.th/e-license/)) or ask สมอ. directly (รอยืนยัน · agent: confirm which public page lets a seller look up a licence by number without logging in).
3. An importer needs its own licence for each lot; a licence held by a different importer does not cover this lot.

Write down for every product: group · number · database checked · result · date checked · who checked. Keep the screenshot with the product file.

## 3 · What the platforms do

- อย. works with Shopee and Lazada to find and remove unregistered health products. Between September 2023 and 2024, Lazada removed 9,454 non-compliant listings and 30 vendors, and 134 sellers faced legal action (secondary source, Tilleke & Gibbins, 2025-05-28).
- From June 2026 Shopee checks some สมอ.-controlled goods against the สมอ. licence database by API before they can go on sale, starting with hair dryers and power strips; สมอ. says it will extend this to more goods and platforms (news report, แนวหน้า, 2026-06-11; รอยืนยัน on the platform side).
- Expect a listing without a valid number to be blocked or removed, and repeat cases to cost the shop more than the listing. Account penalties and appeals are not covered here (รอยืนยัน · agent: read each Seller Center penalty policy).

## 4 · When a listing is blocked or removed

1. Read the reason the platform gave, word for word, and save it.
2. Re-check the number in the official database (section 2).
3. If the number is valid, appeal through the platform's own route with the database screenshot and the licence document.
4. If the number is missing or wrong, keep the listing down. Do not relist under another name or category; that hides the product, it does not make it legal.
5. Tell the owner what stock is affected, so `shop-operations` can hold it.

## 5 · Imports

Goods ordered from abroad for resale need the same อย. or มอก. permission before sale, held by the importer. Check it before paying the supplier, not after the goods arrive. Cost side: `pricing-and-costs` [`import-landed-cost.md`](../../pricing-and-costs/references/import-landed-cost.md).

## Check before listing

- [ ] Group chosen, and every matching group checked
- [ ] Number found in the official database today, same product and maker, still valid
- [ ] Platform's own restricted list read for this category, with the date
- [ ] Record saved: group · number · database · result · date · who checked
- [ ] Then run the claims check in [`prohibited-claims.md`](prohibited-claims.md)

## Sources

- [อย. home page: services "ตรวจสอบการอนุญาต สถานที่/ผลิตภัณฑ์สุขภาพ", "สืบค้นข้อมูลใบอนุญาตโฆษณา", product divisions, hotline 1556](https://www.fda.moph.go.th/home) · viewed 2026-11-29
- [อย. product and premises search](https://porta.fda.moph.go.th/fda_search_center_new/) · viewed 2026-11-29
- [สมอ. e-licence system (licence types มอ. 1, 3, 5)](https://i.tisi.go.th/e-license/) · viewed 2026-11-29
- [แนวหน้า: สมอ. and Shopee API check, 151 standards, pilot goods (2026-06-11)](https://www.naewna.com/business/970236) · viewed 2026-11-29
- [Tilleke & Gibbins: Thai FDA partners with e-commerce platforms (2025-05-28)](https://www.tilleke.com/insights/thai-fda-partners-with-e-commerce-platforms-to-regulate-health-products-online) · viewed 2026-11-29
- Platform prohibited-item lists (Shopee, Lazada, TikTok Shop): not opened this round (รอยืนยัน)
