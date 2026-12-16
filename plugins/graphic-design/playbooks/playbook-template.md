# playbook · <name> — <what it does, in at most 8 words>

Use when: <the situation, or 2–3 phrases the user says>
Result: <what the user gets · file format>
Main principles: [`<principle skill>`](../../<principle skill>/SKILL.md) · <the `references/*.md` files to open first>
Main skills: <the skills the steps call, with the `../skills/superuser/references/` file for each>
Main patterns (optional): <Planning · ReAct · Reflection · Multi-Agent · MoA (Mixture-of-Agents) · Reranker used> (`handoff/agent-patterns`)

## ขั้นตอน — Steps (copy into the todo exactly)

Labels kept in Thai because the validator matches them: `ใคร:` = who · `หัวหน้าทีม` = the lead · `ตัวใหม่` = fresh (a new instance) · `ตัวเดิม (ถือ …)` = the same agent, holding something.

1. Understand: <what to read · what to compare against> · medium and up: fill `skills/superuser/templates/PRE-PROMPT.md` from the order first and work from it · ใคร: หัวหน้าทีม
2. Plan: <split into checkable pieces> · ใคร: หัวหน้าทีม (unclear brief: `brainstormer` ตัวใหม่)
3. Do: <one piece at a time> · ใคร: `<branch agent>` ตัวใหม่ per piece (<model tier>)
4. Prove (พิสูจน์): <what to check against the real thing, and with what> · ใคร: `reviewer` ตัวใหม่ (or the branch's specialist reviewer) · fail → fix → recheck
5. Report: <what must be in the answer> · ใคร: หัวหน้าทีม

## Done when

<1–2 lines of checkable conditions>

---

How to use this template
- **Assemble on the spot during the work.** Write to this structure straight into the todo, no file needed, and say in the final report that it was assembled on the spot.
- **Make it a permanent playbook.** When the same pattern is used 2 or more times and the user agrees, create `playbooks/playbook-<name>.md` (next to this template) and add 1 row to the playbook table in section 2 of `superuser`.
- Each step must be checkable. A step you cannot give a "done when" must be split smaller, and the total is at most 9 steps.
- **Tie requirements to criteria before doing.** For work with many requirements, the planning step writes a table `ข้อกำหนด | อยู่ส่วนไหนของงาน | ตรวจด้วยอะไร` (requirement | where in the work | how to check). A requirement with no place or no way to check is the one that will slip · the prove step uses this table, row by row.
- **Detail only the next 2–3 steps.** Further steps get only a heading · a step that breaks twice → split into sub-steps, do not retry the same way (the ADaPT idea — As-needed Decomposition and Planning: split the task when it fails).
- **A step that cannot be undone locally** (migration · overwriting a file · deleting) → back up or dry-run first within the same step · a step that affects outsiders still goes to "รออนุมัติ" (awaiting approval) as before.
- **Building something new.** The first doing step is a thin path that works end to end, 1 line from start to finish, then fill in part by part.
- **A step handed to someone new ends with a stage card** `handoff/<task-id>/<NN>-<step>.md` (`handoff` section 4b) · the next step's brief points to that card only, not to the chat.
- **Every step says `ใคร:` (who:)** at the end of the line: the lead · a real agent name in backticks (or `general-purpose` · `Explore` · `Plan`) · a fresh agent every step, except holding something hard to transfer, "the same one (holding …)" · the user is not the one doing a middle step (ask together at the start, or "รออนุมัติ").
- **The check step sits after the last doing step.** A fresh `reviewer` (or a specialist reviewer such as `design-critic` · `qa-tester`) · the lead confirms every finding itself · the user choosing a path does not count as a check · `validate-marketplace.mjs` checks all of this.
