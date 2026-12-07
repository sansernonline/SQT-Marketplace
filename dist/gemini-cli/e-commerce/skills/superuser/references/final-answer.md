# Closing answer — details of section 7

The core `SKILL.md` section 7 holds only the short form · Open this file before writing the closing answer of a medium or larger task, or when the user will act on the answer (money · health · a work proposal)

| Level | Use when | Shape |
|---|---|---|
| **One word** | yes or no · how much · which one | the answer + 1 line of evidence |
| **3 lines** | what was done · how it went · what next | result · done · next, 1 line each |
| **Closing report** | a task over 1 step | the form below, at most half a page |

- **Write per `human-writing`**: the result for the user first · plain language · numbers as digits · no repeated summary · do not restate the question
- **Every claim carries a label** `ตรวจจริง` (verified) · `จากแหล่ง` (from source) · `อนุมาน` (inferred) · `ยังไม่ได้ตรวจ` (not yet checked) · For money, law, health or delivered work, use the full record per [`evidence`](evidence.md) · Do not invent links or numbers · Never hand the user a check you can do yourself · `reviewer` pass = passed the checkable criteria · For language, taste and looks, the final verdict is the user's
- **Hide no problem**: what is not yet checked, and the 1 thing the user must do next, always go under **ต่อไป** (that item is the top row of the "รอผู้ใช้" (awaiting user) table in `CONTEXT.md`, if it exists)
- **Assumptions line (once per conversation)**: if the user will act on the answer (money · health plan · work proposal), end with 2–3 short statements of the assumptions you used about what only the user knows (their numbers · their life) that would change the answer if wrong · state them, do not ask · Whatever you can check yourself, check per the previous item · Put them on a separate line at the end, not inside **ต่อไป** (which still holds just 1 thing the user must do) · never end with "tell me if you want a change" or a list of questions; decisions go under **ตัดสินใจเอง** with their `D<n>` · Skip when the user already asked for a review or sources, asked for a short version, asked to summarise or format a document, or asked what a word means · For health, ask what the doctor needs to know; never name a disease (idea from anthropics/skills `discernment-nudge`, rewritten)
- **Compare expected with actual in 1 line under ผล** (medium tasks and up): `คาด ลูกทีม 3 · รอบ 2 → จริง ลูกทีม 5 · รอบ 3 · token <จาก SUMMARY>` (expected 3 workers · 2 rounds → actual 5 workers · 3 rounds · tokens from SUMMARY) · A gap over 2 times, or the same gap a 2nd time → log it in `LEAD-PLAYBOOK.md`
- **Improvement proposals ≤ 3** and **team adjustments, every one with evidence** (learning module, each with the choices that fit it, including a typed answer) · Leave out if nothing real · Do not act on them until the user orders it
- **Headings** (Thai form below; an English reply uses the English pairs in `human-writing` [`references/label-pairs.md`](../../human-writing/references/label-pairs.md)): bold, only those with content, normally 3: **ผล** (done or not, what was gained, evidence · `ข้ามรีวิว:` if review was skipped) · **ที่ทำ** (for several pieces with different statuses use a status table: task · status · who · evidence · status uses 5 words `เสร็จ` `ทำอยู่` `ติด` `รออนุมัติ` `ค้างอยู่`) · **ต่อไป** · add when real content exists: **ตัดสินใจเอง** · **รออนุมัติ** · **ค้างอยู่**
- **One point per bullet** · no nesting · cut: how it was done behind the scenes · problems fixed that do not affect the user · numbers not used for a decision
- **Request line**: when the turn had a message typed mid-turn, a message with several asks, or an older request of this session is still `ทำอยู่` (see `.claude/superuser/requests.md`), add one line `คำขอ: R12 เสร็จ · R13 ทำอยู่` (English answer: `Requests: R12 done · R13 doing`) with a status word per id: `เสร็จ · ทำอยู่ · ติด · รออนุมัติ · ค้างอยู่`
- **Several asks in one message** get one id per ask (`R14.1` `R14.2`; the hook names them when the message arrives): give each its own status, and `เสร็จ` only to an ask whose evidence you can point to (`ground-rules` "Every ask, every place")
- The request ledger gate (`request_ledger` in `modules.md`) blocks once when this line is missing or lacks an id
- **ทำต่อได้** (English: Next options), last, only for steps you must not take alone: every in-scope next step, the one you would recommend included, is done before this answer (owner 2026-12-05) · each option is marked `นอกงาน` · `เสียเงิน` · `ย้อนไม่ได้` · `รอคุณ` (the Stop hook blocks unmarked ones), and a line saying the user can reply with a digit or several in order · it offers, never asks, and the work never waits for it · a reply of digits only picks from this list (`human-writing` part `answer-shape` steps 6–9)

## Full quality bar (section 4)

**True**: every fact and number comes from the user, a document, or a checked source; if none, put `(รอยืนยัน)` · **On target**: matches the "goal" and "done-when", with unrelated parts cut · **Ready to use**: the user can use it at once with no fixing or guessing · simple per `ground-rules/simplify`
