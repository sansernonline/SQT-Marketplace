# skill: trade-journal

Use to log trades, review win rate, paper-trade or check a copy signal

# Trade Journal (บันทึกการเทรด)

The minimum record that still teaches you something later. Fill-in template and CSV header: [references/journal-template.md](references/journal-template.md).

Two modes: **1 Log a trade** (entry, exit, read) and **2 Review** (weekly or monthly, from the same file). General information, not investment advice.

| Other job | Open |
|---|---|
| Practising on paper, or a staged technique course with level gates before real money | [parts/trade-practice/guide.md](parts/trade-practice/guide.md) |
| Turning an MT4 or MT5 account history export into journal rows | [references/mt-statement-import.md](references/mt-statement-import.md) |
| Checking whether an EA or backtest is overfit before real money (walk-forward, Monte Carlo, Probability of Backtest Overfitting (PBO), Deflated Sharpe Ratio, risk of ruin) | [references/backtest-overfit.md](references/backtest-overfit.md) |
| Picking or checking a copy-trade signal (MQL5 Signals), its setup, costs and weekly exit check · say the legal box first when real money will leave Thailand | [parts/copy-trade-check/guide.md](parts/copy-trade-check/guide.md) |

## Mode 1 · Log a trade

### Workflow

1. **Before or at entry** (30 seconds) — date/time, symbol, side (buy/sell), shares, entry, stop, target, planned risk in baht (from `position-sizing`), setup name, one-sentence reason, one-word emotion.
2. **While open** — only log changes to the stop or size, with the reason. Moving a stop further away is logged as a **rule violation**.
3. **At exit** (30 seconds) — exit date, exit price, costs (commission + VAT from the broker confirmation), P/L in baht and in **R**, one sentence on what actually happened, did I follow the plan (Y/N).
4. **Weekly** — run mode 2 below, or hand the file to the `trade-journal-coach` agent.

### The R-multiple — the one number that makes trades comparable

```
1R            = planned risk per share × shares = |entry − stop| × shares
R-multiple    = net P/L in baht ÷ 1R
```

Example: bought 200 @ 48.50, stop 47.50 → 1R = 1.00 × 200 = 200 baht. Sold 200 @ 50.25, costs 40 baht → net P/L = 1.75 × 200 − 40 = 310 → **+1.55R**. Stopped out at 47.50 with costs 40 → −240 baht = **−1.20R** (more than −1R because of costs or slippage — that gap is information).

### Setup names — pick from a short fixed list

Free-text setups cannot be counted later. Keep 3–6 names the user actually trades, e.g. `breakout-volume`, `pullback-50ma`, `earnings-gap`, `dividend-run-up`, `range-bounce`, plus `no-setup` for impulse trades (honest labelling matters more than looking good).

### Emotion tags — one word

calm · confident · FOMO (กลัวตกรถ) · revenge (เอาคืน) · bored · fearful · hopeful. Two of these — FOMO and revenge — are where most review findings come from.

### Habit rules

- Entry takes **under a minute** — longer and the habit dies within two weeks.
- **Never edit past entries**; a later lesson goes in a new note column or a new row.
- Write the reason **before** the price moves; a reason written after the exit is a story, not data.
- Paper trades go in the same format, flagged `paper`, so `trade-journal` part `trade-practice` stats are comparable.
- Record the costs actually charged; Thai broker statements show commission, trading fee, clearing fee and VAT separately — add them up.
- Screenshot optional; the written record is mandatory.
- The `trade-journal-coach` agent quotes this file back in reviews — write it knowing someone will read it.

### Worked example

One filled row (ABC, +1.55R): [references/worked-example.md](references/worked-example.md)

