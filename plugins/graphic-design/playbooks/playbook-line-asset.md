# playbook · line-asset — LINE rich menu or stickers that pass review

Use when: a LINE OA needs a rich menu · a sticker or emoji set for LINE Creators Market · "ทำริชเมนู" · "ทำสติกเกอร์ไลน์"
Result: rich menu image(s) plus a button-area table, or a sticker set (main · tab · stickers) · checker reports · a submission checklist
Main principles: [`design-principles`](../principles/design-principles/SKILL.md) · [`line.md`](../principles/design-principles/references/line.md) first
Main skills: `line-design` (`references/rich-menu.md` · `references/sticker.md` · `scripts/richmenu_check.py` · `scripts/sticker_check.py`) · `image-generation` · `brand-kit` (style lock sheet) · `copy-claims-check` for selling text on a menu · `line-oa` (plugin `e-commerce`, if installed) to wire the menu to the account · agents `art-director` · `design-critic` · `brand-keeper` · team rules in [`team-roles`](../skills/superuser/references/team-roles.md)
Main patterns: Planning · Reflection (`handoff/agent-patterns`)

## ขั้นตอน — Steps (copy into the todo exactly)

1. Understand: rich menu or sticker set (or both), the account's real tasks or the character's use, and the limits read from `line-design` `richmenu-limits.json` or `sticker-limits.json`; open `line.md` before any picture · ใคร: หัวหน้าทีม (unclear brief: `brainstormer` ตัวใหม่)
2. Plan: rich menu → a table `ปุ่ม | งานของลูกค้า | action | ขนาดพื้นที่`, most-used task in the biggest area; stickers → a list of everyday Thai phrases per sticker with the count the market allows · ใคร: หัวหน้าทีม
3. Lock the style per `brand-kit` style lock sheet (colours from the real logo, line weight, character turnaround for stickers), then run the `line-design` pre-work gate (live references · 3 directions · one picked) · ใคร: `art-director` ตัวใหม่
4. Make the images per `line-design` hard rules: rich menu at the allowed size with readable Thai labels at phone size; stickers on transparent background with the required margin, plus main and tab images · ใคร: `art-director` ตัวใหม่ per batch
5. Check (ตรวจ) by running `richmenu_check.py` or `sticker_check.py` (all must pass), then by eye on a real phone-size preview against `line.md` and the style lock sheet · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
6. Fix the findings the lead has confirmed · ใคร: `art-director` ตัวใหม่
7. Check (ตรวจ) again: the lead runs the step 5 checker script and passes the output on, then every earlier finding is checked against it and the set is compared with the brand kit · ใคร: หัวหน้าทีม (script) · `brand-keeper` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
8. Report: files, the button-area table or sticker list, checker output, and what the owner does next (upload in LINE OA Manager or Creators Market; publishing is `รออนุมัติ`) · ใคร: หัวหน้าทีม

## Done when

The checker script reports all pass · every rich menu label reads at phone size · every sticker matches the lock sheet · the owner has a submission checklist

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report.
