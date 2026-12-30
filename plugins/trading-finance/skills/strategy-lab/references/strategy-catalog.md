# Strategy ideas, grouped by strength of evidence

Read before step 2 of `strategy-lab`. Searched 2026-12-28. "Abstract" means only the abstract or a search extract was read, not the full paper. Items marked `(ยังไม่ได้ตรวจ)` come from general knowledge and have no source opened yet: check one before spending time on them. Paper results are not forecasts.

- Contents: [A · Strongest](#a--strongest-evidence) · [B · Promising](#b--promising-one-line-of-evidence-or-hard-to-execute) · [C · Decayed or disputed](#c--decayed-or-disputed) · [D · Do not build](#d--do-not-build) · [Unchecked ideas](#unchecked-ideas-to-research-next) · [Filters](#filters-and-robot-upgrades) · [Own runs](#own-runs-2026-12-28) · [Sources](#sources)

## A · Strongest evidence

| # | Idea | Robot rule to start from | Evidence | Main weakness |
|---|---|---|---|---|
| A1 | Time-series momentum (slow trend) across many markets | Daily bars. Long if price is above its level 12 months ago, short if below. Same risk per market, review monthly. `--rule tsmom --entry-bars 252 --hold-bars 21` (the script also adds a 2 ATR stop, which the studies do not have, so results differ from theirs) | Positive in all 58 futures and forwards studied, 1985–2009 (S1); extended to 67 markets over a century, with costs and fees (S2) | Needs many unrelated markets. One FX pair alone is a weak version. Long flat periods |
| A2 | Channel breakout with volatility sizing (Donchian) | Enter on a close beyond the 55-bar high or low, exit on the 20-bar opposite, 2 ATR stop. `--rule donchian` | Same family as A1; an ensemble of several lookbacks worked on the 20 most liquid coins, Sharpe above 1.5 net of fees (S3) | Wins few trades (25% in our EURUSD run). Hard to sit through |

## B · Promising: one line of evidence, or hard to execute

| # | Idea | Robot rule to start from | Evidence | Main weakness |
|---|---|---|---|---|
| B1 | Gold, slow trend, long or flat | Daily. Vote of several lookbacks, size by volatility, no shorts | Preprint: 10-year train, 6-month test walk-forward 2015–2025 (S4). An independent script author found shorts and 15-minute/1-hour patterns lost, and the slow vote mainly cut drawdown: 4.6% a year against 4.0% for holding, worst drop 18% against 46% (S5) | Gold rose over most of the test. The gain is a smaller drawdown, not a high return |
| B2 | Crypto trend ensemble | 5–9 Donchian lookbacks averaged into one signal, size by volatility, top liquid coins only | S3 | Bull-market sample; exchange risk |
| B3 | Intraday momentum on an index | Enter when price leaves a volatility band around the open, trail, flat by the close | SPY 2007 to early 2024: 19.6% a year, Sharpe 1.33 net (S6). First half-hour predicts the last half-hour in the US and across 16 developed markets (S7, S8) | Trades often, so spread decides it. Contracts for Difference (CFD) cost more than SPY |
| B4 | Opening-range breakout, only stocks with unusual volume that day | 5-minute range, top 20 by relative volume, flat by the close | 2016–2023: Sharpe 2.81 net (S9); a public replication got 2.4 (S10) | A user running it on a paper account reported open slippage that made it much less attractive (S10). Needs data on thousands of stocks. Without the volume filter see C1 |
| B5 | FX carry basket | Long high-rate, short low-rate currencies, small size, cut when volatility jumps | Close to 5% a year, Sharpe 0.97 over 1976–2007 on up to 20 currencies (S11) | Sudden crashes: returns are negatively skewed (S11). Retail swap markup can eat the whole carry |
| B6 | Crypto funding carry | Hold spot, short the perpetual, collect funding | Described in S12 | Exchange failure, liquidation of the short leg. Funding changes; read the live rate first |
| B7 | US dollar pattern around the Tokyo, ECB and London fixes | Dollar tends to rise before a fix and fall after | 1999–2018, all G9 currencies (S13) | Average move is about 1 basis point. Usually below a retail spread; useful as a timing filter, not a strategy |

## C · Decayed or disputed

| # | Idea | What happened |
|---|---|---|
| C1 | Opening-range breakout on one index | Rebuilt on five index CFDs, 2015 to June 2026: before costs it matched the paper, after costs average R was +0.002 on NQ and negative on the other four (S14) |
| C2 | Simple moving-average and filter rules on major FX pairs | Paid well in the 1970s and 80s, then the returns were extinguished (S15). Broader searches still find some profitable rules, mostly for short periods (S16, S17) |
| C3 | Ranking currencies by recent return | Up to 10% a year on paper; costs explain part of it and it is hard to exploit (S18) |
| C4 | Pairs trading on US stocks | Largely unprofitable after 2002 (S19) |
| C5 | Buying before Federal Reserve announcements | The drift essentially disappeared after 2015 (S20) |
| C6 | Scaling exposure down when volatility is high, sold as extra return | Good in sample, fails out of sample for most factors (S21). Still use it to keep risk even, not as an edge |
| C7 | Letting an LLM agent pick trades | Over two decades and 100+ symbols the reported advantage mostly vanished (S22); most agents struggled to beat holding (S23) |

## D · Do not build

| Idea | Why |
|---|---|
| Martingale, or grid without a hard stop | Many small wins, then one loss that ends the account. A smooth equity curve is the warning sign (reasoning, no source needed) |
| Racing the news or another broker's quote | Needs speed a retail account does not have, and brokers may void the trades `(ยังไม่ได้ตรวจ)` |
| Scalping where the spread is over 10% of the stop | Compute it: spread ÷ stop distance is lost on every trade before anything else |
| Copying Congress members' trades for day trading | Reports may arrive up to 45 days late (day-trader-skill README) |
| Any robot sold with a guaranteed monthly return | → `scam-check` |

## Unchecked ideas to research next
All `(ยังไม่ได้ตรวจ)`. Open a source first, then treat as group C until shown otherwise.

| Idea | Fits |
|---|---|
| Two-day RSI pullback inside a long trend (`--rule rsi2`) | Stock indices rather than FX |
| Holding an index overnight only · turn of the month | Index futures; CFD financing may cancel it |
| Drift after earnings surprises | US stocks |
| London open breaking the Asian range (`--rule session-breakout`) | GBPUSD, EURUSD, gold |
| Breakout after a very narrow range day | Gold, indices |
| Fading an extreme gap · fading a failed breakout | Indices |
| Extremes in the weekly Commitment of Traders positions | Gold, FX, weekly bars |
| Monthly rotation into the strongest asset, cash when all are weak | ETFs; Thai stocks |
| Ranking coins by recent strength | Crypto |
| Gold against silver, or two linked currencies, back to a mean | Metals, AUD/NZD |
| Calendar spreads between futures months | Futures, not CFDs |

## Filters and robot upgrades
Add one at a time, each counts as a new trial.
1. **Cost filter:** no trade when spread is over a set share of the stop (`autonomous-trading/scripts/order_gate.py` enforces it).
2. **Average several lookbacks** instead of choosing the best one.
3. **Even risk:** size from the stop distance or recent volatility, so no market dominates.
4. **News pause:** no new entries around scheduled high-impact releases (`market-watch`).
5. **Second-opinion model:** a small model that only decides take or skip on a rule that already works. It cannot rescue a losing rule `(ยังไม่ได้ตรวจ)`.
6. **Off switch written in advance:** stop the robot when drawdown passes the simulated 95th percentile.

## Own runs, 2026-12-28
Checks of the tool and the ideas, not recommendations. `scripts/setup_replay.py` rules, default settings.

| Data | Rule | Result |
|---|---|---|
| 8–9 USD currency pairs, daily noon rates (GitHub `datasets/exchange-rates`), fills at the close, about 1.4 basis points per trade, no swap | Donchian, 1973–1994 | net +2.66R a trade, 808 trades |
| same | Donchian, 1995–2026 | net +0.18R, 1,640 trades, but −0.16R in the last 30%: rejected |
| same | 12-month momentum, 1995–2026 | net +0.05R, −0.04R in the last 30%: rejected |
| same | Two-day RSI, both periods | about 0: rejected |
| EURUSD hourly, Apr 2017 to Feb 2018 (sample file in the `backtesting` Python package), spread 1 pip | All four rules | none passed: 3 rejected, 1 weak |
| TSLA 5-minute, Jul to Oct 2026 (day-trader-skill test file) | 15-minute opening range, target 1R | 54 trades, net −0.10R: rejected |

Read: slow FX trend was real and faded, in line with C2. Pairs overlap, so the trade counts overstate how much independent evidence there is.

## Sources
Viewed 2026-12-28. Abstract or search extract unless noted.
- General: 97 stock predictors returned 26% less out of sample and 58% less after publication · McLean and Pontiff 2016 · https://www.gwern.net/doc/economics/2016-mclean.pdf
- General: 97% of Brazilians who day traded futures for more than 300 days lost money; 74–89% of EU retail CFD accounts lost · secondary summary · https://thortradecopier.com/blog/what-percentage-of-day-traders-lose-money
- S1 · Moskowitz, Ooi, Pedersen, Time Series Momentum, 2012 · https://fairmodel.econ.yale.edu/ec439/jpde.pdf
- S2 · Hurst, Ooi, Pedersen, A Century of Evidence on Trend-Following Investing, 2017 · https://fairmodel.econ.yale.edu/ec439/hurst.pdf
- S3 · Zarattini, Pagani, Barbon, Catching Crypto Trends · https://ideas.repec.org/p/chf/rpseri/rp2580.html
- S4 · Singha and others, Forecast-to-Fill (preprint), 2025 · https://arxiv.org/abs/2511.08571v1
- S5 · Community script, gold futures 2011–2026, self-reported · https://www.tradingview.com/script/am81ssl1/
- S6 · Zarattini, Aziz, Barbon, Beat the Market · https://www.alexandria.unisg.ch/handle/20.500.14171/122124
- S7 · Gao, Han, Li, Zhou, Market Intraday Momentum, 2018 · https://profiles.wustl.edu/en/publications/market-intraday-momentum/
- S8 · Li, Sakkas, Urquhart, Intraday Time Series Momentum: Global Evidence, 2022 · https://reading-9.eprints-hosting.org/95566/1/Accepted-Version.pdf
- S9 · Zarattini, Barbon, Aziz, A Profitable Day Trading Strategy for the U.S. Equity Market, 2024 · https://ideas.repec.org/p/chf/rpseri/rp2498.html
- S10 · QuantConnect replication and user comments · https://www.quantconnect.com/research/18444/opening-range-breakout-for-stocks-in-play/
- S11 · Brunnermeier, Nagel, Pedersen, Carry Trades and Currency Crashes, 2008 · https://www.nber.org/papers/w14473 · return and Sharpe figures from the published discussion · https://www.nber.org/chapters/c7287.pdf
- S12 · Cryptocurrency as an Investable Asset Class, section 3.6 · https://arxiv.org/pdf/2510.14435
- S13 · Krohn, Mueller, Whelan, Foreign Exchange Fixings and Returns Around the Clock · https://www.bankofcanada.ca/2021/10/staff-working-paper-2021-48/ · size of moves from the authors' slides · https://www.bis.org/events/221213_bis_bdi_ecb_exchange_rates/mueller.pdf
- S14 · ORB paper replicated on five indices (blog, page read) · https://www.mql5.com/en/blogs/post/776235
- S15 · Neely and Weller, Technical Analysis in the Foreign Exchange Market, 2011 · https://fraser.stlouisfed.org/docs/publications/frbsl_wp/2011-001.pdf
- S16 · 21,000 technical rules, 30 currencies, 45 years · https://hub.hku.hk/bitstream/10722/229640/1/Content.pdf
- S17 · Zarrabi, Snaith, Coakley, 7,650 rules, 1994–2014 · https://repository.essex.ac.uk/18805/1/1-s2.0-S1057521916301958-main.pdf
- S18 · Menkhoff and others, Currency Momentum Strategies, 2012 · https://openaccess.city.ac.uk/id/eprint/3296/
- S19 · Do and Faff, Are Pairs Trading Profits Robust to Trading Costs?, 2012 · https://researchers.westernsydney.edu.au/en/publications/are-pairs-trading-profits-robust-to-trading-costs/
- S20 · Kurov, Wolfe, Gilbert, The Disappearing Pre-FOMC Announcement Drift, 2021 · https://ideas.repec.org/a/eee/finlet/v40y2021ics1544612320315956.html
- S21 · Cederburg and others, On the Performance of Volatility-Managed Portfolios, 2020 · https://alphaarchitect.com/?p=59058
- S22 · FINSABER, Can LLM-based Financial Investing Strategies Outperform the Market in Long Run? · https://arxiv.org/abs/2505.07078
- S23 · StockBench · https://arxiv.org/html/2510.02209v1