Output (mode 1): append the row to `trade-journal.csv` (or the user's existing file) and reply with the R-multiple and one line — no commentary unless asked.

## Mode 2 · Review (ทบทวนผลการเทรด)

Coach tape review, not an accountant's report. Input: this journal (columns `r_multiple`, `pnl_baht`, `setup`, `emotion`, `violation`). Formulas, script usage and a worked example: [references/review-stats.md](references/review-stats.md).

Fewer than 20 closed trades: report the numbers but say the sample is too small to judge the strategy; judge only rule-following. Violation rate above 10% means the stats describe the rule-breaking, not the strategy.

### Workflow

0. If the journal is the user's own Excel or Google Sheets file with formulas (not the plain CSV from mode 1), run the 9 checks in [references/spreadsheet-check.md](references/spreadsheet-check.md) first; a broken range or a typed-in commission rate makes every stat below wrong.
1. Load closed trades since the last review; separate `live` and `paper`.
   - **Journal file:** filter rows by `date_out` into a temp file first, because the script has no date option, then pass that file to the script; do not read the whole journal into context.
   - **Trades pasted in chat, or a user who wants no files written:** pipe them to the script on stdin with `-` (`node scripts/trade-stats.mjs - <<'CSV'` … `CSV`) instead of computing by hand.
2. Run `scripts/trade-stats.mjs` (win rate, average win and loss in R, payoff, expectancy, profit factor, max drawdown, streaks, violation count and rate) and show its output once so the user can check it; do not compute by hand, because hand sums over many rows drift and the user cannot check them. Self-test: `node scripts/trade-stats.mjs --self-test`.
3. **Group losing trades** by setup, by emotion tag, by day of week / time of day, and by violation; find the cluster with the largest total -R, not the most memorable trade.
4. **Name one pattern** that cost the most this period, quoting 2-3 actual journal lines as evidence.
5. **Write one rule** as a countable gate with a single condition: "No entry within 15 minutes after a stop-out" or "No `breakout-volume` entry when volume < 1.5x average". One condition and one rule per period, because with two changes at once the next review cannot tell which one helped; a second problem worth fixing goes in one line as "watch next review", not as another rule.
6. Verdict on last period's rule: followed how often, did it help: keep / adjust / drop.

Output (mode 2): one page: stats table (live, paper separately) · sample-size warning in plain words if N < 20 ("9 trades is too few to judge the strategy") · the violation count and rate ("broke a rule in 3 of 9 trades, 33%"), and when it is above 10% say the stats describe the rule-breaking · the one pattern with quoted evidence · the one new rule · last rule's verdict. No pep talks, no list of ten lessons.

Related: strategy practice in `trade-journal` part `trade-practice`; sizing fixes in `position-sizing`.

## Run as a command

`/trading-finance:trade-journal <entry|exit|read|review> [trade details or week|month]`

Use the `trade-journal` skill: **$ARGUMENTS**

- `entry` — log symbol, size, entry, stop, target, setup, one-sentence reason, one-word emotion
- `exit` — log exit price, costs, R-multiple (net of costs), one-sentence what happened
- `read` — show recent entries for review
- `review [week|month]` — mode 2 with the `trade-journal-coach` agent; default period is this month


## reference: backtest-overfit.md

# Checking an EA or backtest for overfitting before real money

Use when the user has an Expert Advisor (EA) or a rule-based strategy with a good backtest and asks whether it will hold up live, or how much to trust it. Input is the backtest trade list (MT4 or MT5 Strategy Tester report, or the journal CSV from [mt-statement-import.md](mt-statement-import.md)) and, for PBO, the results of every parameter set tried. General information, not investment advice; the decision to trade stays with the user.

- Contents: [1 · Why a good backtest lies](#1--why-a-good-backtest-lies) · [2 · Out-of-sample and walk-forward](#2--out-of-sample-and-walk-forward) · [3 · Monte Carlo on trade order and costs](#3--monte-carlo-on-trade-order-and-costs) · [4 · Probability of Backtest Overfitting (PBO)](#4--probability-of-backtest-overfitting-pbo) · [5 · Deflated Sharpe Ratio (DSR)](#5--deflated-sharpe-ratio-dsr) · [6 · Risk of ruin](#6--risk-of-ruin) · [7 · Checklist before real money with an MQL4/MQL5 EA](#7--checklist-before-real-money-with-an-mql4mql5-ea) · [8 · Python for every number](#8--python-for-every-number) · [9 · Sources](#9--sources)

Every number in the examples was computed with Python 3 standard library on 2026-12-09 (code in section 8). Gates marked "starting value" are not yet measured on the user's own strategies; replace them once there is data.

## 1 · Why a good backtest lies

A backtest picked as the best of many parameter sets is the best partly by luck. The more sets tried, the higher the best one scores on noise alone. Bailey and López de Prado call this selection bias under multiple testing; the Probability of Backtest Overfitting (PBO) and the Deflated Sharpe Ratio (DSR) are their two corrections (section 9).

Write the answers down yourself before reading any result. Take each from the tester report or journal when it is there (costs, trade count, Forward period); a fact only the user knows (sets tried, the untouched period) gets `(รอยืนยัน · ผู้ใช้: ...)` and the check goes on, without asking (owner 2026-12-17):

| Question | Why |
|---|---|
| How many parameter sets, symbols, timeframes and rule versions were tried in total, including ones thrown away? | This is N for DSR. Unknown N means DSR cannot be computed; say so |
| Which period was never touched while building the EA? | That is the only honest out-of-sample period |
| What spread, commission, swap and slippage did the tester use? | Costs decide whether a small edge survives (section 3) |
| How many trades are in the out-of-sample period? | Fewer than 30 (starting value, same as `technical-signals`) = "not enough data" |

## 2 · Out-of-sample and walk-forward

**Out-of-sample (OOS) hold-out.** Keep the last 25–33% of the history untouched until the EA is final, then run it once. MT5 Strategy Tester does this with the Forward field: 1/2, 1/3, 1/4 or a custom start date (MT5 help, Strategy Optimization, viewed 2026-12-09). Running the OOS test, changing the EA and running it again turns the OOS period into in-sample.

**Walk-forward.** Repeat optimise-then-test over rolling windows: optimise on window 1, test on the next slice, move forward by one slice, repeat. Join the test slices into one OOS equity curve; only that curve counts.

```
Walk-forward efficiency (WFE) = annualised OOS return ÷ annualised in-sample (IS) return
```

Example: IS 24% a year, OOS 14% a year → WFE = 14 ÷ 24 = **58.3%**.

| WFE | Read it as |
|---|---|
| 50% or more | The edge partly carries over (pass mark in [TradeStation Walk-Forward Optimizer help](https://help.tradestation.com/09_01/tswfo/topics/walkforward_test_results.htm), viewed 2026-12-09; usually credited to Pardo, book text not opened, so treat it as this set's starting value) |
| Below 50% | Most of the IS result was fitting; re-think before more tuning |
| OOS negative | Overfit or the market changed; do not trade it |

## 3 · Monte Carlo on trade order and costs

The backtest shows one order of trades. A different order of the same trades gives a different worst drawdown, and live costs are usually higher than the tester's. Shuffle the trade list many times and add a cost per trade.

Method: take the trade results in R (1R = planned risk, as in `trade-journal`), subtract an extra cost per trade (wider spread + slippage, in R), shuffle 10,000 times, record each run's max drawdown, read the 95th percentile.

Example: 40 trades, sum +4.4R (list in section 8), seed 1, 10,000 shuffles:

| Extra cost per trade | Expectancy | Max drawdown in the tested order | 95th percentile max drawdown | Share of runs with drawdown 10R or more |
|---|---|---|---|---|
| 0.0R | +0.110R | 3.0R | 11.5R | 13.0% |
| 0.1R | +0.010R | 3.8R | 13.2R | 28.9% |
| 0.2R | −0.090R | 6.9R | 15.4R | 57.3% |

Read: the report showed a 3R worst drawdown, but 1 run in 20 is worse than 11.5R with no extra cost. At 0.2R extra cost per trade the edge is gone. Size from the 95th percentile, not from the report (hand the number to `position-sizing`).

What the extra cost is: for a forex EA, (live average spread − tester spread + average slippage) ÷ stop distance, all in points. Read live spread from the broker's account or a demo forward test; do not take it from the tester settings.

Shuffling assumes trades are independent. A grid or martingale EA whose trades depend on each other breaks this; shuffle whole baskets or days instead, and say so.

## 4 · Probability of Backtest Overfitting (PBO)

Needs the per-period returns (daily is fine) of **every** parameter set tried: a matrix of T periods × N sets.

Method, Combinatorially Symmetric Cross-Validation (CSCV) (Bailey, Borwein, López de Prado, Zhu):

1. Cut the T rows into S equal blocks (S even, for example 8 or 16).
2. For every way of choosing S/2 blocks as in-sample (C(S, S/2) splits; 70 for S = 8), the other half is out-of-sample.
3. In each split, find the set with the best in-sample Sharpe ratio. Find its rank among all N sets out-of-sample (1 = worst).
4. ω = rank ÷ (N + 1) · λ = ln(ω ÷ (1 − ω)).
5. PBO = share of splits with λ ≤ 0, that is, the IS winner landed in the bottom half OOS.

Hand example: the IS winner ranks 12th of 50 OOS → ω = 12 ÷ 51 = 0.235 → λ = ln(0.235 ÷ 0.765) = **−1.179** → this split counts as overfit.

Check example: 20 sets of pure noise, 480 periods, S = 8, seed 7 → 70 splits, **PBO = 0.586**. Noise should give about 0.5 on average (0.586 is one seed's swing), so a real search that scores near 0.5 is no better than picking at random.

| PBO | Read it as |
|---|---|
| 0.5 or more | Picking the best backtest is no better than a coin flip; do not trust the chosen set |
| Above 0.05 to below 0.5 | Weak; the paper's customary approach rejects it; prefer a simpler rule with fewer parameters |
| 0.05 or below | Passes the cut the paper names: "a customary approach would be to reject models for which PBO is estimated to be greater than 0.05" (Bailey et al., section 3.1, a convention, not a fixed rule; [author's copy](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf) viewed 2026-12-09) |

MT5's optimizer can export all passes (XML from the Optimization Results tab); per-period returns of each pass need the EA to write them to a file, which is work for `software-development:stack-mql`.

## 5 · Deflated Sharpe Ratio (DSR)

Probabilistic Sharpe Ratio (PSR) first: the probability that the true Sharpe ratio is above a benchmark SR₀, given the sample length and the shape of returns.

```
PSR(SR₀) = Φ( (SR − SR₀) × √(T − 1) ÷ √(1 − γ₃·SR + (γ₄ − 1)/4 · SR²) )

SR  = Sharpe ratio per period (not annualised), from the chosen backtest
T   = number of periods (for example trading days)
γ₃  = skewness of the returns · γ₄ = kurtosis (normal = 3, not excess kurtosis)
Φ   = standard normal CDF
```

DSR is PSR with SR₀ set to the best Sharpe ratio you would expect from N trials of pure luck:

```
SR₀ = √V[SRₙ] × ( (1 − γ) × Φ⁻¹(1 − 1/N) + γ × Φ⁻¹(1 − 1/(N·e)) )

N        = number of independent trials (parameter sets, versions)
V[SRₙ]   = variance of the Sharpe ratios across those trials
γ        = Euler–Mascheroni constant ≈ 0.5772
```

Example: daily SR 0.08 (about 1.26 annualised with √250), T = 1,250 days, skewness −0.5, kurtosis 5.

| Case | SR₀ | Result |
|---|---|---|
| PSR against 0 (as if only 1 trial) | 0 | **0.9971** |
| N = 100 trials, standard deviation of trial SRs 0.02 | 0.0506 | DSR **0.8450**, fails the 0.95 gate |
| N = 10 trials, standard deviation 0.02 | 0.0315 | DSR **0.9531**, passes |
| N = 100 trials, standard deviation 0.01 | 0.0253 | DSR **0.9706**, passes |

Read: the same backtest passes or fails depending on how many trials sit behind it. DSR of 0.95 or more is the usual gate (a 95% confidence level). Count N honestly: correlated trials (neighbouring parameter values) count as fewer independent trials, but how many fewer is a judgement; if unsure, use the larger N.

## 6 · Risk of ruin

**Closed form, win and loss of the same size.** With win probability p and payoff 1:1, edge A = p − (1 − p), and C = how many net losing units (cumulative losses minus wins, each unit one trade's risk) the account can absorb before the ruin line:

```
Risk of ruin = ((1 − A) ÷ (1 + A))^C
```

Example: p = 0.55 → A = 0.10.
- 2% risk per trade, ruin = losing the whole account → C = 50 → **0.000044** (about 1 in 23,000).
- Same EA in a prop-firm account where a 20% drawdown ends the account → C = 10 → **0.134** (about 1 in 7).

The formula assumes a fixed baht risk per trade and 1:1 payoff, so treat it as a rough guide.

**Simulation, any payoff.** Draw trades at random from the cost-adjusted backtest list, compound at a fixed % risk, and count runs that hit the ruin line within a horizon. Example: the 40-trade list with 0.1R extra cost, 200 trades, ruin = equity down 30%, 10,000 runs, seed 3:

| Risk per trade | Chance of a 30% drawdown within 200 trades |
|---|---|
| 1% | 7.1% |
| 2% | 39.2% |
| 3% | 59.8% |

Read: with an edge this thin, the risk % decides survival more than the EA does. Pick the % with `position-sizing`.

## 7 · Checklist before real money with an MQL4/MQL5 EA

Code-level checks (order sending, stops level, freeze level, filling mode, error handling, lot step) live in `software-development:stack-mql` (repo path `plugins/software-development/skills/stack-mql/SKILL.md`). This list is the trading side.

| # | Check | Pass when |
|---|---|---|
| 1 | Tick data | MT5: "Every tick based on real ticks"; MT4: the user knows the tester interpolates ticks from bars and treats the result as rough. "Open prices only" or "1 minute OHLC" results are not evidence for an EA that uses stops inside a bar (MT5 help, viewed 2026-12-09) |
| 2 | Costs | Tester spread, commission and swap match the live account type; MT5 delay set to Random Delay at least once (MT5 help, viewed 2026-12-09) |
| 3 | Trial count | Total trials N written down (section 1) |
| 4 | Out-of-sample | An untouched OOS or walk-forward result with 30 or more trades and WFE 50% or more (section 2) |
| 5 | Monte Carlo | Expectancy still above 0 at the realistic extra cost; 95th percentile drawdown is one the user can sit through (section 3) |
| 6 | PBO or DSR | PBO 0.05 or below (above 0.05 to below 0.5 counts as weak, per the table in section 4) or DSR 0.95 or more; if neither can be computed, say "overfitting not measured" (sections 4–5) |
| 7 | Risk of ruin | Chance of hitting the user's stop-trading drawdown at the chosen risk % written down (section 6) |
| 8 | Demo forward test | Same broker, same account type, at least 30 trades or 3 months (starting value), results logged as `paper` in the journal |
| 9 | Live start | Smallest lot first; a written rule for when to switch the EA off (for example: drawdown beyond the Monte Carlo 95th percentile) |
| 10 | Broker | Broker legality checked with `scam-check` before money leaves Thailand; tax on offshore profit in `income-tax-th` |

Any of 3–7 not done → say which check is missing and that the backtest is not yet evidence of an edge. Do not block the user; the decision is theirs.

## 8 · Python for every number

Python 3 standard library only. Run it instead of working numbers out by hand; change the inputs to the user's data. Run on 2026-12-09 with Python 3 to produce every example above.

```python
import math, random
from itertools import combinations
from statistics import NormalDist, mean, pstdev
N01 = NormalDist()

trades = [2.0,-1,-1,1.5,-1,3.0,-1,-1,0.8,-1, 2.2,-1,-1,-1,1.2,2.5,-1,-1,1.0,-1,
          -1,1.8,-1,2.0,-1,-1,0.5,3.0,-1,-1, 1.5,-1,-1,2.0,-1,1.0,-1,-1,2.4,-1]  # R

def max_dd(rs):
    eq = peak = dd = 0.0
    for r in rs:
        eq += r; peak = max(peak, eq); dd = max(dd, peak - eq)
    return dd

def monte_carlo(rs, cost, runs=10_000, seed=1):          # section 3
    rng = random.Random(seed); net = [r - cost for r in rs]; dds = []
    for _ in range(runs):
        s = net[:]; rng.shuffle(s); dds.append(max_dd(s))
    dds.sort()
    return mean(net), max_dd(net), dds[int(0.95 * runs) - 1], sum(d >= 10 for d in dds) / runs

def pbo(M, S=8):                                          # section 4 · M = T rows × N sets
    T, N = len(M), len(M[0]); blocks = [M[i*T//S:(i+1)*T//S] for i in range(S)]
    sr = lambda rows, j: mean(r[j] for r in rows) / (pstdev([r[j] for r in rows]) or 1)
    lams = []
    for ins in combinations(range(S), S // 2):
        IS = [r for b in ins for r in blocks[b]]; OOS = [r for b in range(S) if b not in ins for r in blocks[b]]
        best = max(range(N), key=lambda j: sr(IS, j)); oos = [sr(OOS, j) for j in range(N)]
        w = (sorted(oos).index(oos[best]) + 1) / (N + 1); lams.append(math.log(w / (1 - w)))
    return sum(l <= 0 for l in lams) / len(lams)

def psr(sr, sr0, T, skew, kurt):                          # section 5
    return N01.cdf((sr - sr0) * math.sqrt(T - 1) / math.sqrt(1 - skew*sr + (kurt - 1)/4 * sr**2))

def sr0_from_trials(var_sr, n, g=0.5772156649):
    return math.sqrt(var_sr) * ((1-g)*N01.inv_cdf(1 - 1/n) + g*N01.inv_cdf(1 - 1/(n*math.e)))

def ruin_closed(p, units):                                # section 6
    A = 2*p - 1; return ((1 - A) / (1 + A)) ** units

def ruin_sim(rs, risk_pct, limit_pct, horizon, runs=10_000, seed=3):
    rng = random.Random(seed); hit = 0
    for _ in range(runs):
        eq = 1.0
        for _ in range(horizon):
            eq *= 1 + rng.choice(rs) * risk_pct / 100
            if eq <= 1 - limit_pct / 100: hit += 1; break
    return hit / runs

print(monte_carlo(trades, 0.1))                                   # (0.01, 3.8, 13.2, 0.289)
rng = random.Random(7); print(pbo([[rng.gauss(0,1) for _ in range(20)] for _ in range(480)]))  # 0.586
print(psr(0.08, sr0_from_trials(0.02**2, 100), 1250, -0.5, 5))    # 0.845
print(ruin_closed(0.55, 10), ruin_sim([r - 0.1 for r in trades], 2, 30, 200))  # 0.134, 0.392
```

## 9 · Sources

- Bailey, Borwein, López de Prado, Zhu, "The Probability of Backtest Overfitting", Journal of Computational Finance (2015), [SSRN 2326253](https://papers.ssrn.com/abstract=2326253) · abstract viewed 2026-12-09; full text ([author's copy](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf)) viewed 2026-12-09: rank convention ω̄ = rank ÷ (N+1), λ = ln(ω̄ ÷ (1 − ω̄)), PBO = share of splits with λ ≤ 0 (section 2.2), and the 0.05 rejection cut (section 3.1)
- Bailey and López de Prado, "The Deflated Sharpe Ratio: Correcting for Selection Bias, Backtest Overfitting and Non-Normality", Journal of Portfolio Management 40(5) 94–107 (2014), [SSRN 2460551](https://papers.ssrn.com/abstract=2460551) · abstract viewed 2026-12-09 (PSR and SR₀ formulas as published in the paper; full text not re-read this round)
- [MetaTrader 5 help, Strategy Optimization](https://www.metatrader5.com/en/terminal/help/algotrading/strategy_optimization) (forward period, tick modes, Random Delay) · viewed 2026-12-09
- [MetaTrader 5 help, Real and generated ticks](https://www.metatrader5.com/en/terminal/help/algotrading/tick_generation) · found 2026-12-09, not opened
- Robert Pardo, *The Evaluation and Optimization of Trading Strategies* (Wiley, 2nd ed. 2008), usually named as the source of walk-forward efficiency and the 50% rule of thumb (book not opened 2026-12-09, รอยืนยัน); the 50% pass mark itself is confirmed in [TradeStation Walk-Forward Optimizer help](https://help.tradestation.com/09_01/tswfo/topics/walkforward_test_results.htm), viewed 2026-12-09, which does not name Pardo
- Risk-of-ruin closed form for even-money bets: classical gambler's-ruin result (from memory, รอยืนยัน); the simulation above does not depend on it


## reference: journal-template.md

# Trade journal template

## CSV header (copy as the first line of `trade-journal.csv`)

```csv
id,account,date_in,symbol,side,shares,entry,stop,target,one_r_baht,setup,reason,emotion,stop_changes,date_out,exit,costs_baht,pnl_baht,r_multiple,what_happened,plan_followed,violation,notes
```

| Column | Meaning | Example |
|---|---|---|
| id | running number, never reused | 37 |
| account | `live` or `paper` | live |
| date_in | ISO date and time (Gregorian, not พ.ศ., so it sorts) | 2026-10-06 10:15 |
| symbol / side | ticker, `buy` or `short` | ABC, buy |
| shares, entry, stop, target | numbers on valid ticks | 200, 48.50, 47.50, 51.00 |
| one_r_baht | \|entry − stop\| × shares | 200 |
| setup | one name from the fixed list | breakout-volume |
| reason | one sentence, written before entry | Broke 3-month high on 2.1× volume |
| emotion | one word | calm |
| stop_changes | "date: old→new, reason" or blank | 10-09: 47.50→48.50, breakeven |
| date_out, exit, costs_baht | from the broker confirmation | 2026-10-14, 50.25, 40 |
| pnl_baht | (exit − entry) × shares × side − costs | 310 |
| r_multiple | pnl_baht ÷ one_r_baht, 2 decimals | 1.55 |
| what_happened | one sentence | Stalled under 50.50, exited on time rule |
| plan_followed | Y / N | Y |
| violation | blank, or `moved-stop`, `oversize`, `no-stop`, `no-setup`, `revenge` | |
| notes | later lessons — add, never overwrite earlier text | |

## Quick fill-in card (for chat or a phone note)

```
ENTRY  #__  [live|paper]  date ____  symbol ____  buy/short
       shares ____  entry ____  stop ____  target ____  1R ____ baht
       setup ____________  emotion ______
       reason: ______________________________________
EXIT   date ____  exit ____  costs ____  P/L ____ baht = ____ R
       what happened: _______________________________
       plan followed Y/N   violation: ______
```

## Fixed setup list (edit once, then keep stable)

1. `breakout-volume`
2. `pullback-50ma`
3. `earnings-gap`
4. `dividend-run-up`
5. `range-bounce`
6. `no-setup` — impulse trade, logged honestly


## reference: mt-statement-import.md

# Importing MT4 / MT5 history into the trade journal

Use when the user trades on MetaTrader 4 or 5 and wants closed trades turned into `trade-journal.csv` rows (columns in [journal-template.md](journal-template.md)). Done by hand or in a spreadsheet; no script.

Contents: 1 Get the export · 2 Deals vs positions · 3 Map columns · 4 Rows that are not trades · 5 R-multiple for lots · 6 Check before saving

## 1 · Get the export

| Platform | Route | Source |
|---|---|---|
| MT5 desktop | Toolbox → **History** tab → right-click → **Report**. The report has blocks: Orders · Deals · Positions (open) · Working orders · Summary · Details. Saved as HTML (built from `Templates/ReportHistory.htm`); the newer Report view also saves HTML or PDF | MetaQuotes MT5 help, viewed 2026-11-29 |
| MT5, spreadsheet file | the History tab also offers an Excel (Open XML) export (รอยืนยัน · agent: open the MT5 help page for the History tab; the URL was not found 2026-11-29) | — |
| MT4 desktop | Terminal → **Account History** → right-click → choose the period (All history / Custom) → **Save as Report** or **Save as Detailed Report** (HTML) (รอยืนยัน · agent: MT4 help page not found 2026-11-29; ผู้ใช้: confirm the menu names on your build) | — |
| Mobile apps | history view only; export from desktop or ask the broker for a statement | — |

Pick the period first (the default view may show only today or the last month). Open the HTML in a browser, then copy the Deals table (MT5) or the closed-trades table (MT4) into a spreadsheet.

## 2 · Deals vs positions (MT5)

MT5 keeps 3 kinds of record. An **order** is the request · a **deal** is one fill · a **position** is what is held after the fills (MT5 help, general concepts, viewed 2026-11-29).

- **Hedging account:** each new deal opens its own position, so one entry deal plus one exit deal = 1 journal row. Use the Positions view of History if it is offered; it already pairs open and close.
- **Netting account:** one position per symbol. An opposite deal can reduce, close or **reverse** it. Build 1 journal row per round trip, from the first entry deal to the deal that brings the volume back to 0. A reversal deal closes one row and opens the next.
- Partial closes: either 1 row per closed piece (same `id` base, `notes` says "part 1 of 2"), or 1 row with the volume-weighted exit price. Pick one way and keep it.

MT4 has no deal layer; each ticket in Account History is already 1 open-and-close trade.

## 3 · Map columns

| Journal column | From MT5 Deals / MT4 history | Note |
|---|---|---|
| `id` | next running number | keep the MT ticket or position ID in `notes` (`mt=12345678`) so a re-import does not double-count |
| `account` | `live` or `paper` (demo account = `paper`) | |
| `date_in`, `date_out` | Time of the entry and the exit deal | MT shows **server time**, not Thai time. Write which one in `notes` once per import, or convert (server offset differs by broker; read it from the broker's site) |
| `symbol`, `side` | Symbol · Type (buy/sell) of the entry deal | `sell` → `short` |
| `shares` | Volume in **lots** | the column name stays; the unit is lots for FX/CFD |
| `entry`, `exit` | Price of the entry and the exit deal | volume-weighted if several fills |
| `stop`, `target` | S/L and T/P of the order **when placed** | MT keeps only the last value. If the stop was moved, take the planned stop from the user's plan, not the report |
| `costs_baht` | Commission + Fee + Swap of all deals in the row | a positive swap reduces costs. Amounts are in the **deposit currency**; see below |
| `pnl_baht` | Profit + Commission + Fee + Swap | MT5's own Gross Profit counts profit − commission − fees − swap per deal (MT5 help, history report, viewed 2026-11-29) |
| `setup`, `reason`, `emotion`, `what_happened`, `plan_followed`, `violation` | not in the export | the user fills these. A row with these blank is a record of money, not a lesson |

**Currency.** If the account is in USD, keep `one_r_baht`, `costs_baht` and `pnl_baht` in USD and write `ccy=USD` in `notes`. R-multiples do not depend on currency, so the review still works. Convert to baht only for tax records, using the rate rule in `income-tax-th`.

## 4 · Rows that are not trades

Leave these out of the journal, but keep the original report file for tax and broker checks:

- `balance` rows: deposits and withdrawals
- `credit` rows: broker bonus or credit
- swap or commission charged as a separate daily row (some brokers): add it to the trade it belongs to, by symbol and date
- dividend or interest adjustments on CFD shares: add to the trade's `costs_baht` with the sign the report shows (a long position is usually credited, so a negative cost; a short position is usually charged, so a positive cost), and say so in `notes`

## 5 · R-multiple for lots

```
1R (account currency) = |entry − stop| ÷ pip size × pip value per lot × lots
R-multiple            = pnl ÷ 1R
```

Pip size and pip value per lot come from [position-sizing/references/forex-cfd-crypto.md](../../position-sizing/references/forex-cfd-crypto.md) section 2.

`ตัวอย่าง` EURUSD buy 0.32 lot at 1.08500, planned stop 1.08200 (30 pips), pip value 10 USD per lot. 1R = 30 × 10 × 0.32 = **96 USD**. The exit deal shows Profit +153.60, Commission −2.24, Swap −1.10 → pnl = 150.26 USD → R = 150.26 ÷ 96 = **+1.57R**.

If there is no planned stop (the trade went in without one), leave `one_r_baht` and `r_multiple` blank and set `violation` to `no-stop`. Never back-fill a stop from the price chart.

## 6 · Check before saving

1. Sum of `pnl_baht` for the period equals the report's closed profit plus swaps, commissions and fees for the same period, give or take rounding.
2. Count of rows equals the closed positions (hedging) or round trips (netting) in the period.
3. No `mt=` ticket appears twice in the CSV.
4. Server time or Thai time is stated in `notes`.
5. Append to the existing file; never overwrite older rows (same rule as mode 1).

## Sources

- [MetaTrader 5 help · Trading report (history report)](https://www.metatrader5.com/en/terminal/help/trading_advanced/history_report) · viewed 2026-11-29
- [MetaTrader 5 help · Report overview, save as HTML or PDF](https://www.metatrader5.com/en/terminal/help/trading/report) · viewed 2026-11-29
- [MetaTrader 5 help · General concepts: orders, deals, positions, netting and hedging](https://www.metatrader5.com/en/terminal/help/trading/general_concept) · viewed 2026-11-29
- MT4 Account History menu: no MetaQuotes page found this round (รอยืนยัน)


## reference: review-stats.md

# Review statistics (สถิติทบทวน)

Used by mode 2 of `trade-journal`. Let N = closed trades, W = winners (R > 0), L = losers (R ≤ 0).

| Statistic | Formula | Read it as |
|---|---|---|
| Win rate | W ÷ N | Means little alone — 30% can be very profitable with big winners |
| Average win (R) | sum of winning R ÷ W | |
| Average loss (R) | sum of losing R ÷ L (as a positive number) | Should be close to 1.0; above 1.2 = stops slipping or moved |
| Payoff ratio | avg win ÷ avg loss | |
| **Expectancy (R per trade)** | win rate × avg win − loss rate × avg loss | Average R earned per trade; > 0 = edge, in baht = expectancy × typical 1R |
| Profit factor | gross profit ÷ gross loss (baht) | > 1.5 decent, < 1 losing |
| Breakeven win rate | 1 ÷ (1 + payoff ratio) | Win rate needed at the current payoff to make zero |
| **Max drawdown** | largest fall from a running peak of the equity curve to a later low, ÷ that peak | Size of the worst losing stretch you must be able to sit through |
| Max consecutive losses | longest run of R ≤ 0 | Check: 2% risk × this run = pain you can stand? |
| Violation rate | trades with a `violation` ÷ N | Target 0; above 10% the stats describe the rule-breaking, not the strategy |

Fewer than 20 trades: report the numbers but say the sample is too small to judge the strategy — judge only rule-following.

## Script

`trade-stats.mjs` computes the table above from the journal: win rate, average win and loss in R, payoff ratio, expectancy, breakeven win rate, profit factor (needs `pnl_baht` on every row), max drawdown in R (and % of capital when `capital` is given), longest winning and losing streaks, violation count and rate shown as `33.3% (3/9)` (a `violation` of blank, `no`, `n`, `none`, `false`, `0`, `-`, `ไม่` or `ไม่มี` is not a violation). `live` and `paper` rows (column `account`) are reported separately. Rows with a blank `r_multiple` are open trades and are skipped. With fewer than 20 closed trades the output carries a small-sample label.

```
node trade-stats.mjs <file.json|file.csv> [--capital 100000] [--json]     # example file: scripts/example.json
node trade-stats.mjs - <<'CSV'                                            # trades pasted in chat, no file written
date_in,date_out,symbol,side,setup,emotion,r_multiple,violation,note
...pasted rows...
CSV
node trade-stats.mjs --self-test
```

`-` reads stdin: CSV, or JSON when the text starts with `[` or `{`.

Input: the `trade-journal.csv` header as is, or JSON `[ {...} ]` / `{ "capital": 100000, "trades": [ {...} ] }`. Needed per row: `r_multiple`; used when present: `account`, `pnl_baht`, `violation`. Keep rows in exit order — drawdown and streaks follow file order. A non-numeric `r_multiple` or `pnl_baht` stops the script with a message naming the row and field. The script does the numbers only; finding the pattern and writing the one rule (steps 3–6) stays with you.

**Script path:** installed from the marketplace: `ls -d ~/.claude/plugins/cache/*/trading-finance/*/skills/trade-journal/scripts/trade-stats.mjs | sort -V | tail -1` · in the SQT-Marketplace repo: `plugins/trading-finance/skills/trade-journal/scripts/trade-stats.mjs` · Node only, no dependencies. The worked example below is `scripts/example.json` and gives the same numbers.

## Worked example — 10 trades (R): +2.0, −1.0, −1.0, +3.0, −1.2, +0.5, −1.0, +1.5, −1.0, −2.0

- W = 4 (2.0, 3.0, 0.5, 1.5 → sum 7.0); L = 6 (sum 7.2)
- Win rate = 4/10 = **40%**; avg win = 7.0/4 = **1.75R**; avg loss = 7.2/6 = **1.20R**
- Payoff = 1.75/1.20 = 1.46 → breakeven win rate = 1/(1+1.46) = 41%
- Expectancy = 0.40 × 1.75 − 0.60 × 1.20 = 0.70 − 0.72 = **−0.02R** per trade — about breakeven
- Equity in R, starting 0: 2, 1, 0, 3, 1.8, 2.3, 1.3, 2.8, 1.8, −0.2. Peak 3.0 → low −0.2 = drawdown **3.2R**. With 1R = 1,000 baht on 100,000 capital, from the peak of 103,000 to 99,800 = 3,200 ÷ 103,000 = **3.1%**
- Pattern found: the −2.0R trade had violation `moved-stop`, and the −1.2R trade was tagged FOMO. Without the moved stop (−1.0 instead of −2.0), expectancy = (7.0 − 6.2) ÷ 10 = **+0.08R**. The one rule: "Stops only move toward profit — never away." Count violations next month.


## reference: spreadsheet-check.md

# Check the user's spreadsheet before trusting it

Used by `trade-journal` (review mode) and `portfolio` when the user's own Excel or Google Sheets file is the source. A wrong formula in the user's sheet turns every number after it wrong, and the review then teaches the wrong lesson.

Open the file with the `xlsx` skill (Anthropic's built-in) when it is installed; otherwise open it yourself with `openpyxl` (Python), converting `.xls` or `.ods` first with LibreOffice headless (`soffice --headless --convert-to xlsx --outdir _to_delete/<YYYY-MM-DD>-sheet <file>`, so the converted copy never lands beside, or overwrites, a same-name file of the user's). Only if both fail, put "export the sheet as CSV" under ต้องให้คุณทำ as a notice, work from what you have, and say formulas could not be checked (owner 2026-12-17). Read formulas, not only the shown values.

## The 9 checks

| # | Check | What to look for | Typical damage in a journal or portfolio sheet |
|---|---|---|---|
| 1 | Error cells | `#REF!` `#VALUE!` `#N/A` `#DIV/0!` `#NAME?` | A total that silently skips the broken row |
| 2 | Numbers typed into formulas | `=B2*0.0017` or `=C5*1.07` — a rate that should sit in its own cell | Commission or VAT rate changed but old rows still use the typed one |
| 3 | A formula that breaks the column pattern | Row 37 uses a different formula from rows 2–36 | One trade's P/L or R is computed differently |
| 4 | Ranges that miss rows | `SUM(F2:F99)` while trades run to row 120; first or last row left out | Win rate and total P/L leave out the newest trades |
| 5 | Values pasted over formulas | A cell that looks computed but is a typed number | Stale P/L that never updates with the price |
| 6 | Circular references | A cell that depends on itself | Numbers that change on every recalculation |
| 7 | Links to other files or moved sheets | `[old.xlsx]Sheet1!A1`, references to deleted tabs | Prices or costs from a file that no longer updates |
| 8 | Units and percent | Thousands mixed with baht; `5` meaning 5% next to `0.05` | Weights or returns 100 times off |
| 9 | Hidden rows, columns or tabs | Rows or tabs set to hidden | Old trades or manual overrides nobody sees |

Model-integrity checks for company models (balance sheet ties, cash-flow ties, discounted cash flow) are left out; they do not apply to a personal journal or holdings list.

## Report

One table: sheet · cell or range · check number · what is wrong · effect on the review. Fix nothing in the user's file without asking; propose the fix and let the user apply it, or work from a corrected copy and say so. Then run the plugin script (`trade-stats.mjs`, `money-calc.mjs`) on the corrected numbers, not the sheet's own totals.

## Source

Checks adapted from `audit-xls` step 2, anthropics/financial-services (Apache-2.0, viewed 2026-11-10) — reworded for personal sheets; model-integrity step dropped.


## reference: worked-example.md

# Worked example · trade-journal

| Field | Entry |
|---|---|
| Date in | 2026-10-06 10:15 |
| Symbol / side | ABC / buy |
| Shares · entry · stop · target | 200 · 48.50 · 47.50 · 51.00 |
| 1R (baht) | 200 |
| Setup | breakout-volume |
| Reason | Broke 3-month high 48.00 on 2.1× volume, trend up |
| Emotion | calm |
| Date out · exit · costs | 2026-10-14 · 50.25 · 40 |
| P/L baht · R | +310 · +1.55R |
| What happened | Stalled under 50.50, sold on plan rule "exit if no new high in 5 days" |
| Plan followed | Y |
