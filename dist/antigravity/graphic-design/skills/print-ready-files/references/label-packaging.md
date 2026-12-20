# Labels and boxes: dieline, bleed and mandatory text (Thailand)

Use when a sticker label, pouch, box or carton goes to a printer, and when a food or cosmetic label must carry the text the law requires. It tells the designer what to ask the printer and what the Thai Food and Drug Administration (อย., Thai FDA) requires on the label. It is not legal advice: the licence holder or a person responsible for legal matters signs off the final text.

- Contents: [Dieline and bleed](#1--dieline-and-bleed) · [Printer questions](#2--printer-questions-ask-before-designing) · [Food label](#3--food-label-what-the-law-requires) · [Cosmetic label](#4--cosmetic-label-what-the-law-requires) · [QR and barcode](#5--qr-and-barcode) · [Handoff](#6--handoff-checklist)

## 1 · Dieline and bleed

A dieline is the printer's drawing of the cut and fold lines of the label or box. Take it from the printer or the box maker; do not draw one from memory.

- Build 3 zones: **bleed** (artwork runs past the cut line), **trim** (the cut line) and **safe zone** (text and logos stay inside, away from cuts and folds). Take the distances from the printer's template. If the printer gives none, use the defaults in `print-specs.json` (bleed 3 mm) and tell the owner they are this skill's default.
- Put the dieline on its own layer, in the spot colour name the printer asks for, and hide it in the final file unless the printer wants it.
- Keep glue flaps, fold lines and lock tabs free of key text. On a box, check that the text on every panel reads upright when the box stands as the customer sees it.
- For stickers on curved bottles, ask whether the label wraps, and keep text away from the seam.
- Note any finish (matt or gloss laminate, foil, emboss, varnish) as its own layer, since it changes how colour looks.
- Colour, resolution, PDF type and fonts follow `print-specs.md`. Ask for a printed proof of the first lot, since screen colour differs from print.

## 2 · Printer questions (ask before designing)

1. Which dieline file and format do you give me, and which paper or sticker material and thickness?
2. What bleed and safe margin do you need, and what is the smallest text and line you can print clearly on this material?
3. Which colour mode, how many spot colours, and is a white ink layer needed for clear or foil stickers?
4. Do you proof before the run, and does the proof cover colour, cut and fold?
5. What is the lot size, the price per change, and how many days from approved file to delivery?

(รอยืนยัน · agent: open 1 Thai printer's artwork guide for real numbers, since each shop sets its own bleed and minimum text size.)

## 3 · Food label: what the law requires

Source: Ministry of Public Health Notification No. 450 B.E. 2567 (2024) on labeling of prepackaged foods, as amended by No. 474 B.E. 2569 (2026). The English text used here is an unofficial consolidated translation on the Thai FDA site, and the Thai original prevails. Open the Thai text before print.

| Item | Rule in short (clause) |
|---|---|
| Language | Thai text on the label; other languages may be added (clause 5) |
| Name of food | Required, and it must not mislead (clauses 5(1), 14) |
| Food serial number (เลขสารบบอาหาร) | Required, in the form the FDA announcement sets (clauses 5(2), 9, 16) |
| Producer, packer or importer | Name and address; for imports, the importer plus the producer's name and country (clause 5(3)) |
| Net content | Metric: net weight for solids, net volume for liquids (clause 5(4)) |
| Main ingredients | Percentage by weight or descending order, with exceptions such as a label under 35 cm2 or a single-ingredient food (clause 5(5)) |
| Allergens | "Information for food allergy: contains ..." or "may contain ..." for the named groups: gluten cereals, crustaceans, eggs, fish, peanut, soybean, milk, tree nuts, shellfish and squid, sesame (clause 5(6)) |
| Food additives | Functional class plus name or INS number for colours, preservatives, flavour enhancers and sweeteners (clause 5(7)) |
| Flavour statement | If a flavour is added, say natural, artificial or natural-identical (clause 5(8)) |
| Date | "Consume by" or "Expiration date": day, month, year when shelf life is 90 days or less; month and year when longer (clause 5(9)) |
| Warning, storage, cooking | Where the product needs them; the Annex lists extra texts for products such as aloe vera, ginkgo, aspartame and chia (clause 5(10) to (13), Annex) |
| Brand mark | "Brand" or "Trade mark" or "Registered trade mark" next to the mark (clause 13) |
| Letter height | Name of food at least 2 mm (1 mm if the label is under 35 cm2). Items (4), (5), (6), (9): at least 1 mm for a label up to 100 cm2, 1.5 mm above 100 cm2 (clause 15, as amended by No. 474) |
| Contrast | Text and background must contrast so the text reads (clause 16) |
| Claims | No false, exaggerated or misleading words or pictures (clauses 4, 11, 12) |

- Digital labelling (a QR code) is allowed under No. 474 only if the data stays reachable at all times, and items (1), (2), (4), (5), (6), (9) and (10) of clause 5 stay on the pack (clause 5/1). Infant foods and food supplements must show everything on the pack.
- Some foods need FDA approval of the label before use (clause 8). Some foods are exempt, for example food sold at a stall where the seller can give the information at that moment. Additives, infant food and supplements are not exempt (clause 3).
- Nutrition labelling follows a separate notification (No. 445 B.E. 2566, with a later No. 467 B.E. 2568 listed). Open the FDA page for food labelling and nutrition labelling before designing a nutrition panel.
- Old labels may be used up for at most 2 years under the transition clauses. The exact end date depends on the gazette date of No. 474 (รอยืนยัน · agent: the effective date in the Thai original).
- Send every claim on the pack to `copy-claims-check`.

## 4 · Cosmetic label: what the law requires

Source: Cosmetic Committee notification on cosmetic labels B.E. 2562 (2019), made under section 22 of the Cosmetics Act B.E. 2558 (Royal Gazette volume 136, special part 172 ng, 8 July 2019). Thai text read from the Thai FDA cosmetic site.

Clause 1 lists what the label shows:
- cosmetic name and trade name, in letters larger than other text
- type of cosmetic
- every ingredient by the FDA-set name, in descending order of amount (colours and ingredients under 1% may follow in any order)
- directions for use
- maker's name and address, or for imports the importer plus the maker and country
- net content
- batch number
- month and year of manufacture
- month and year of expiry, when the shelf life is under 30 months or the product is on the annex list (for example products with hydrogen peroxide)
- warnings required by Cosmetic Committee notifications, if any
- notification receipt number (เลขที่ใบรับจดแจ้ง)

Other clauses:
- Language: Thai, readable, with other languages allowed. Ingredient names may be Thai, transliterated or English. Add "(nano)" after a nano-particle ingredient (clause 2).
- A pack with a label area under 20 cm2 shows at least the name, batch number, manufacture date, expiry and notification number. The rest goes on an insert or leaflet (clause 3).
- Imports may carry the Thai label within 30 days of release. Export-only goods follow the buyer country (clauses 4, 5).
- Claims: no false or misleading statements or pictures (clause 6).
- Extra warnings apply to certain ingredients and product types (sunscreens, preservatives, tanning products and others). The FDA lists each notification, so open the list and match the product's ingredients (รอยืนยัน · agent: which warnings apply to the specific product).
- This notification dates from 2019 and the warning notifications were amended up to 2025, so check the current text before print.

## 5 · QR and barcode

- QR code: print it in dark ink on a light, flat area with a clear border (quiet zone). Use the size the generator or printer gives, and test the printed proof with 2 different phones before the run. A QR on a curved or glossy surface needs a real test.
- Barcode (GS1): the number comes from the owner's GS1 membership, not a free generator. (รอยืนยัน · agent: GS1 Thailand page on minimum barcode size and quiet zone.)
- A QR for digital food labelling must point to a stable page (see section 3).

## 6 · Handoff checklist

- Dieline from the printer, with bleed, trim and safe zone checked.
- Every mandatory item in section 3 or 4 is present and measured against the letter-height rule.
- The licence holder has read the Thai text and approved it.
- Claims passed `copy-claims-check`.
- Proof requested; first lot checked for colour, cut and QR readability.

## Sources

- [Thai FDA: food labelling and nutrition labelling notifications page](https://food.fda.moph.go.th/food-law/category/food-labeling-and-nutrition-labeling/) · viewed 2026-11-29
- [Notification No. 450 B.E. 2567, English consolidated (unofficial), with No. 474 amendments](https://food.fda.moph.go.th/media.php?id=657392349080592384&name=P450_EN.pdf) · viewed 2026-11-29
- [Thai FDA: Notification No. 474 B.E. 2569 (Thai)](https://food.fda.moph.go.th/media.php?id=957835404017541120&name=P474.pdf) · downloaded 2026-11-29, text did not extract; amendments read from the English consolidated copy (รอยืนยัน above)
- [Thai FDA cosmetic site: cosmetic laws page](https://cosmetic.fda.moph.go.th/interesting-law/category/cosmetic-laws) · viewed 2026-11-29 (item 14.1, label notification B.E. 2562, read in full)
- Internal: `print-specs.md`, `print-specs.json` · read 2026-11-29
