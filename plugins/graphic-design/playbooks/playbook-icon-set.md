# playbook · icon-set — one icon family for an app or brand

Use when: an app or website needs a set of screen icons · a brand needs its own icon family · an app icon and favicon in every size
Result: SVG icons · platform exports (iOS · Android · web favicon) · an `icon_check.py` comparison page · NOTICE with licences
Main principles: [`design-principles`](../principles/design-principles/SKILL.md) · [`icon.md`](../principles/design-principles/references/icon.md) first · [`print-and-rights.md`](../principles/design-principles/references/print-and-rights.md) items 6–7 when icons come from a set or AI
Main skills: `icon-design` (`references/icon-sets.md` · `references/category-research.md` · `references/specs.md` · `scripts/icon_check.py`) · `brand-kit` [`rights-and-trademark`](../skills/brand-kit/references/rights-and-trademark.md) · agents `art-director` · `design-critic` · `brand-keeper` · team rules in [`team-roles`](../skills/superuser/references/team-roles.md)
Main patterns: Planning · Reflection (`handoff/agent-patterns`)

## ขั้นตอน — Steps (copy into the todo exactly)

1. Understand: split the job per `icon-design` section 1 (screen icons from one set, or brand icons drawn new, or an app icon and favicon), list every icon needed with where it appears, and open `icon.md` · ใคร: หัวหน้าทีม
2. Plan: screen icons → pick one free set and record its licence per `icon-sets.md`; brand icons → category research with links per `category-research.md`, then 3 directions · ใคร: `art-director` ตัวใหม่
3. Pick the set or direction: the owner from the board, or the lead under **ตัดสินใจเอง** when the owner is away · ใคร: หัวหน้าทีม
4. Draw or adapt the icons on one grid and one stroke width, clarity first, per `icon-design` sections 2–3 · ใคร: `art-director` ตัวใหม่
5. Export the destination files per `specs.md` (iOS 1024 uncut corners · Android adaptive · web ICO, SVG and PNG sizes) and write NOTICE with name, version and licence of any picked set · ใคร: ตัวเดิม (ถือชุดไอคอน)
6. Check (ตรวจ) by running `icon_check.py` on every SVG, then by eye on the comparison page at 16 to 128 px on white, dark and the brand colour and the blurred image, per the `icon-design` section 4 list · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
7. Fix the findings the lead has confirmed · ใคร: `art-director` ตัวใหม่
8. Check (ตรวจ) again: the lead runs `icon_check.py` on every SVG and passes the output on, then every earlier finding is checked against it and the set is compared with the brand kit colours and logo · ใคร: หัวหน้าทีม (script) · `brand-keeper` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
9. Report: files per destination, the comparison page, NOTICE, and the rights line (no other brand's logo · AI parts listed) · ใคร: หัวหน้าทีม

## Done when

`icon_check.py` passes · every icon is distinct at 16 px by shape · every destination size exists · each picked set has its licence in NOTICE

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report.
