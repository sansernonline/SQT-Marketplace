# Setup questions and profiles

Moved from section 1 of SKILL.md: the setup choices to settle at the start, the three profiles, and the small-project shortcut.

## 1 · Ask everything once at the start

Search before asking: count lines of code (`git ls-files | xargs wc -l` or `cloc`) · check whether `.sandbox/`, an earlier `qa/security/audit-*`, or `docs/security/threat-model*.md` exists · then ask every question in one go.

| Question | Options (the first is the recommended default, adjust to what you found) |
|---|---|
| Profile | `quick` (recommended when the code is under about 20,000 lines, or for a repeat round) about 8–15 agents · `standard` about 15–40 agents · `deep` about 40–100 agents for money, health, or several customers in one database |
| Scope | The whole repo · only a named path or subsystem · only what changed since a named commit or tag (a partial scope must be stated in the report as a partial review) |
| May we run code to prove things | Yes, in `docker-sandbox -Isolated -Locked` (recommended if a lab already exists) · read code only, and anything that needs a run becomes `needs_validation` |
| Maximum budget (open field) | The maximum number of agents · if unanswered, use the upper range of the chosen profile |

The agent counts are estimates from the job structure in section 2 (recon 4 · 1 hunter per work unit · gap check 1–3 · 1–2 verifiers per candidate). They have not been measured on real jobs. Cost in money per round `(ยังไม่ได้ตรวจ)`. If you get no answer or the user says not to ask, use the recommended defaults and write them into the `decision-desk/decision-log` (a project with no `docs/BUILD-PLAN.md` records them under the "ตัดสินใจเอง" heading at the end of `REPORT.md`).

A profile changes only the breadth and the number of rounds, never the evidence standard. `quick` hunts one round, and lets the step 5 verifier do steps 5 and 6 together. `standard` hunts and gap-checks until at most 1 round of gaps remains. `deep` splits work units by subsystem and by data life cycle (create, edit, delete, restore) and loops the gap check until clean. In every profile, a confirmed item must pass a verifier that is not the hunter.

**Small project** (code under about 2,000 lines, entry points under about 10): the team lead may do steps 1–4 itself, because sending 4 agents to survey a few files costs more than reading them. Step 5 must still be a fresh agent, and you record the merged steps under "ตัดสินใจเอง". In `quick`, where the verifier does steps 5 and 6 together, that agent's corrections are its own verdict and need no third agent. Use the third agent when the final record checker disputes the verdict of a step 5 verifier that is a different agent.

