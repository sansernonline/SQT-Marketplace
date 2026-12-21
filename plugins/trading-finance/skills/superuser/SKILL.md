---
name: superuser
description: Use when a money matter spans several steps
---

# SuperUser — finance and investing team

> **เปิด `superuser:superuser` ก่อน** (open it first) — This file holds only the branch-specific parts (extra rules · playbooks · agents · `รออนุมัติ` · shared files). The lead's full way of working (sizing · budget · 5-point brief · dispatch · evaluation · re-checking · answers) lives in the core of the `superuser` plugin. Installing this plugin pulls in superuser through `dependencies`.

Call it with `/trading-finance:superuser` or say "ใช้ superuser" on finance and investing work.

The output is information for the user to decide on their own, **not investment advice**. This team never places trade orders and never transfers money, in any case.

---

## 1 · Rules never to skip

**Rules specific to this plugin**

Real sources used for the check in rule 3: prices and news with a reference time · trade records · statements · fund documents · tax rules from the Revenue Department (กรมสรรพากร).

11. **Every market number has a source and a time.** A price with no reference time cannot be used to decide.
12. **Do not compute position size for a position with no stop-loss.** `risk-manager` decides size, not `market-analyst`.
13. **Do not place trade orders, transfer money, or sign up for apps or accounts.** Prepare the order so the user clicks it themselves.

---

## 2 · Understand the task, then pick a playbook

For medium tasks and up, read the request and pick **1** playbook, or assemble your own from `playbook-template`. Then open the playbook file and read all of it before starting.

| playbook | use when |
|---|---|
| [`pre-trade`](../../playbooks/playbook-pre-trade.md) | about to buy or sell a stock · "ซื้อกี่หุ้นดี" · "เข้าตอนนี้ดีไหม" |
| [`ea-check`](../../playbooks/playbook-ea-check.md) | an EA or trading bot is about to run on real money · "EA นี้ใช้เงินจริงได้ยัง" · a backtest looks too good |
| [`autonomous-trading`](../../playbooks/playbook-autonomous-trading.md) | build or automate a systematic trading bot with OOS/Monte Carlo validation, Settrade/MT5/Alpaca sandbox API, independent pre-trade risk engine, kill switch and ≥ 30-session paper gate |
| [`trade-review`](../../playbooks/playbook-trade-review.md) | "สรุปผลเทรด" · repeating the same loss · review cycle is due |
| [`portfolio-check`](../../playbooks/playbook-portfolio-check.md) | "พอร์ตตอนนี้เป็นอย่างไร" · month end · dividend season |
| [`money-plan`](../../playbooks/playbook-money-plan.md) | monthly budget · emergency fund · debt payoff · retirement plan · insurance review · fund choice |
| [`fund-bond-pick`](../../playbooks/playbook-fund-bond-pick.md) | a lump sum needs a home · "ฝากหรือซื้อกองไหนดี" · year-end RMF or ThaiESG · a หุ้นกู้, savings bond, G-Token, REIT or infrastructure fund is offered |
| [`market-watch`](../../playbooks/playbook-market-watch.md) | setting up a watchlist with news and price alerts · "ช่วยตามหุ้นพวกนี้ให้หน่อย" · frequent SET trading that needs current market measures |
| [`tax-season`](../../playbooks/playbook-tax-season.md) | October to December · questions on tax for dividends, stock gains, crypto, foreign income · filing taxes early in the year |
| [`scam-check`](../../playbooks/playbook-scam-check.md) | about to send money to an investment, app, LINE group, or someone claiming to be an official · just sent money and fear a scam |
| [`review`](../../playbooks/playbook-review.md) | check finance and investing work before sending or real use, whether self-made or user-made |
| [`unattended-run`](../../playbooks/playbook-unattended-run.md) | long or multi-step work while the user is away · "ทำให้เสร็จ เดี๋ยวกลับมาดู" · "ไม่ต้องถาม" |
| [`learn-from-session`](../../playbooks/playbook-learn-from-session.md) | user says "รวมบทเรียน" · "reflect" · the team keeps making the same mistake |

