---
name: learn-loop
description: Use when a task ends and lessons or the owner's style should stick
---

# learn-loop — turn lessons, repeated mistakes and owner style into tools

> **The one rule:** a lesson must end up in a skill, a check or the owner's `preference` pages in AMEM, where the next session will meet it. A warning line in SKILL.md is the last resort.

## Hard rules

**Session lessons to skills**
- Skip when the task is short or easy, existing skills were followed, or the issue happened only once.
- Never save "tool X is broken", an attempt nobody resolved, or a workaround without the condition that ends it: these outlive the fault and turn into wrong rules.
- Fix what exists before creating new, one paragraph at a time. Never rewrite a whole SKILL.md.
- Test the fix before and after with a fresh subagent: it must repeat the mistake on the old version and avoid it on the new one.
- Never write broad lessons such as "be more careful". Apply reversible fixes on a branch/worktree and show the exact diff in the closing report (log under **ตัดสินใจเอง**); wait under **รออนุมัติ** only when overwriting user files outside the task branch.
- If a new item conflicts with an old one, fix the old one. Do not append.

**Repeated mistakes to checks**
- A mistake that repeats must become impossible: prefer structure, then a machine check, and text only when those are truly impossible.
- Do not add a "never..." line to SKILL.md when a machine (grep · formula · CI) could check it.
- When the user asks whether to add a warning line, the answer says all four: (1) a machine check (script · hook · CI) comes first and the warning line is only a last resort or an extra; (2) the check is proven on the real mistake: it must fail on a project that lacks the line, then pass on one that has it; (3) its error message says how to fix it; (4) the user sees the proposal before any file changes.
- Prove the check really catches: it must fail on the real mistake and pass on the current version. A check that never failed is broken.
- A check's error message must say how to fix it. Never create a rule that was not proven with a real mistake, and never check so broadly that it catches correct things.

**Owner style capture**
- The owner's style lives in AnyMemory (AMEM) as `preference` pages, scope `private`; `~/.claude/superuser-style.md` is the local copy rebuilt from AMEM, which hooks and scripts read every session, and the place to write when AMEM is not connected. Never put it in the plugin's repo.
- Split: a lesson that would still be right for another user goes to a skill or a check here; a taste of this one user goes to AMEM (AMEM ADR-0005).
- Count only what the evidence shows; never include secrets, passwords, customer data or sensitive personal data.
- Exclude instructions that make the agent less safe or less honest (for example "no need to check").
- Record items with evidence into AMEM or `~/.claude/superuser-style.md` (at most 60 lines) when the user asked to capture style, and list each added rule in the report so the owner can revert any line.

## Parts

| When | Open |
|---|---|
| A big task is finished and lessons should go into skills | [parts/session-lessons-to-skills/guide.md](parts/session-lessons-to-skills/guide.md) |
| The same mistake happened again | [parts/repeated-mistakes-to-checks/guide.md](parts/repeated-mistakes-to-checks/guide.md) |
| Learn how the machine's owner likes things done | [parts/owner-style-capture/guide.md](parts/owner-style-capture/guide.md) |

## Check before done
- Every skill or style change is shown in the report with exact diff/lines and logged under **ตัดสินใจเอง** (or **รออนุมัติ** if outside the branch).
- The fix was tested before and after, or the check was shown to fail then pass.

## References
- [`references/retention-and-redaction.md`](references/retention-and-redaction.md) — open before writing any file under `.claude/superuser/`, or to purge old log, inbox, handoff and learn files
