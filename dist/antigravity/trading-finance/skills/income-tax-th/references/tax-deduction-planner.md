<!-- merged from skill `tax-deduction-planner` on 2026-11-27 · description was: Use when cutting Thai income tax with deductions -->
# tax-deduction-planner — a year-end plan that cuts Thai income tax, with before / after / saved

General information, not tax advice: for a real return or an unusual case ask a นักบัญชี / tax agent, or call RD 1161.

## Use when

- Planning year-end deductions (insurance, PVD, RMF, ThaiESG, donations, home loan interest) for Thai personal income tax
- Asking how much tax a purchase would save, or which items fit a budget

Not for: filing itself (ภ.ง.ด.90/91, deadlines) and dividends, interest, crypto, foreign income → `tax-basics-th.md` · choosing the fund → `fund-and-bond-picker` · long-term fit → `retirement-and-insurance` · how much cover is needed → `retirement-and-insurance`

## Steps

1. **Fix the tax year.** Planning in October 2026 means tax year 2569, filed Jan–Mar 2570. Money must be paid by **31 December**. Do not use 2568-only items (ThaiESGX May–June window, 9,000 SSO) for 2569. An LTF already switched to ThaiESGX in 2568 still gives an exemption each year 2569–2572 (the part above 300,000, up to 500,000, in equal parts, so at most 50,000 a year); switched value not known → `(รอยืนยัน · ผู้ใช้: LTF value switched in 2568)`. Money paid in 2027 is tax year 2570: run with `--year 2570` and take caps from [`deductions-2570.md`](deductions-2570.md) (ThaiESG drops to 100,000 with an 8-year hold).
2. **Collect income** in one question if missing: yearly salary + bonus (employer's ทวิ 50 estimate or payslips × 12), freelance 40(2), other income, PVD rate, social security deducted, premiums already paid.
3. **Compute tax now** with `node scripts/tax.mjs <file.json> --year <tax year from step 1>` (never by hand): income − expense deduction (50%, max 100,000 for salary) − allowances already locked in = net income → rate table. Caps and rates → [`deductions-2569.md`](deductions-2569.md) (2569) or [`deductions-2570.md`](deductions-2570.md) (2570), never from memory.
4. **Find the marginal rate.** A 1-baht deduction saves the marginal rate of the band the net income falls in. A deduction that crosses into a lower band saves the lower rate on the crossing part (`tax.mjs` prints the rate before and after). If net income is already in the 0% band, stop: more deductions save nothing.
5. **Walk the checklist** (20 items with caps and the question to ask) in [`checklist-and-example.md`](checklist-and-example.md); for each line ask "already have it / can still add / not applicable".
6. **Size the funds last.** Room left: RMF ≤ 30% of income, ThaiESG ≤ 30% and 300,000 (2569) or 100,000 (2570), and PVD + RMF + pension insurance + กอช. ≤ 500,000 combined. When items compete for one budget, use `decision-desk/decision-scoring` command `knapsack` (script path in `decision-desk/decision-scoring`, superuser plugin; fields, example, `value` per block → [`knapsack.md`](knapsack.md)). One block changes the saving of the next, so **after the script gives a set, put it under `buy` and rerun `tax.mjs`** and show that figure, not the sum of the estimates.
7. **Recompute** and show before / after / saved, and the cash the plan locks up (RMF to age 55, ThaiESG 5 years for 2569 buys, 8 years for 2570 buys).
8. **List the paperwork** for January: 50 ทวิ, insurance premium certificates (ask the insurer to send data to RD), fund tax certificates (ask the AMC to send data), home loan interest certificate, e-Donation, ล.ย.03 for parents.

Rules:
- Never buy insurance only for the deduction; `retirement-and-insurance` decides cover.
- Do not buy RMF/ThaiESG past the point where net income drops into a lower band unless the user wants the saving anyway.
- RMF and ThaiESG can lose money.
- Do not count an amount not yet paid; plan "buy by 20 December" to leave settlement days (AMC cut-off before New Year varies).
- Breaking an RMF / ThaiESG / old SSF condition means repaying all tax saved plus surcharge 1.5% per month: say so.
- Tax output is information; the user decides.

## Tax script

```
node scripts/tax.mjs <file.json> [--year 2569|2570] [--json]     # default 2569 · example file: scripts/example.json
node scripts/tax.mjs --self-test
```

Input file shape, keys with a cap check, output fields and where rates live → [`script.md`](script.md). Put other income in `otherIncome`, a purchase plan under `buy`, dividends under `dividends`. A new tax year needs a new `scripts/rates-<year>.json` file from a checked reference and its year added to `YEARS` in `tax.mjs`, never edited from memory.

**Script path:** installed: `ls -d ~/.claude/plugins/cache/*/trading-finance/*/skills/income-tax-th/scripts/tax.mjs | sort -V | tail -1` · in the SQT-Marketplace repo: `plugins/trading-finance/skills/income-tax-th/scripts/tax.mjs` · Node only, no dependencies.

## Output format

- Tax before / after / saved, marginal rate, the purchase list with amounts and deadlines
- "Room left" line: RMF, ThaiESG, 500,000 combined cap
- Documents to collect by January (step 8)
- Any line marked (รอยืนยัน) stays marked

## Check before done

- Every tax figure comes from a `tax.mjs` run in this session (not added up by hand), and the final plan was rerun as one `buy` set.
- The rates file's `checked` date is stated; the tax year in the answer matches `tax_year` in the file the script printed (`rates-2569.json` or `rates-2570.json`).
- Each `คำเตือน` line from the script is either fixed in the input or repeated to the user.
- Room left and the cash locked up are in the answer.

## References

- [`deductions-2569.md`](deductions-2569.md) — open for caps and the rate table, tax year 2569 (income 2026)
- [`deductions-2570.md`](deductions-2570.md) — open for tax year 2570 (money paid in 2027)
- [`checklist-and-example.md`](checklist-and-example.md) — open to walk the 20-item checklist or show a worked before / after example
- [`script.md`](script.md) — open when writing the script's input file or reading its output
- [`knapsack.md`](knapsack.md) — open when several items compete for one budget

## Run as a command

`/trading-finance:income-tax-th [yearly income and what you already have, e.g. "salary 60k/month, PVD 5%, life 20k"]`

Run the `income-tax-th` skill: **the user's request**

- No income given → ask for yearly salary/bonus, other income, PVD rate, and premiums already paid, in one question
- Show tax before / after / saved, the marginal rate, and the purchase list with deadlines
- For dividends, interest or crypto in the same return, use `tax-basics-th.md`; for choosing the RMF or ThaiESG fund, use `fund-and-bond-picker`
