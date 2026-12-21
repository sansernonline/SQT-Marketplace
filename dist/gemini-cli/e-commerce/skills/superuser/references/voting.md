# Deciding by research and voting — the full procedure

This file is identical in every plugin. The original lives in plugin `superuser`. The summary is in `SKILL.md` section 6. Open it when an item has changed and affects the work (a value in the spec · a technical path · an owner · a cost).

1. **Research first with a hard Source-Tier Gate**, per `research-with-sources` (≥ 3 independent sources · at least 1 Tier-1 official source), then write **one decision sheet covering every item**.
   - **Source-Tier Gate (no voting on hallucinations):** rank every piece of evidence before sending it to voters — **Tier 1:** official documentation, primary statute/Royal Gazette (`rd.go.th`, `krisdika.go.th`), peer-reviewed standard (ITU/EBU/W3C/SEC/FIA), or measured command output from this machine · **Tier 2:** independent technical benchmark, vendor engineering post, or textbook reference · **Tier 3:** blog, forum, or AI summary (never counts toward `จากแหล่ง`). If an option lacks at least 1 Tier-1 source (or measured output), label it `(ยังไม่ได้ตรวจ)` and do NOT let voters invent facts to fill it in — research first or pick the reversible fallback.
   - Per item: the topic · 2–4 real options · evidence (exact URL + date checked + Tier) · the default of the owner concerned.
   - Collect the list with a loose search pattern (a label with or without brackets is found), then count the labels against the number of rows in the sheet. They must match before voting.
   - For an item that conflicts with the law or with text the document itself cites, attach that text to the sheet.
2. **Send 3 fresh agents together in one message**, each from a different angle: **cost & maintainability** · **risk, security & Devil's Advocate** (must try to break the leading option and expose hidden assumptions or hallucinated claims) · **fast to deliver and easy to reverse**.
   - They do not see each other's answers · per item, 1 path + a 1-line reason.
   - All 3 use the same agent type + `sonnet` + effort `low` (voting needs no deep thought), except at the risky level in the table below.
   - **The number of voters is fixed at 3 at every work level.** Work level or effort changes the number of searchers and the rounds swept in step 1, not the number of voters, so a "2/3 vote" on small and big work can be compared.
   - **Table of values by level** (self-set, not yet measured · tune from the log via `superuser/model-scorecard`)

     | Level | Searchers in step 1 | Voters (type + model + effort) | Items that need an extra confirmation by a checker |
     |---|---|---|---|
     | General | 1 | 3 × `sonnet` + `low` | Won 2/3 or touches the law |
     | Risky (money · law · health · sent to outsiders) | 3, each on a different source | 3 × `opus` + `medium` + a `payoff` table | Every item that is not 3/3 |
   - **Stop counting when the result can no longer change.** When there are several items to vote on and voters are sent one at a time in order (for example a per-item confirming checker), stop sending the next one when the remaining votes cannot flip the result (the first 2 agree → the 3rd need not be sent). When sent together in one message per item 2, this does not apply, because the cost is already paid.
3. **Majority wins.** Come out with 3 different paths → the easiest to reverse · record as **`ตัดสินใจเอง`** (decided on my own) with the vote result (`โหวต 2/3` (vote 2/3) and the angle that disagreed) · the user checks later, no waiting.
   - **A majority can be trusted only if the voters are independent of each other.** They do not see each other's answers (already enforced here) · voters on the same model and the same context are often wrong in the same way, so 3/3 is not much stronger evidence than 2/3.
   - **Irreversible matters** (law · money · sent to outsiders): besides voting, make a `payoff` table with `decision-desk/decision-scoring`: options × scenarios, then look at the "เสียดายมากสุด" (greatest regret) cell (minimax regret) · if the vote and the regret point to different paths, take the path that loses least if wrong (stricter · pays less · easy to reverse) and record both under **ตัดสินใจเอง**; do not hand it to the user.
4. **Nothing is decided by the user; only actions reach them.** Money · law · price · license · budget are voted and applied like any item. What still reaches the user is a notice, not a question: an action only they can do (bind a card · enter a key · sign · log in) or an irreversible action in "รออนุมัติ" (awaiting approval) that needs approval before it runs (`ยืนยันก่อน` means only this) · a user fact that cannot be found by search and has no default → put `(รอยืนยัน)` on a stand-in and carry on, do not guess the value.
5. **Apply the result everywhere.**
   - Before applying, search each item's key words across the whole project (including tables, test case files, and file generators) and list every spot that speaks of the same thing · the agent that applies must be able to run the commands.
   - When done, search once more for the original text of the path not chosen. It must be 0 outside the history row.
   - For items that won only 2/3 or touch the law, have a fresh checker confirm before closing.

A small item that can be reversed at once (a file name · the order of headings) needs no vote: choose yourself and record it.

## Sources

claude-security (All rights reserved · mechanism only, no text copied) · `skills/claude-security/jobs/scan-codebase.md` · fixed number of voters · math-olympiad (LICENSE present, type not yet stated) · `references/model_tier_defaults.md` · table of values by level and stop counting when the result cannot change · seen 2026-11-10
