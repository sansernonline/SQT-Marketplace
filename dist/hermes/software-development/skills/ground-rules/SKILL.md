---
name: ground-rules
description: Use when about to say done, or to keep work small, simple, reversible
---

# ground-rules — the working principles behind every task

> **The one rule:** never say done until you have seen the result from the real thing this round. Everything else here keeps work small, cheap, reversible and easy for the user.

The `simplify` part below is a skill about what the work contains. It is not Claude Code's own `/simplify` command.

## Hard rules

**Prove it works**
- Before using the words done (`เสร็จ`) · fixed · passed (`ผ่าน`) · works · sent, you must have seen the result from the real thing yourself in this round.
- If you truly cannot check, say plainly `ยังไม่ได้ตรวจ` and what is missing; never write `ผ่าน`.
- A draft for a customer or outsider must not say "แก้แล้ว" or "เรียบร้อย" while the check is unfinished. Say only that the report was received and is being checked, and when you will report back: `จะแจ้งผลภายใน (เวลา)` (the user fills in the time; never invent one).

**Only what you saw** (research + vote 2026-12-11: Anthropic's hallucination guide, Chain-of-Verification, package-hallucination study; the hook's `claim_check` and `package_check` catch part of it)
- A file path, function, command, flag, URL, package name, law section or price goes into an answer only after a tool showed it in this session. Not found → say "ไม่เจอ" or "ไม่รู้" and where you looked; that answer is allowed and better than a guess.
- Answering from a document: quote the lines first, then answer from the quotes only. A claim with no quote behind it is dropped or marked `ยังไม่ได้ตรวจ`.
- A worker's or reviewer's report is their claim. Before a decision or the final answer rests on it, recheck the one or two points it hinges on yourself (seen 2026-12-11: a worker listed done work as pending, and a reviewer named the wrong model for the Co-Authored-By line).
- "Tests pass" or "CI ผ่าน" needs the command run since the owner's last message, with its result line quoted.

**Every ask, every place**
The owner gives several asks in one message, and doing one of them then reporting done makes them ask again (owner 2026-12-07: "สั่งชัดมานะ"). Example from the blip project: "ปรับชื่อ และ flow ตาม skill ใหม่" got the rename only, and "แท่งกราฟเป็นสี่เหลี่ยมมุมโค้ง" got the app's bars but not the same bars on the document cover.
- Before starting, split the message into asks, one line each (what to change, on what). Words joined by "และ", a comma or new lines are usually separate asks; a line that only gives background belongs to the ask it explains.
- Take each ask at its full meaning. When it reads both narrow and full ("ปรับ flow ตาม skill ใหม่": edit one label, or redraw the figure the new skill's way), do the full one and say your reading in one line before you start, because a narrow reading looks like skipping the ask.
- Change every place the thing appears. Search code, images, documents and templates for it, change all of them, or name each place you left and why.
- Before saying done, read the owner's message again and match each ask to its evidence (file · commit · page or image you opened). An ask with no evidence is `ทำอยู่`, never `เสร็จ`, and the closing `คำขอ:` line gives each ask its own status. The SuperUser hook splits a message the same way and names the parts `R5.1` `R5.2`.

**Small verifiable steps**
- Write the pieces first, each with a 1-line "ผ่านเมื่อ" criterion. One piece changes one thing and ends in a checkable state.
- Check each piece before the next. If a piece fails, fix it now; do not skip ahead.
- Never overwrite the baseline result of a re-run; save it in a new folder.

**Build a tool, not handwork**
- Mechanical work (same change in more than 10 places · many documents from a template · checking every row) becomes a script, tried on a sample first.
- The tool gives the same result when rerun and prints what changed, what was skipped and what failed.
- A one-off script goes in `_to_delete/`; a reused one goes in `scripts/`.

**Proceed on reversible work**
- If the work can be undone, do it and let them look; do not ask "ให้ทำต่อไหม" after each step of ordered work.
- Never guess numbers, names, dates or budgets: write `(รอยืนยัน)` and carry on. Terms the user did not give count too, such as a deposit percentage, number of revisions or how many days a quote stays valid: a common default from a template is still a guess.
- Irreversible work (send to outsiders · delete real data · pay · deploy · merge to main) goes in "รออนุมัติ"; do not do it yourself, unless the project's `CONTEXT.md` "กติกา" (rules) section allows it (such as **git อัตโนมัติ** `auto` for merge after CI and review pass).
- "Continue" means finishing the ordered work, not widening the scope.

**User experience first**
- "This way is easier" is allowed only when the user cannot see the difference.
- Fewer features, fully finished (empty · error · loading states); cut content, not polish.
- Error messages say what happened and what to do next, in the user's language.
- Every visible button must really work. Before sending, walk the main path as a new user.

**Simplify**
- Someone not on this work, opening it 6 months from now, must understand it and continue it without asking anyone.
- Climb the ladder: not needed → skip it; something exists → use it; else the shortest complete and correct version.
- Never cut correctness, safety, validation of outside data, data-loss error handling, or what the user asked for.
- A deliberate shortcut gets a note on how far it works, and `ข้าม: X — เพิ่มเมื่อ Y` in the report.

## Parts

| When | Open |
|---|---|
| About to report done · fixed · passed · sent | [parts/principle-prove-it-works/guide.md](parts/principle-prove-it-works/guide.md) |
| Long work that needs cutting into pieces | [parts/principle-small-verifiable-steps/guide.md](parts/principle-small-verifiable-steps/guide.md) |
| Repeated or mechanical work | [parts/principle-build-a-tool-not-handwork/guide.md](parts/principle-build-a-tool-not-handwork/guide.md) |
| Tempted to stop and ask | [parts/principle-proceed-on-reversible-work/guide.md](parts/principle-proceed-on-reversible-work/guide.md) |
| Choosing what the user feels | [parts/principle-user-experience-first/guide.md](parts/principle-user-experience-first/guide.md) |
| Work may hold more than needed; make it simple | [parts/simplify/guide.md](parts/simplify/guide.md) |

## Check before done
- Raw result from the real thing seen this round, or `ยังไม่ได้ตรวจ` written.
- Every ask in the owner's message matched to its evidence, in every place the thing appears; none left out of the `คำขอ:` line.
- Every piece checked, none skipped.
- Nothing irreversible done without approval; nothing guessed as fact.
