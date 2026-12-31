# Checking an EA or backtest for overfitting before real money

Use when the user has an Expert Advisor (EA) or a rule-based strategy with a good backtest and asks whether it will hold up live, or how much to trust it. Input is the backtest trade list (MT4 or MT5 Strategy Tester report, or the journal CSV from [mt-statement-import.md](../../trade-journal/references/mt-statement-import.md)) and, for PBO, the results of every parameter set tried. General information, not investment advice; the decision to trade stays with the user.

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
| 8 | Demo forward test | Same broker, same account type, at least 30 trading sessions, going on until 30 trades or 3 months, whichever comes first (starting value), results logged as `paper` in the journal |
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
