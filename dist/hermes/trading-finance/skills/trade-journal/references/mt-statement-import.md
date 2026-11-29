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
