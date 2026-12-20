# Student Loan Fund (กยศ. · กองทุนเงินให้กู้ยืมเพื่อการศึกษา) — repayment, penalty, payroll deduction, restructuring

General information, not legal advice. The fund's own record is the truth: the user checks the balance and status in the กยศ. Connect app or studentloan.or.th before any plan. For a lawsuit or enforcement, ask a lawyer (สภาทนายความ legal aid) or the fund (call centre 0 2016 4888, รอยืนยัน · agent: confirm on studentloan.or.th).

> **One rule:** start from the balance and status the fund shows today, then pick the schedule or restructuring that the user's budget can keep every month, because missed payments end the benefits of a restructuring.

## Use when
- "กยศ. ต้องจ่ายเมื่อไหร่" · "ผ่อนเดือนละเท่าไหร่" · "โดนหักเงินเดือน" · "ค้างจ่าย กยศ." · "ผู้ค้ำโดนฟ้อง"
- Not for: other debts or which debt to pay first → `debt-payoff.md` (a กยศ. loan at 1% usually comes last in the avalanche order)

## Facts (official sources in [`sources.md`](sources.md), checked 2026-12-02)

| Topic | Rule |
|---|---|
| Law | Student Loan Fund Act B.E. 2560 as amended by Act (No. 2) B.E. 2566, in force 20 Mar 2023 (รอยืนยัน · agent: open the Royal Gazette text) |
| Grace period | 2 years after graduating or leaving school |
| First payment | Principal only, no interest, by the first 5 July after the 2-year grace period |
| Interest | 1% a year on the remaining principal, from that first 5 July |
| Term | Finish within 15 years from the end of the grace period |
| Schedules (contracts from academic year 2566) | Monthly · quarterly · yearly equal · yearly step-up; no choice = yearly step-up. Monthly and quarterly due the 5th; yearly due 5 July |
| Step-up principal per year | 1.5 · 2.5 · 3 · 3.5 · 4 · 4.5 · 5 · 6 · 7 · 8 · 9 · 10 · 11 · 12 · 13 % of principal (years 1–15) |
| Minimum monthly (15 years, 1%) | 100,000 → 600 · 200,000 → 1,200 · 300,000 → 1,800 · 500,000 → 3,000 baht |
| Late penalty (เบี้ยปรับ) | At most 0.5% a year since the 2023 amendment (Thansettakij 20 Mar 2566, opened 2026-12-07). Before it the interest cap was 7.5% a year and the penalty up to 1.5% a month (old penalty from a search snippet only, รอยืนยัน) |
| Payment order | Principal due → interest → penalty; the fund recalculated old accounts this way |
| Early payment | Allowed, no extra interest (รอยืนยัน · agent: same blocked FAQ page) |
| Guarantor | Not required for new loans under the 2023 Act (รอยืนยัน · agent: Act text on ratchakitcha); on old contracts the guarantor is released once the borrower signs a restructuring contract |

Older contracts (before academic year 2566) can have a different schedule; read the user's own contract or the app. Run a payment check with `node scripts/refinance.mjs pmt <balance> 1 <months>` (200,000 over 180 months gives 1,197 baht, matching the fund's 1,200 minimum).

## Payroll deduction (หักเงินเดือนผ่านนายจ้าง)

- The employer must deduct and remit once the fund notifies it in writing; the employer sees the list and amounts in the fund's e-PaySLF system from the 5th of each month.
- An employer that does not deduct or remits late pays the missing amount plus 2% a month (รอยืนยัน · agent: FAQ page blocked; figure from its search snippet).
- The employer may raise the deduction, not lower it, except when the salary is too small. To change the amount the borrower contacts the fund, not HR.
- Paid off but still deducted: show the payoff proof to the employer; overpaid money is refunded by the fund.
- A deduction that rose after the 2023 recalculation: check the new balance in กยศ. Connect before disputing.

## When you cannot pay

| Situation | What to do |
|---|---|
| Behind, sued, judged or under enforcement | Restructuring contract (สัญญาปรับโครงสร้างหนี้): equal monthly payments due the 5th, up to 15 years, borrower at most 65 at the last payment, penalty discount 100% when completed, guarantor released on signing. Open to every group from pre-lawsuit to enforced. Sign on studentloan.or.th (เป๋าตัง or ThaiD identity) or at a fund office |
| Restructured, then missing payments | 6 missed instalments in total, in a row or not, end the restructuring at once and the waived penalty comes back; with fewer than 6 instalments left, 1 miss is enough (Thai PBS 16 Jul 2569, opened 2026-12-07) |
| One-off relief offers (principal cut, penalty waiver for paying in full) | These are time-limited campaigns; check the fund's news page for one in force today, never quote an old one |
| Guarantor being chased | The fastest release is the borrower signing a restructuring contract; the guarantor can also pay and later claim from the borrower (ยังไม่ได้ตรวจ · ask a lawyer) |

Payment plan in the budget: put the กยศ. payment in the fixed-debt line of `personal-budget.md`. A "clear your กยศ. debt" agent asking a fee is a red flag → `scam-check` skill.

## Template (ตัวอย่าง, Thai, for the user to send to HR)

> เรียน ฝ่ายบุคคล
> ดิฉัน/ผม (ชื่อ) รหัสพนักงาน (เลข) ได้ชำระหนี้ กยศ. ปิดบัญชีแล้วเมื่อวันที่ (วันที่) แนบหลักฐานการชำระมาด้วย ขอให้หยุดหักเงินเดือนตั้งแต่งวด (เดือน) เป็นต้นไป
> ขอบคุณค่ะ/ครับ

## Check before done
- Balance and status taken from กยศ. Connect or the fund, dated
- Schedule matches the user's contract year, not a generic one
- Restructuring rules quoted with the 6-missed-instalment limit and the age-65 cap
- Any relief campaign checked live on studentloan.or.th, with its end date