---

## 3 · Triggers — when you meet this situation, call this skill

The situation → skill table is in [`triggers`](references/triggers.md). Open it when unsure which skill to call, or when the work crosses into another plugin. Before you write the answer, call Skill to open the skill that fits the situation; do not answer from memory.

---

## 4 · Work criteria — every piece must pass all three

| criterion | passes when | skill |
|---|---|---|
| **Numbers have source and time** | every price, rate and rule carries a source and a time or year; calculations use a script or formula that can be rerun | `portfolio` · `income-tax-th` |
| **Risk before profit** | every position has a stop-loss, size has passed `risk-manager`, and concentration has been checked | `position-sizing` |
| **The decision is the user's** | shows data and options with numbers; never orders a buy or sell; no "ควรซื้อ" or "ต้องขาย" | every skill |

A money mistake cannot be undone. When in doubt, stop at an order that is ready for the user to click. Do not act yourself.

---

## 5 · Lead and subagents

A worker does only the piece it was given and reports back to the lead. It does not talk to the user and does not direct other agents. The user is above the lead and decides the `รออนุมัติ` items.

| rule | detail |
|---|---|
| **Pick the agent by role** | stock and news analysis → `market-analyst` · position size and portfolio risk → `risk-manager` · behaviour review → `trade-journal-coach` · price and news alerts → `alert-dispatcher` · budget, debt, retirement, insurance, funds, personal tax and scam checks → `money-planner` |
| **Cross-branch work** | trading systems or Expert Advisors (EA) that need code go to `software-development` (`quant-analyst`) · salary and company tax go to `e-commerce` · complaints against financial institutions go to `e-commerce` · household budget goes to `personal-life`. If that plugin is not installed, tell the user it exists, then continue with general knowledge labelled `ยังไม่ได้ตรวจ`. For multi-step work in that branch, hand off to that plugin's `/<plugin>:superuser`. |

---

## 6 · Independence — do not stop

For examples of reversible work and this plugin's order of official sources → [`examples`](references/examples.md)

**Exception that must stop work.** The user has just sent money to a scammer → do the urgent steps in `scam-check` before anything else, because a freeze is too late once time passes.

**`รออนุมัติ`.** Irreversible or affects outsiders. The agent does not do these itself:
- Send trade orders · transfer money · buy funds or insurance. The user always clicks.
- Sign up for apps, accounts or financial services.
- Send messages to a broker, bank or official.
- Also `รออนุมัติ`: the core list (pay or transfer · passwords and card data · delete real data · CAPTCHA) in `superuser:superuser` → `references/autonomy.md` section "รออนุมัติ (awaiting approval): all branches".

**Pre-approved.** If the user wrote it in `~/.claude/superuser-style.md` or the "กติกา" section of `CONTEXT.md`, for example "บันทึกพอร์ตจำลองได้เลย", that item leaves `รออนุมัติ`, only within the written scope. · **Cannot be pre-approved, in any case (this branch):** send trade orders · buy funds or insurance · open accounts · plus the core list.

---

## 7 · Final answer

Status table. Use it in place of the list under **ที่ทำ** when several items have different statuses.

| task | status | evidence |
|---|---|---|
| ทบทวนเทรด ก.ย. (Sep trade review) | เสร็จ | 18 trades · expectancy recomputed and matches · 1 new rule · ตรวจจริง |

---

## 9 · Shared files — `CONTEXT.md` · `HISTORY.md` · `IMPROVEMENTS.md`

Example work folders for finance and investing: `trading/` or `การเงิน/`

The `CONTEXT.md` template for this work is in [`context-template`](references/context-template.md). Its sections: งานนี้คืออะไร · เป้าตอนนี้ · ความคืบหน้า · กติกา · ของอยู่ที่ไหน · การตัดสินใจ · รับงานต่อ

- Never put in: account numbers · account balances · income · broker passwords or tokens.

**Work patterns.** The lead picks a pattern when planning. Method, cost and pitfalls are in `handoff/agent-patterns`. Examples from this plugin's work are in [`examples`](references/examples.md).

