# skill: print-ready-files

Use when a flyer or name card goes to a print shop

# print-ready-files — prepare files for print shops and sign shops

> **Before sending to a print shop:** the work file must pass the eye gate of `design-gate/no-ai-look` and have the line `ด่านก่อนลงมือ:` (Gate before starting:) from the design stage (that section of `design-gate/design-references`, plugin `superuser`). If missing, go back and do that gate first, because print cannot be fixed afterward. For work the user or an outsider designed themselves, the line is not required, but you still run the eye gate of `design-gate/no-ai-look`.

> **One rule:** ask the shop before starting the file what it needs (color mode · bleed · file type · color profile), then follow the shop. The numbers below are what most Thai shops ask for; use them when the shop does not say.

## Use when
- Sending a flyer, poster, name card, sticker, vinyl banner, or sign to a shop
- The shop sends the file back (colors off · white edge after cutting · Thai text off or strange letters · pixelated image)
- Working in Canva or another RGB program and then sending to a print shop
- A T-shirt, mug, poster or other print-on-demand (POD) product goes to Printful, Printify or a similar service (step 3, POD branch)

Not for: screen posts or ads → `campaign-set` (sRGB, not CMYK) · online-store product pictures → `marketplace-product-images` · beauty and contrast review → `design-review` (do first) · brand colors, fonts, logo → `brand-kit` · Word/PDF documents read on screen → `software-development:document-design`. The reviewer for this file is agent `design-critic`.

