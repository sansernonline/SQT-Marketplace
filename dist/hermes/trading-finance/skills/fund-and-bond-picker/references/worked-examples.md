# Worked examples · mutual-fund-picker and bonds-and-deposits

Open when showing the user fee drag over 25 years, or when you need a model of how to split money between deposits and bonds.

## Worked example — fee drag

100,000 baht, 25 years, market return 7%/year before fees.

| Fund | TER | Value after 25 years |
|---|---|---|
| Index fund | 0.3% | 100,000 × 1.067^25 ≈ **506,000** |
| Active fund (matches market before fees) | 1.8% | 100,000 × 1.052^25 ≈ **355,000** |

Difference ≈ 151,000, about 30% of the index outcome, from fees alone.

For the user's own funds run `node money-calc.mjs fee <file.json>` (script in `portfolio`, see its Script path); this table is `../portfolio/scripts/examples/fee.json` (run 2026-10-28: 505,953 / 355,135, gap 150,818). The 7% is an assumed market return, not a forecast.

## Worked example — DCA (ลงทุนสม่ำเสมอ)

Moved to `portfolio` (`references/dca-example.md`).

## Worked example — splitting money between deposits and bonds

1,500,000 baht in one bank's savings account; essential spending 25,000 a month; may need part of it within 2 years.

| Part | Amount | Where | Why |
|---|---|---|---|
| Emergency (6 months) | 150,000 | Savings at main bank | Instant access, protected |
| Short-term | 850,000 | Fixed deposits split over 2 banks (e.g. 500,000 + 350,000) | Every bank under 1 million protected |
| Locked 3+ years | 500,000 | Savings bond 3-year round, or investment-grade corporate bonds split over at least 3 issuers | Higher rate; the bond part is not DPA-protected — the user decides |

Rates are filled in from each bank's and PDMO's page on the day, with the date (ตัวอย่าง: no rate here is a quote).
