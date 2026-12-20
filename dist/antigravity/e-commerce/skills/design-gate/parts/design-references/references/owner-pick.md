# Picking references from a board · design-references

Open at gate item 3 in `SKILL.md`, when references must be picked from a board. Since 2026-12-01 the pick is made by vote and shown, never asked (owner: "ไม่ต้องมานั่งถามอะไรเลย ให้ตัดสินใจด้วยการ research + vote").

Why a board and a vote, not one agent's eye: an agent picking from thumbnails on its own tends to land on a middle-of-the-road style (2026-10-28: the agent made the image itself, the owner said "bland"; the owner picked Stripe from the image board and the work passed).

- Select 4–8 references that open and really differ, then run `board <ประเภท> "<คำค้น>" --ref <URL> ...` to get one page with numbered screenshots.
- Open every image first. If a pop-up or cookie banner covers one, or the image is blank, drop it or swap it and run again.
- 3 fresh agents each get the board path, "สไตล์ออกแบบที่ชอบ" from `~/.claude/superuser-style.md` and the brief, and pick 1–2 pieces without seeing each other's choice; the majority wins (`decision-desk/decision-log`). A piece in a style the owner already chose wins outright.
- Show the board page path and the picked numbers under **ตัดสินใจเอง** (decided on my own) with a `D<n>`, so the owner can switch with one number. No question at the start, between steps or at the end; the 3 directions at the end are shown the same way.
- The vote's picks are not the owner's taste. Count a piece as liked or disliked only from the owner's own words (a switch · a comment).
- A subagent worker sends the board path and its pick back to the lead, who runs the vote.
- When the owner switches a pick or comments, record it at once per the section "Remember the owner's taste" in `SKILL.md`.

A reference only counts if its structure is clearly visible at the size you opened it. A thumbnail that shows only color, or a blank space where the image has not loaded, does not count. Theme stores blocking bots is normal (ThemeForest · TemplateMonster blocked bots 2026-11-06); try a store that opens, such as wordpress.org/themes, and note which site would not open.
