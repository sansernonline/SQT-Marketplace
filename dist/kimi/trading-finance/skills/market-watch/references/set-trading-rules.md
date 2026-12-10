# SET trading rules for frequent and algorithmic traders

General information, not investment advice. SET changes these measures often; check the date below and re-open the SET page before relying on a rule.

## Use when
- short selling a Thai stock · an order rejected or a stock halted for no clear reason · trading SET through an API, a bot or many orders a minute

## In force from 16 Nov 2026 (SET summary of 8 measures)

| Measure | Rule now | Before 16 Nov 2026 |
|---|---|---|
| Short-sell price | Zero-Plus Tick: price equal to or above the last trade. If the close fell 10% or more from the previous close, Uptick (above the last trade) applies the next trading day. Registered market makers are exempt | Uptick at all times (since 1 Jul 2024) |
| Short-sell eligible list | SET100 stocks, stocks underlying single stock futures, DRs and ETFs | also stocks underlying DWs (since 16 Apr 2025) |
| HFT and dedicated API | Trading through a dedicated API or with HFT behaviour must be registered with SET; SET looks at order frequency and speed, end-of-day position and daily trading value. | registration only for co-location algo traders (since 1 Jul 2024) |
| Order-to-trade ratio (OTR) fee | accounts with OTR above 50 and above 50 orders a minute on average pay 0.15 baht for each order above 15,000 a day | none |
| HFT eligible securities | restriction cancelled; HFT may trade all securities | limited list (since 7 Jul 2025) |
| Dynamic Price Band | cancelled | ±10% from last trade, 2-minute pause (since 2 Sep 2024) |
| Minimum Resting Time | cancelled | 250 ms before modify or cancel (since 2 Sep 2024) |
| Tick size | smaller ticks for stocks priced 5–50 baht; new tick table `(รอยืนยัน · ภายนอก: SET circular on tick size)` | previous, larger ticks |

Exact HFT thresholds: the May 2026 consultation proposed more than 50 orders per active minute, end-of-day position under 50%, active on more than 80% of trading days and daily value above 30 million baht, and said SET may adjust them. It also proposed that a broker that cannot get the client registered must suspend the account; this is a consultation proposal, not confirmed in force. Whether the final rule kept these numbers is `(รอยืนยัน · ภายนอก: SET circular "การปรับปรุงมาตรการการซื้อขาย" 2026)`. The OTR figures differ between SET's summary and one news source; the SET summary is used here.

Ceiling and floor, cash balance and Market Surveillance Measure List: look up the live list for each symbol on set.or.th (symbol page → market alerts) before trading; do not quote from memory.

## Steps
1. For each symbol the user trades, note whether it is on the short-sell list and whether a surveillance measure applies today.
2. For a bot or API trader, estimate orders per minute, OTR and daily value from their own logs, and flag when they come near the thresholds; registration is done through the broker.
3. Write the check date beside every rule shown.

## Sources
Checked 2026-12-10 · SET summary of the 8 measures, effective 16 Nov 2026: https://www.set.or.th/th/about/mediacenter/insights/article/795-eight-trading-measures · SET Consultative Paper No. 21 (29 May 2026, past dates and proposed thresholds): https://media.set.or.th/set/Documents/2026/May/No21-ConsultativePaper-Proposed-Revision-Measures-Enhance-Confidence.pdf · hearing result (found, not opened): https://media.set.or.th/set/Documents/2026/Jun/No21-HearingResult-Proposed-Revision-Measures-Enhance-Confidence.pdf