## Steps
1. **Ask the shop 5 things:** real size · bleed · accepted file types (AI · PDF · PSD · JPG) · the CMYK color profile · for a vinyl banner, where the edge fold or grommet holes go. None of the 8 Thai shops checked states a profile on its website, only "CMYK", so you must ask.
2. **Set the page to the real size plus bleed.** Default bleed **3 mm** on every side. Extend backgrounds and fills to the bleed edge; keep text and logo at least **3 mm** inside the cut line. Thai name card 90 × 55 mm (file with bleed 96 × 61 mm; an 85 × 55 size exists, ask the shop). Vinyl banner: edge fold 3 cm per side · text at least 5 cm from the edge · grommets every 50 cm (รอยืนยัน, one shop's figures).
3. **Set the colour mode by the process.** Print-on-demand (Printful, Printify and similar): design and export in **sRGB** (Printful names sRGB IEC61966-2.1), usually PNG, at the size and DPI the product page states; the service converts to CMYK itself, so do not send CMYK, Adobe RGB or ProPhoto files, and use the service's mockup or CMYK preview to judge colour. Steps 4 and 7 do not apply to POD; follow the product's own file guidelines. Offset or digital press at a print shop: **set CMYK from the start.** Vivid screen colors (neon green · bright blue) cannot be printed. If working in Canva or RGB, tell the user the colors will look duller and have the shop make a proof first. Give the shop the Pantone code for key brand colors. If the shop names no CMYK profile, do not choose one yourself: send CMYK, tell the shop which profile you used, and ask for a proof (profile table in the reference).
4. **Small text and thin lines use pure 100K black only.** No rich black or registration black (a small plate shift blurs the text). Rich black is for large areas only. Total ink of all colors at most 300%.
5. **Resolution at real size.** Flyer, name card, poster, sticker: **300 ppi** (some shops accept 266; 72 is a screen value). Vinyl banner: **70–150 ppi** by viewing distance (close 150 and up · farther than 5 m 72 is enough · several meters wide can go below 100 · text and logo as vector). Never enlarge a small image and call it 300. Real resolution = pixel count ÷ print size in inches; read pixel size with Pillow, not the dpi value in the file.
6. **Thai fonts.** Check vowels and tone marks on screen first. If they float or sink, turn on the World-Ready composer (Illustrator/Photoshop: Preferences › Type › Show Indic Options, then Middle Eastern & South Asian or World-Ready). Then **Create Outlines** or embed the fonts in the PDF. Outlines freeze what you see, so a wrong tone mark at conversion is wrong permanently; keep 1 editable set. Check the font license allows embedding and printing: OFL fonts yes; SIPA national fonts (รอยืนยัน); purchased or aggregator fonts read the license, and if unsure convert to outlines (table in the reference).
7. **Export PDF as the shop asks.** If not specified, use PDF/X-1a (CMYK and spot only, transparency flattened, fonts embedded). PDF/X-4 only if the shop says it accepts it. Add trim marks and bleed; embed every image (not links).
8. **Check the PDF with tools**, then send with size · quantity · paper, and ask for a proof before the real print.

## Check with commands
```bash
pdffonts งาน.pdf        # คอลัมน์ emb ต้องเป็น yes ทุกแถว · ไม่มีแถวเลย = แปลงเป็นเส้นแล้ว
pdfinfo -box งาน.pdf    # TrimBox = ขนาดจริง · BleedBox ใหญ่กว่า TrimBox ด้านละ 3 มม. (8.5 pt)
pdfinfo งาน.pdf         # บรรทัด PDF version และ Producer บอกว่า export แบบไหน
```
Let the script compute instead of reading by eye (once per job; thresholds in [`references/print-specs.json`](references/print-specs.json), checked 2026-10-26; if the shop gives other values, use the flags):
```bash
python scripts/print_check.py pdf งาน.pdf --bleed-mm 3     # ระยะตัดตกทุกหน้า + ฟอนต์ฝัง (ต้องมี poppler)
python scripts/print_check.py ppi --px 1200 --mm 100       # 304.8 ppi · ไวนิลใส่ --kind vinyl [--min-ppi 150]
python scripts/print_check.py ink 80 70 60 90              # หมึกรวม C+M+Y+K ไม่เกิน 300%
python scripts/print_check.py --self-test                  # 3 mm = 8.50 pt · 1200 px at 100 mm = 304.8 ppi · 8/8
```
Passing still means you must ask the shop and ask for a proof. With no poppler the script says how to install it; `ppi` and `ink` work right away. The color mode of images inside a PDF: Acrobat Preflight or have the shop check.

## Check before done
- Got the shop's answers to all 5 things, or noted which it did not answer
- Page size = real size + bleed · all text inside the safe margin
- Print shop: CMYK · small text in 100K black · no color with total ink over 300% · POD: sRGB at the product page's size and DPI, no CMYK file
- Every image passes the resolution at real size
- Thai vowels and tone marks looked right before outlines · `pdffonts` passes · the font license allows embedding and printing
- Told the user screen color and print color differ, and asked for a proof before a large run

## References
- [`references/print-specs.md`](references/print-specs.md) — open for the status behind each value, the CMYK profile table, PDF/X choice, Thai font licenses, or the worked example
- [`references/print-specs.json`](references/print-specs.json) — thresholds the script reads
- [`references/sources.md`](references/sources.md) — open when re-checking sources (last checked 2026-10-26)
- [`references/label-packaging.md`](references/label-packaging.md) — open for stickers, boxes and pouches: dieline, bleed, and the text Thai law requires on food and cosmetic labels
- [references/multipage-imposition.md](references/multipage-imposition.md) — open for a booklet, catalogue or any job over 2 pages: page count multiples, binding, imposition, creep
- [references/packaging-dieline-ppwr.md](references/packaging-dieline-ppwr.md) — open for a box or pouch: dieline workflow and EU packaging rules (only if sold into the EU)


## reference: label-packaging.md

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


## reference: multipage-imposition.md

# Multi-page print: booklet, imposition, page count

Open for a booklet, catalogue, menu book, magazine, annual report or any job over 2 pages. Single-sheet bleed, ppi and PDF type are in `print-specs.md`; this file adds page count, binding, imposition and creep. Numbers below are common shop practice (อนุมาน) unless marked; every Thai printer sets its own, so ask the questions in section 5 first.

## 1 · Page count must fit the sheet

A sheet printed both sides and folded gives pages in blocks. Design the count to match, or the shop adds blank pages.

| Binding | Page count rule | Note |
|---|---|---|
| Saddle stitch (เย็บมุงหลังคา, staples through the fold) | Multiple of 4, cover included | A common limit is about 60 to 80 pages by paper weight; ask the shop |
| Perfect bound (ไสกาว) | Usually a multiple of 4; shops often fold in 8 or 16 page signatures, so ask which | Needs a spine width and a minimum page count (often about 40+; ask) |
| Sewn or hardcover | Multiple of 8 or 16 by the press | Ask for the signature size |
| Wire-o or spiral | Any even number | Keep text clear of the punched edge |

Count from page 1 on the front cover right side. Odd page numbers are right-hand pages, even are left-hand. Inside covers count as pages 2 and the second-last. Plan blank pages on purpose (notes, ads) rather than let them fall where they may.

## 2 · Spreads or single pages

1. **Ask first:** does the shop want reading-order single pages (the usual for offset and digital), or printer spreads? Never impose yourself unless asked; the shop's software does it and a self-imposed file breaks that flow.
2. Build every page at trim size with bleed on all outer edges (3 mm default, see `print-specs.json`), one page per PDF page, in reading order.
3. Cover as its own file when the stock differs, with the spine width given by the shop for the final page count and paper. Changing the page count changes the spine.
4. Facing pages share a gutter: keep text 10 to 15 mm from the binding edge for perfect bound, since the page curves into the spine (อนุมาน; ask the shop). Pictures across a spread must line up at the fold; do not put faces or key text on the fold.

## 3 · Imposition and creep (when you must hand over printer spreads)

- Imposition is the order that places pages on the press sheet so they fall in sequence after folding. For a saddle-stitch booklet of N pages, the outer sheet carries pages N and 1 on one side and 2 and N-1 on the other, and each inner sheet continues inward the same way.
- **Creep:** in a thick saddle-stitch booklet the inner sheets push outward when folded, so inner pages lose margin at the outer edge. The shop compensates by shifting pages; you keep outer margins larger than the minimum (at least 5 mm of safe margin on thick booklets, ask for the shop's figure).
- Check imposition with the shop's proof or a folded white dummy (a printed mock-up of the real page count and paper), since a numbering error shows only after folding.

## 4 · Files for multi-page jobs

1. One PDF, pages in reading order, with fonts embedded and images at 300 ppi at final size (`print-specs.md`).
2. Page numbers and running heads on a master layer so they stay consistent; check the first page numbered 1 sits on a right-hand page.
3. Check every spread for a heading cut by the fold, a table split across the gutter, and a widow (one word on its own line).
4. Run the preflight in `print-ready-files` on the whole file, not on page 1.
5. Name the file with the page count: `<project>-booklet-24pp-a5-2026-12-10.pdf`.

## 5 · Printer questions (ask before designing)

1. Binding, page count limit and the multiple you need (4, 8 or 16)?
2. Trim size, paper weight for cover and inner pages, and the spine width formula or your calculator?
3. Single pages in reading order or printer spreads; PDF/X type?
4. Gutter margin, creep allowance, bleed?
5. Do you supply a dummy or a digital proof, and what does it cost?

(รอยืนยัน · agent: take one Thai printer's booklet specification page and replace the "ask" values above with its numbers.)


## reference: packaging-dieline-ppwr.md

# Packaging dielines and EU packaging law (conditional)

Open for a box, carton, sleeve or pouch design. Basic dieline, bleed and Thai label law are in [`label-packaging.md`](label-packaging.md); this file adds the artwork steps for a box and the EU packaging regulation that applies only when the pack is sold in the EU. Not legal advice.

## 1 · Dieline workflow for a box

1. Get the dieline from the box maker, for the exact box style (straight tuck end, reverse tuck, sleeve, mailer, pouch) and board thickness. Do not draw one from memory; a 1 mm error shows at the fold.
2. Layers: dieline in a named spot colour (cut, fold, glue, bleed lines on separate layers), artwork below, finish layers (foil, emboss, spot varnish, white ink) each separate. Hide or keep the dieline per the printer.
3. Panel order and orientation: front, back, sides, top and bottom flaps. Rotate text on each panel so it reads upright when the box stands as the customer sees it (`label-packaging.md`, section 1). Keep text and barcodes clear of folds and glue flaps by the printer's safe margin.
4. Bleed past cut lines, and let colour wrap across a fold only if the maker says tolerance allows; colour change at a fold shows the shift.
5. Barcode on a flat panel, high contrast, quiet zone kept, size per the standard (GS1 guidance; `(รอยืนยัน · ภายนอก: open the GS1 Thailand size page)`).
6. Mock up: print the dieline at 100% on plain paper, cut and fold it, check the fit and the reading direction. Ask for a printed proof or white sample before the run.

## 2 · EU Packaging and Packaging Waste Regulation (PPWR): applies only if you sell into the EU

Ask the owner first: does the product go to the EU, now or planned? **No** → skip this section and write "EU packaging rules not applied: no EU sales" in the handoff. **Unknown** → write `(รอยืนยัน · ผู้ใช้: sells into the EU? yes / no)` and continue with section 1.

Facts opened 2026-12-10, source: European Commission, packaging waste page https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en :
- Regulation (EU) 2025/40, in force since 11 February 2025, generally applies from **12 August 2026**.
- Aim: all packaging on the EU market recyclable in an economically viable way by 2030.

Not confirmed this round (the full EUR-Lex text did not load): `(รอยืนยัน · ภายนอก: open https://eur-lex.europa.eu/eli/reg/2025/40/oj and read the Articles on labelling and harmonised sorting marks, material and substance restrictions, minimised packaging and empty space, reuse and recycled content, and the dates each starts)`. Until then:

| Design decision | Safe default if the pack goes to the EU | Label |
|---|---|---|
| Material and recyclability | Prefer a single material or an easily separable one; avoid foil laminates and mixed plastic-paper layers the recycler cannot split; ask the box maker for the recyclability statement | อนุมาน from the stated aim |
| Packaging size and empty space | Size the box to the product; avoid oversize boxes, false bottoms and thick inserts that only add volume | อนุมาน; the numeric limit is `(รอยืนยัน)` |
| Labels and sorting marks | Leave an empty panel space for a material or sorting mark the regulation may require; do not invent one | รอยืนยัน |
| Print claims ("recyclable", "eco", "plastic free") | Send every claim to `copy-claims-check`; keep proof of the material | จากกติกาในชุดนี้ |
| Producer duties (registration, representative in each country) | Belong to the seller, not the designer; flag them to the owner | `(รอยืนยัน · ภายนอก)` |

Also conditional on the product, not the pack: EU food-contact and toy or cosmetic rules; outside this file.

## 3 · Handoff checklist

- Dieline file name, box style and board recorded; mock folded and checked.
- Every panel reads upright; barcode scanned from a proof.
- Finish layers named; spot colours listed.
- EU line written: applied, skipped (no EU sales) or `(รอยืนยัน)`.
- Thai label text checked in `label-packaging.md`.


## reference: print-specs.md

# Print specs: sizes, resolution, PDF types, color profiles, font licenses, example

Open this when you need the status behind a value, the CMYK profile table, the PDF/X choice, a Thai font license answer, or the worked example. Thresholds the script reads are in [`print-specs.json`](print-specs.json).

## Sizes and distances

| Topic | Value | Status |
|---|---|---|
| Bleed | **3 mm** on every side (some shops 3–5 mm · the US uses 0.125 inch = 3.175 mm) | agreed by 5 shops |
| Safe margin inside the cut line | at least **3 mm** (various shops say 2–4 mm) | agreed by 5 shops |
| Thai name card | **90 × 55 mm** · file including bleed 96 × 61 mm (an 85 × 55 size exists too, ask the shop) | agreed by 4 shops |
| Vinyl banner: edge fold and grommets | edge fold 3 cm per side · text at least 5 cm from the edge · grommets every 50 cm | (รอยืนยัน) one shop's figures found, other shops say only "keep text away from grommets" |

## Resolution at real size

| Job | Resolution | Status |
|---|---|---|
| Flyer, name card, poster, sticker (offset and digital) | **300 ppi** at the real print size (some shops accept 266) · 72 ppi is a screen value | agreed by 5 shops |
| Vinyl banner | **70–150 ppi** by viewing distance: close viewing 150 and up · farther than 5 m, 72 is enough · a sign several meters wide can go below 100 · text and logo use vector | agreed by 4 sources (a range) |

## PDF for printing

| Type | How it differs | Use when |
|---|---|---|
| **PDF/X-1a** (ISO 15930-1 and -4) | CMYK and spot colors only, no RGB · transparency is flattened · fonts must be embedded | The shop does not say, or asks for "PDF/X" |
| **PDF/X-4** (ISO 15930-7) | Keeps transparency and layers · accepts RGB and profiled colors, and the shop converts them | The shop says it accepts X-4 (newer digital printers) |

## CMYK color profiles

The shop does not say: ask. No answer yet: do not choose yourself; send CMYK, tell the shop which profile you used, and ask for a proof.

| Profile | What it is | Status |
|---|---|---|
| Coated FOGRA39 (ISO Coated v2) | Offset on coated paper, per ISO 12647-2:2004 | confirmed by 3 sources (ICC registry) |
| PSO Coated v3 (FOGRA51) | The newer version, per ISO 12647-2:2013 | confirmed by 3 sources (ICC registry · ECI) |
| Japan Color 2001 Coated | Japanese standard, ships with Adobe programs · shops in Asia may ask for it | (รอยืนยัน) 2 sources · no Thai shop was found asking for either one |

## Thai font licenses and embedding in PDF

| Font | Can it be embedded in a PDF and printed for sale? | Status |
|---|---|---|
| Google Fonts fonts under the SIL Open Font License (OFL) | Yes, fully or partially embedded, and commercial printing is allowed | confirmed from the license issuer itself (OFL FAQ items 1.1 and 1.12) |
| The 13 national fonts of SIPA (TH Sarabun New etc.) | The DIP-SIPA license allows use, copying, modification, and distribution, and forbids selling the font alone (bundling with software is allowed) · a modification must be notified to DIP and SIPA in writing and the font renamed · it does not mention embedding directly · TH Sarabun New is GPL-2.0 or later with an exception that allows embedding in documents | (รอยืนยัน) checked 2026-10-26 from a secondary source, SIPA's official text not yet read |
| Purchased fonts or free fonts from font-aggregator sites | Read that font's license · not sure: convert to outlines | none |

## Checking images and PDFs

Poppler commands verified to exist on poppler 25.07.0 (2026-10-26). Images: real resolution = pixel count ÷ print size in inches; use Python Pillow to read the pixel size and calculate, and do not trust the dpi value in the file. The color mode of images inside a PDF can be checked with Acrobat Preflight or by having the shop check (a free command on this machine has not been tested).

## Real example

Task: a coffee shop will print 500 A5 flyers and a 1 × 2 m vinyl banner for the storefront, designed in Canva.

| Step | What was done | Result |
|---|---|---|
| Ask the shop | Asked the 5 things in step 1 | The shop wants PDF CMYK, 3 mm bleed, vinyl with grommets at 4 corners |
| Flyer | Canva download PDF for print, ticked crop marks and bleed, chose CMYK | `pdffonts` every row emb yes · `pdfinfo -box` BleedBox larger than TrimBox by 8.5 pt per side |
| Vinyl banner | Real-size file 100 × 200 cm at 100 ppi · text 5 cm from the edge | Told the user the logo's neon green will look duller, asked for a proof |


## reference: sources.md

# Sources · print-ready-files

Last checked 2026-10-26.

- Thai print shops' file submission pages (the shop sets its own rules): [Roongsiri Greenprint](https://roongsirigreenprint.com/design-and-preparing-files-for-printing/) · [Plusprinting](https://plusprinting.bookplus.co.th/artworkforprint/) (PDF/X-1a:2001) · [GiantPrint checklist](https://giantprint.co.th/prepare-print-files-checklist-sme/) · [GiantPrint vinyl resolution](https://giantprint.co.th/vinyl-banner-resolution-dpi-guide/) · [Lanna Printing](https://lannaprinting.com/articles/) · [Hero Print](https://hero-print.com/) · [Laxmirung name cards](https://laxmirung.com/office-namecard/blog/business-card-size-print-setup) · [PP-Sticker vinyl](https://pp-sticker.com/print/vinyl-banner/) · [Pimdai vinyl](https://pimdai.com/first-time-vinyl-banner-order-file-and-size-guide/)
- 100K black and total ink: [Nettl](https://www.nettl.com/uk/shop/file-supply/5366) · [Caxton](https://caxton.co.nz/page/What-is-Rich-Black) · [4over4](https://v2.4over4.com/guide/cmyk-values-for-print-explained) · vinyl 100–150 ppi: [4over4 FAQ](https://mapp.4over4.com/faqs/banners/what-resolution-do-i-need-for-banner-printing)
- Color profiles: [ICC registry FOGRA39](https://registry.color.org/cmyk-registry/fogra39) · [ICC registry FOGRA51](https://registry.color.org/cmyk-registry/fogra51) · [ECI downloads](https://www.eci.org/doku.php?id=en:downloads)
- PDF/X: [CreativePro](https://creativepro.com/choosing-the-right-pdf-preset/) · the PDF Association conformance table (read through search results, the web page returned 403) · iso.org and helpx.adobe.com returned 403 when checked
- Fonts: [OFL FAQ](https://openfontlicense.org/ofl-faq/) · [DIP-SIPA license](https://fedoraproject.org/wiki/Licensing/DIP_SIPA_Font_License) · floating tone marks: [Wongnai](https://www.wongnai.com/articles/how-to-fix-thai-intonation-marks) · [Grappik](https://grappik.com/how-to-fix-thai-intonation-marks) (no Adobe page was found, so it is still a method from users)
- Print-on-demand colour (checked 2026-12-10): [Printful: prepare the perfect print file](https://www.printful.com/blog/everything-you-need-to-know-to-prepare-the-perfect-printfile) ("Use standard RGB IEC61966-2.1 (sRGB)" · PNG or JPEG · 150–300 DPI by product · max upload 200 MB; Printful's help-center articles returned 403) · [Printify: common print design mistakes](https://printify.com/guide/common-print-design-mistakes-and-limitations/) (uploads are RGB; print providers convert to CMYK and each provider's conversion may vary; Printify's help center returned 403, so per-product DPI and formats are read in its Product Creator)
