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
