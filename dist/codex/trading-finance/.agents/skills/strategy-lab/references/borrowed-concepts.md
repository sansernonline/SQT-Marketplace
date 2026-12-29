# Concepts from similar projects · what to take, what to leave

Read when the user wants to copy ideas from a trading-skill repo, or asks what else exists. Viewed 2026-12-28. Ideas only; no code was copied. Listing a repo is not an endorsement: read its code before installing, above all anything that can send orders.

## day-trader-skill, 11 skills
https://github.com/Jakeschincariol/day-trader-skill (MIT, US stocks only, code scanned 2026-12-28, not run)

| Their skill | Idea | Here |
|---|---|---|
| Time Machine | Replay a plan many times, and compare with the real past of the same rule | `setup_replay.py`: real bars, with costs, held-out data and a coin-flip comparison. Theirs resamples 60 days and no cost handling was found in it |
| Chart Scanner | Scan many symbols for one setup | Run `setup_replay.py` per symbol; every symbol counts in `--trials` |
| Entry Timer | Act only on a closed bar, say waiting / triggered / expired | Closed-bar rule in `autonomous-trading` step 1 |
| Exit Planner | Stop and target exist before entry | `position-sizing` · `order_gate.py` blocks an order without a stop |
| Risk Manager | PASS or BLOCK with a reason, for one exact order | `autonomous-trading/scripts/order_gate.py` |
| Budget Manager | Size from maximum loss, not from conviction | `position-sizing` |
| Order Executor | An approval covers one exact order, never "yes to all" | `order_gate.py verify` with a fingerprint |
| Price Alerts | Ring at stop, target and closing time | agent `alert-dispatcher` · `market-watch` |
| News Monitor | Tag headlines that can move a held symbol | `market-watch` |
| Earnings Analyst | Summarise what changed in a report | `stock-fundamentals` |
| Pelosi Tracker | Follow politicians' disclosures | Left out: the reports can be up to 45 days late |

## Other projects worth reading

| Project | Concept to borrow |
|---|---|
| tradermonty/claude-trading-skills · https://tradermonty.github.io/claude-trading-skills/en | Lists 96 skills. By name, the useful ones for robots are Lookahead Bias Tester, Strategy Ablation Analyzer (remove one filter at a time), Blind Backtest Replication, Execution Feasibility Analyzer, Signal Postmortem, Drawdown Circuit Breaker, Mt5 Robot Tester (names seen, skills not opened) |
| ariadng/metatrader-mcp-server · Qoyyuum/mcp-metatrader5-server | Connect an agent to MT5. Demo account only, and put `order_gate.py` in front |
| freqtrade · nautilus_trader | Same strategy code for backtest, dry run and live |
| marketcalls/vectorbt-backtesting-skills · Superior-Trade/superior-skills | Fast parameter sweeps (each sweep multiplies `--trials`) · build, test, deploy flow |
| TauricResearch/TradingAgents · virattt/ai-hedge-fund | Several roles argue before a decision. Good for research notes; evidence for profit is weak (catalog C7) |
| mnemox-ai/tradememory-protocol | Keep a memory of each decision and review it → `trade-journal` |

Directory of more: https://github.com/LLMQuant/awesome-trading-agents (stored copy of 2026-11-05 was read)
