# playbook · visual-parity — the real screen must match the reference

Use when: making a screen match a mockup · moving a screen from an old technology to a new one and it must look the same · the user says "ไม่เหมือนแบบ" (it does not look like the design)
Main principles: [`dev-principles`](../principles/dev-principles/SKILL.md) · [`references/ui.md`](../principles/dev-principles/references/ui.md)
Main skills: the project's app-checking skill (`test-automation`) · `spec-to-code-loop` (`scripts/mockup_diff.py`) · `ui-craft` · the skill for the screen kind (`ui-craft` parts `web-app-design` · `mobile-app-design` · `windows-app-design`) · `ground-rules/principle-prove-it-works`

## ขั้นตอน · Steps (copy into the todo as written)

1. Open the principle file [`references/ui.md`](../principles/dev-principles/references/ui.md) first. Identify the reference (a file in `mockup/` or the old system's screen) and the real screen to compare, as pairs · ใคร: หัวหน้าทีม
2. Capture both sides at the same window size with identical fixture data (waiting for `document.fonts.ready` and freezing CSS animations/transitions) by running `spec-to-code-loop/scripts/mockup_diff.py`, saving `<screen>.png` and `<screen>.report.md` in `_to_delete/parity/` · ใคร: `qa-tester` ตัวใหม่
3. Inspect all 3 layers — **Layer 1:** DOM computed-style, bounding-box, missing-control and text-clipping table in `<screen>.report.md` (`font-size`, `font-weight`, `color`, `border-radius`, `padding`, box position/size) · **Layer 2:** per-zone (`header`, `aside`, `main`, `footer`) and overall pixel diff in `<screen>.png` · **Layer 3:** visual order, Thai vowels/line wraps, and Empty/Loading/Error states · ใคร: `qa-tester` ตัวใหม่
4. Make a list of the differences found, `| จุด | ต้นแบบ | ของจริง | แก้ที่ไฟล์ |` (spot · reference · real · file to fix), starting from exact CSS/box numbers in `<screen>.report.md` and ordered by what the user sees first · ใคร: `qa-tester` ตัวใหม่
5. Fix one group at a time, and re-run `mockup_diff.py` after each group to confirm DOM issues and zone diff drop · ใคร: `developer` ตัวใหม่ per group · `qa-tester` ตัวใหม่ captures the comparison
6. For differences that are deliberate (the reference breaks `ui-craft` rules or cannot really be built), do not fix them to match, but record the reason in `decision-desk/decision-log` · ใคร: หัวหน้าทีม
7. Click every button on the real screen to confirm it works. Do not stop at looking the same · ใคร: `qa-tester` ตัวใหม่
8. Check (ตรวจ) that every difference in the step 4 list and `<screen>.report.md` is closed (`dom-issues 0` or justified in step 6; `dom-issues skipped` on a screenshot means words, sizes and missing controls are checked by eye), every zone and latest 3-panel comparison matches the reference, and the step 6 reasons hold up · if it fails → loop per the check rounds in [`team-roles`](../skills/superuser/references/team-roles.md) (judge the result per [`references/ui.md`](../principles/dev-principles/references/ui.md)) · ใคร: `reviewer` ตัวใหม่
9. Finish with `superuser/status-report` · ใคร: หัวหน้าทีม

## Done when

Every pair has a latest comparison image, and every remaining difference has a reason attached
