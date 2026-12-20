# Sources · icon-design

- All numbers and rules: Material Design 1 · Lucide design principles · Atlassian · Fluent 2 · Apple HIG · Android Developers · Microsoft Learn · Evil Martians · Google Search Central · NN/g — links are in [`specs.md`](specs.md) · read 2026-10-26
- How designers work: Adobe Design "How to design effective icons" (find the metaphor · keep every round) · Sketch "How we redesigned the Sketch icon for Big Sur" (about 50 sketches, down to 2) — read 2026-10-26
- Icon set licenses: README and LICENSE files in the official repos · [`icon-sets.md`](icon-sets.md)
- No named designer's article on icons that look AI-made was found · the rules in section 3 of SKILL.md come from the round that actually failed on 2026-10-26 (not checked against research)

## Real example (red round · before the skill existed)

**Task 2026-10-26:** icons for 6 plugins, with 3 directions for the user to choose from · **What was done:** 3 agents each wrote SVG stroke by stroke for one direction (geometric · Thai everyday objects · initials) with no examples from the user · all passed `slop_scan` and `icon_check` · **Result:** the user rejected all 3 directions, "not nice at all" · **Lesson:** missing examples the user likes, and the tool used could draw only basic shapes · automatic checkers catch only technical faults

## Borrowed 2026-12-15 (adapted, short quotes only)

- Leonxlnx/taste-skill · `skills/taste-skill/references/icons.md` · commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` · MIT · read 2026-12-15 · adapted: real marks for named brands, full colour vs one tone, crop and size by shape, dark and light grounds (SKILL.md section 2 steps 6-8, section 4)
- nextlevelbuilder/ui-ux-pro-max-skill · `.claude/skills/design/references/icon-design.md` (title element) and `.claude/skills/ui-ux-pro-max/references/pro-rules.md` (one icon style per hierarchy level) · commit `2fb3173ce9dced5df78755fd71c1bbee421c6701` · MIT · read 2026-12-15 · adapted: SKILL.md section 4, `specs.md`, `scripts/icon_check.py` warning
