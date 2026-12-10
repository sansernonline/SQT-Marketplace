# playbook · print-job — files a print shop accepts first time

Use when: a flyer · name card · poster · vinyl banner · sticker · box or pouch · booklet goes to a print shop or a print-on-demand service
Result: print-ready PDF (or the POD service's PNG) per piece · a shop-answers card · a rights list · a proof request
Main principles: [`design-principles`](../principles/design-principles/SKILL.md) · [`print-and-rights.md`](../principles/design-principles/references/print-and-rights.md) first
Main skills: `print-ready-files` (`scripts/print_check.py` · `references/multipage-imposition.md` for over 2 pages · `references/label-packaging.md` and `references/packaging-dieline-ppwr.md` for a box or pouch) · `design-by-type` · `brand-kit` [`rights-and-trademark`](../skills/brand-kit/references/rights-and-trademark.md) · [`client-job-terms`](../skills/brand-kit/references/client-job-terms.md) for a client job · `copy-claims-check` when the piece sells · agents `art-director` · `design-critic` · team rules in [`team-roles`](../skills/superuser/references/team-roles.md)
Main patterns: Planning · Reflection (`handoff/agent-patterns`)

## ขั้นตอน — Steps (copy into the todo exactly)

1. Understand: write the shop-answers card from `print-ready-files` step 1 (real size · bleed · file type · colour profile · finishing or grommets), and decide the process: offset or digital press (CMYK) or print-on-demand (sRGB, the service's own spec). A shop that did not answer goes on the card as `(รอยืนยัน · ภายนอก: <shop>)`. For a client job, the quote carries the 6 lines of `client-job-terms` section 1 · ใคร: หัวหน้าทีม
2. Plan: one row per piece in a table `ชิ้น | ขนาดจริง+ตัดตก | กระบวนการ | หน้า | ตรวจด้วยอะไร`; a booklet adds page count and binding per `multipage-imposition.md`; a box or pouch adds the shop's dieline and the label text per `label-packaging.md`; selling into the EU adds `packaging-dieline-ppwr.md` · ใคร: หัวหน้าทีม
3. Lay out each piece at real size plus bleed with the safe margin, colour mode by process, small text in 100K black, Thai vowels checked before outlines, per `print-ready-files` steps 2–6 and `design-by-type` · ใคร: `art-director` ตัวใหม่ per piece
4. Build the rights list: every font, photo, icon and AI part with its licence and whether print use is covered, per `rights-and-trademark` section 1; a logo going on mass print gets the trademark check in section 3 first. Selling copy on the piece goes through `copy-claims-check` · ใคร: `art-director` ตัวใหม่
5. Export the PDF as the shop asks (default PDF/X-1a with trim and bleed marks), or the POD PNG at the product page's size, per `print-ready-files` step 7 · ใคร: ตัวเดิม (ถือไฟล์งานพิมพ์)
6. Check (ตรวจ) every PDF with `print_check.py pdf` · `ppi` · `ink` and `pdffonts`, then by eye against `print-and-rights.md` items 1–4 and the shop-answers card, row by row of the step 2 table · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
7. Fix the findings the lead has confirmed · ใคร: `art-director` ตัวใหม่
8. Check (ตรวจ) again every earlier finding and every changed file with the same commands until none is left · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
9. Report: files, the shop-answers card with open `(รอยืนยัน)` items, the rights list, the line "screen colour and print colour differ", and a proof request drafted for the owner to send before the full run (sending to the shop is `รออนุมัติ`) · ใคร: หัวหน้าทีม

## Done when

Every piece passes `print_check.py` and `pdffonts` at the shop's values · the rights list covers every third-party part · a proof request is ready before the real quantity · client job: the quote terms were agreed before work

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report.
