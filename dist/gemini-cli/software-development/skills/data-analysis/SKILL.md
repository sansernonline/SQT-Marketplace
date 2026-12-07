---
name: data-analysis
description: Use when a CSV, Excel or SQL export must answer a question
---

# data-analysis · answer business questions from data with numbers you can trace back

> **The one rule:** every number in a finding must point back to one line in the script's output.
> A number worked out in your head or typed by hand cannot be re-checked, and cannot be repeated when next month's data arrives.

## When to use this skill

- The owner sends a CSV or Excel file and asks "how are sales?" or "which customer group went missing?"
- You must make a monthly or quarterly numbers report that repeats every round.
- Nobody knows where the numbers in the old report came from.
- You must draw Thai-language charts for a report or slides.

## When to use another skill instead, or together

| Job | Use | |
|---|---|---|
| An Excel import or export screen inside a system | `data-import-export` | instead |
| Automated data pipeline · warehouse | agent `data-engineer` | instead |
| Domain-specific numbers (health · finance · insurance · Software as a Service: SaaS revenue) | agent `clinical-data-analyst` · `quant-analyst` · `insurance-analyst` · `revops-analyst` | instead |
| Business metrics watched live on the system's dashboard | `incidents-and-monitoring` → `references/observability-basics.md` section 6 | instead |
| Write pandas correctly (Copy-on-Write · money in satang) | `stack-python` section 4 | together |
| Query from a database | `stack-sql` | together |
| Buddhist Era (B.E.) years · Thai sorting · number formats | `i18n-and-locale` | together |
| Personal data | `pdpa-compliance` section 5 | together |
| Deliver as .docx | `document-design` | together |

---

## 1 · Start from the question: what decision will this number change?

Write 4 lines at the top of the report before opening the data file: question · decision that will change · what we need to know · we will change our mind when (sample: `references/question-example.md`).

- If you cannot say what decision the number will change, pick the most likely decision from the request and the data, write it in the 4 lines, and show it under **ตัดสินใจเอง** so the owner can change it; asking first only stalls the work.
- For a broad request like "please analyse this", list 2–3 questions this data can really answer, answer the most useful one, and show the others under **ตัดสินใจเอง** so the owner can switch.
- Numbers that do not help answer the question stay out of the report, even if you already calculated them.

## 2–3 · Get and clean the data

Open `references/data-cleaning.md` (sections 2 and 3). Keep the original in `data/raw/`, never edit it by hand: every fix lives in the script. Every step that changes the data prints how many rows it changed.

## 4 · Analyse with a script that re-runs

- One `.py` script sits beside the report. One command runs it and gives the same result every time. No notebook server is needed.
- Every result line starts with a code `[F1]` `[F2]` … and you save the output with `python analyse.py data.csv > output.txt`.
- Tools, pinning, seeds: `references/script-tools.md`.
- If you cannot run a script (a chat-only answer, no files), still give every calculated number a code `[F1]` `[F2]` … in a short table of working lines (formula and result), and say the numbers were worked out by hand and checked a second way. Every number in a finding then points to one of those lines, and the header still starts with the question and the decision.
- Compare fairly: the same month of the previous year · drop months when the shop was closed on both sides · the same denominator across the table.
- Recompute the 2–3 main numbers a second way (plain `csv`, or totals in Excel). They must match before you write the report.

## 5–7 · Charts, findings and delivery

Charts: `references/charts.md` (section 5), matplotlib 3.11 or later. Delivery: `references/findings-and-delivery.md` (section 7). Attach `analyse.py` and `output.txt` to the report every time.

1 finding = 1 sentence of conclusion + the number + the line code + the limits of that finding. An interpretation that does not come straight from the numbers gets the label `อนุมาน` (inferred). Limits to state: `references/findings-and-delivery.md` (section 6).

## 8 · Personal Data Protection Act (PDPA): analyse from aggregated or pseudonymised data

- Drop the columns you do not use (name · phone · email · ID card number) as you read the file.
- If you must count per person, replace the ID with a salted hash and keep the salt apart from the data. Pseudonymised data can still identify a person if someone holds the key, so control it like personal data.
- **Never paste personal data into an AI prompt or chat.** Give the agent only column names, sample rows that are already faked, or totals. Let a local script read the real file, and the agent does not `cat` or `head` a file that has people's names.
- In exported results, merge any group of fewer than 5 people into another group or hide it, so nobody can guess a person from a total (our own threshold).
- The report has no names · raw data files stay out of git · for the principle of keeping only what is needed see `pdpa-compliance` section 5.

## 10 · Check before sending

Open `references/number-traps.md` (section 10) for the 8 traps and the sanity-check box.

- [ ] The report header has the question, the decision the numbers will change, and the file's origin
- [ ] Every number in a finding has a line code you can find in the latest `output.txt`
- [ ] Re-running the script from the original file gives the same `output.txt`
- [ ] The report says which encoding was used, and how many blank rows, zero rows and dropped rows there were
- [ ] Every chart has a finding as its title, a unit on the axis, and was opened to confirm the Thai text is not boxes and the tone marks are not lost
- [ ] The limits are complete: sample size, missing data, and correlation that is not cause
- [ ] No personal data in the report, in the prompt, or in git

## References

| When | Open |
|---|---|
| Reading a data file (2–3) | [`references/data-cleaning.md`](references/data-cleaning.md) |
| A chart (5) | [`references/charts.md`](references/charts.md) |
| Findings or output format (6–7) | [`references/findings-and-delivery.md`](references/findings-and-delivery.md) |
| Before a number goes into a finding (10) | [`references/number-traps.md`](references/number-traps.md) |
| A model of output lines (9) | [`references/worked-example.md`](references/worked-example.md) |
| Script tools, pinning (4) | [`references/script-tools.md`](references/script-tools.md) |
| Sources and check dates | [`references/sources.md`](references/sources.md) |
