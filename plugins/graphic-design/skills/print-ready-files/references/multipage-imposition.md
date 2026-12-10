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
