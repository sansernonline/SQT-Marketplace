# Valuation methods beyond P/E

Use when the user asks what a stock is "worth", wants a fair-value range, or asks about P/BV, EV/EBITDA, DCF or the dividend discount model. Every input still comes from the filed statement with its date (SKILL.md one rule). The output is a **range with its assumptions**, never a buy, sell or "cheap/expensive" call.

Contents: 1 Pick the method · 2 Multiples · 3 Dividend discount model · 4 Simple DCF · 5 Margin of safety · 6 Check before sending

The 3 families follow CFA Institute's reading "Equity Valuation: Concepts and Basic Tools": present-value models (dividends, free cash flow), multiples, and asset-based models (viewed 2026-11-29).

## 1 · Pick the method

| Company type | Lead method | Cross-check | Weak when |
|---|---|---|---|
| Steady profit, any sector | P/E against its own history and named peers | EV/EBITDA | profit has one-off items (use core EPS from the script) |
| Banks, insurers, property holders | P/BV, read with ROE | dividend discount | book values are stale or bad loans are under-reserved |
| Capital-heavy, debt-heavy (energy, utilities, telecom) | EV/EBITDA | simple DCF | large capex hides behind EBITDA |
| Mature payer with a stable payout | dividend discount model (DDM) | P/E | payout is above 100% or cut often |
| Growing, cash flow can be forecast | simple DCF | EV/EBITDA | the forecast is a guess; small input changes swing the value |
| Holding company, land bank | asset-based (sum of parts) | P/BV | asset values are not market prices |
| Loss-making | none of the profit methods; P/E does not apply | price to sales, with care | — |

Use 2 methods. If they disagree a lot, say so and show both; do not average them away.

## 2 · Multiples

| Multiple | Formula | Read it as |
|---|---|---|
| P/E | price ÷ EPS (12 months, owners of the parent) | already in SKILL.md; compare only with own history and named peers |
| P/BV | price ÷ book value per share | for a bank, a higher ROE supports a higher P/BV. One textbook link: justified P/BV = (ROE − g) ÷ (r − g), where g is long-run growth and r the return the user requires |
| EV/EBITDA | enterprise value ÷ EBITDA | EV = market value of shares + interest-bearing debt + non-controlling interests − cash. Compares companies with different debt levels |
| Price to sales | price ÷ revenue per share | only for loss-makers; says nothing about margin |

`ตัวอย่าง` EV/EBITDA: price 20 baht × 100 million shares = market value 2,000 million baht. Debt 600 million, cash 200 million → EV = 2,400 million. EBITDA (12 months) 300 million → **EV/EBITDA = 8.0 times**. Compare with the same company's past and with peers the user names, with dates.

## 3 · Dividend discount model (Gordon constant growth)

```
value per share = D1 ÷ (r − g)
D1 = next year's dividend = last 12 months' dividend × (1 + g)
```

- r = return the user requires (their choice; write it down). g = long-run dividend growth; it must be below r and should not exceed long-run growth of the economy.
- Use when the payout is stable and below 100% of EPS. If the company is growing fast now and will slow later, use 2 stages: present value of dividends in the fast years, plus a terminal value from the formula above at the end of them (CFA reading, viewed 2026-11-29).

`ตัวอย่าง` dividend last 12 months 1.00 baht, g = 3%, r = 9% → D1 = 1.03 → value = 1.03 ÷ 0.06 = **17.17 baht**. At r = 8% it is 20.60; at r = 10% it is 14.71. One point of r moves the answer by about 14–20%: that spread is the honest answer, not 17.17 alone.

## 4 · Simple DCF (discounted cash flow)

```
free cash flow to the firm (FCFF) = after-tax operating income − (capex − depreciation) − change in working capital
firm value (one stage)            = FCFF next year ÷ (WACC − g)
equity value                      = firm value − debt + cash − non-controlling interests
value per share                   = equity value ÷ shares
```

FCFF definition from Aswath Damodaran's "25 Questions on DCF Valuation" (NYU Stern, viewed 2026-11-29). WACC (weighted average cost of capital) blends the cost of debt and of equity; the user picks it and writes the inputs down.

`ตัวอย่าง` FCFF next year 100 million baht, g = 3%, WACC = 9% → firm value = 100 ÷ 0.06 = 1,666.7 million. Debt 600, cash 200 → equity = 1,266.7 million ÷ 100 million shares = **12.67 baht**.

- Take capex, depreciation and working capital from the cash flow statement, 12 months, same period as the profit.
- A one-stage DCF suits a mature company only. For growth, forecast 5 years of FCFF, discount each year, then add a terminal value; show the forecast table so the user can change it.
- Always show a small table: WACC ± 1 point by g ± 1 point. If the terminal value is most of the total (it often is), say so.

## 5 · Margin of safety

```
margin of safety = (estimated value − price) ÷ estimated value
```

- It is the user's buffer for being wrong about the inputs, not a signal. The size they want is their own rule; this skill sets no default.
- Use the **low end** of the range from sections 3–4 when stating it, and give the price date.
- `ตัวอย่าง` range 14.71–20.60 baht, price 15.00 on the stated date → against the low end the margin is −2%; against the middle (17.17) it is 13%. Show both and let the user judge.

## 6 · Check before sending

- Every input has the statement date and the price date; r, WACC and g are written as the user's assumptions.
- At least 2 methods, or a reason why only 1 fits (section 1 table).
- A range with a sensitivity line, not one number.
- No "undervalued", "ถูก", "แพง", buy or sell wording; the same rule as SKILL.md "Check before sending".
- Bank or insurer: P/BV with ROE, no EV/EBITDA and no D/E.

## Sources

- [CFA Institute · Equity Valuation: Concepts and Basic Tools (refresher reading)](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2025/equity-valuation-concepts-basic-tools) · viewed 2026-11-29
- [Aswath Damodaran, NYU Stern · 25 Questions on DCF Valuation](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/valquestions.htm) · viewed 2026-11-29
- Justified P/BV and EV components are textbook formulas; the CFA reading lists P/BV and EV multiples but the exact formula lines were not visible on the page opened (รอยืนยัน · agent: check against the full CFA reading or Damodaran's multiples notes)
