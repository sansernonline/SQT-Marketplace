---
name: strategy-lab
description: Use for กลยุทธ์เทรด ideas for an EA or robot, or testing one
---

# strategy-lab — pick a trading idea with evidence, and kill the bad ones before writing a robot

> **One rule:** an idea earns robot code only after it still makes money on real bars, net of costs, in data it was not chosen on. Most ideas fail here, and finding that out in a minute is the point.

## Use when
- The user wants strategy ideas, "what can really make money", or something to turn into an Expert Advisor (EA) or trading robot.
- The user has one setup (breakout, trend, pullback) and wants to know if it survives spread and slippage.
- The user shows a clip, post or repo of trading skills or bots and asks whether to copy the idea.

Not for: judging a finished backtest or its overfitting → `backtest-and-analytics` · connecting a broker, risk engine, paper gate → `autonomous-trading` · reading today's chart → `technical-signals` · MQL code → `software-development:stack-mql`.

## Steps
1. **Fix the frame first.** Market, broker account type, bar size, how long a trade may stay open, and the real spread, slippage, commission and swap. Take what the user gave; a missing cost gets a wide estimate marked `(รอยืนยัน · ผู้ใช้: <what>)`, never 0.
2. **Pick 2–4 ideas from [`references/strategy-catalog.md`](references/strategy-catalog.md).** Start with group A, then B. Skip group D. Each idea needs one sentence on who is on the losing side and why they keep paying. No answer means it is a pattern, not an edge.
3. **Write the rule on one card before touching data:** entry on a closed bar · stop · exit · size · filters · what result would make you drop it. Count every version tried from now on; that number goes into `--trials`.
4. **Replay it on real bars.** Ask for or locate a MetaTrader 5 (MT5) bar export (Symbols → Bars → Export), as long as the broker has. Run:
   `python -I scripts/setup_replay.py <bars.csv> --rule donchian|tsmom|rsi2|session-breakout --spread <x> --slippage <x> --commission <x> --swap-long <x> --swap-short <x> --trials <n>`
   It charges costs, holds out the last 30%, compares with coin-flip entries at the same times and with same-direction trades at random times, and re-tests at 1.5x cost. Trades held overnight without a swap figure stay at `WEAK`. For a rule it does not have, add a rule function to a copy and keep its tests passing.
5. **Act on the last line.**

| Verdict | Do |
|---|---|
| `REJECT` | Drop it. Do not tune until it passes; that only fits noise |
| `NOT ENOUGH DATA` | Longer history, same rule. Each symbol is judged by itself: the script does not add trades across files |
| `WEAK` | Keep on the list, no robot. Say which check failed |
| `CONTINUE` | Export with `--out trades.csv`, then walk-forward, Probability of Backtest Overfitting and drawdown in `backtest-and-analytics` |

6. **Combine, then build.** Two or three survivors that lose at different times beat one tuned rule. Hand the cards to `autonomous-trading` (order gate, kill switch, paper gate of ≥ 30 sessions in its step 5). Live money stays under `รออนุมัติ`.

## Read results honestly
- `CONTINUE` means "worth more work", never "profitable". Do not promise returns; general information, not investment advice.
- Results from several correlated symbols (EURUSD, GBPUSD, AUDUSD) are not independent. A pooled t value looks stronger than it is.
- Close-only data is refused. On 2026-12-28 the same rules on close-only FX data showed t values above 10, and coin-flip entries made money too; with fills moved to the close the profit vanished.
- A paper's Sharpe ratio is the ceiling, not the forecast: 97 published stock predictors returned 58% less after publication (source in the catalog).
- A Large Language Model (LLM) is for research, code, journaling and checking limits. Keep the buy/sell decision in a fixed rule that can be replayed.

## Check before done
- Costs were typed, not 0, and `--trials` counts every version including the dropped ones.
- The user got: verdict per idea, net average R, held-out result, and what was not checked.
- Each idea's evidence group and its main weakness were stated next to it.

## References
- [`references/strategy-catalog.md`](references/strategy-catalog.md) — ideas grouped by strength of evidence, with a robot rule and the known weakness of each
- [`references/borrowed-concepts.md`](references/borrowed-concepts.md) — what to take from day-trader-skill and similar repos, and what to leave
- `scripts/setup_replay.py` — run it; `--help` lists the options · tests: `python -m unittest discover -s scripts`
