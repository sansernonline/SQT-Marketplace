# Detail of steps 1, 2, 4 and 6

Moved from the step table in section 2 of SKILL.md: the full wording of the recon, coverage list, gap check and record check rows. SKILL.md keeps a short row for each.

| Step | What to do | Who | Output | Read |
|---|---|---|---|---|
| 1 Recon | Send 4 agents at once, read-only: the system and how it runs · users, rights and controls · where data enters and the dangerous points · what can run in the lab and what must be checked at deployment · then the lead writes `architecture.md` of about 1,000 words at most | `Explore` or `security-engineer`, 4 agents | `architecture.md` | [`recon`](recon.md) |
| 2 Coverage list | Split entry points × boundaries × attack classes into work units, 1 row per unit, status `pending` · pull in the latest `security-gate` result (or run it again) as starting candidates | Team lead | `ledger.json` | [`ledger`](ledger.md) |
| 4 Gap check | 1 fresh agent reads the ledger + architecture and looks for entry points with no row, parallel paths not checked, and rows closed with no evidence. If there are gaps, return to step 3 with the new units. | A fresh `security-engineer` | The missing work units | [`hunting`](hunting.md) gap-check section |

| Step | What to do | Who | Output | Read |
|---|---|---|---|---|
| 6 Record check + report | The lead writes `findings.json` and runs the validators · sends the confirmed and needs_validation records to another fresh set to compare against the code one last time · a correction that changes substance (severity, root cause, impact, verdict) needs a third agent to confirm before use · then builds the report from records only · `quick` may merge this with step 5 (open `references/setup-questions.md`, section 1) | A fresh `reviewer` · team lead | `REPORT.md` · `NEEDS-VALIDATION.md` | [`verify`](verify.md) final-record section · [`report-th`](../assets/report-th.md) |
