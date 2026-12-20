# Rule status and check dates — the standard field for every Thai law, tax or fee fact

> General information, not legal advice. This file defines a format; it states no law.

## The field
Write it on the same line as the fact, or as the last column of a table:

```
สถานะ: ใช้แล้ว | ผ่านแล้ว รอมีผล | ร่าง | ข้อเสนอ · ตรวจ YYYY-MM-DD · หมดอายุ YYYY-MM-DD (if any) · แหล่ง: <official link>
```

| Status | Means | How to say it to the user |
|---|---|---|
| ใช้แล้ว (in force) | Published in the Royal Gazette (ราชกิจจานุเบกษา) or announced by the agency and in effect | State it as the current rule, with the check date |
| ผ่านแล้ว รอมีผล (passed, not yet in effect) | Passed or published, with a start date still ahead | "มีผลวันที่ …" — say what to prepare before that date |
| ร่าง (draft) | A draft Act, regulation or announcement exists but is not in force | "ยังเป็นร่าง ยังไม่มีผล" — never use it to decide what to do today |
| ข้อเสนอ (proposal) | Only a policy idea, a cabinet approval in principle, or news | "เป็นแค่ข้อเสนอ" — mention only when asked |

- Dates use the Common Era (ค.ศ.) in the field; keep the Buddhist Era (พ.ศ.) only inside a law's name.
- The source is the agency page or the Gazette. A news or law-firm page is fine as a lead, but the fact then carries `(รอยืนยัน · ภายนอก: <agency>)` until the agency page is opened.
- When two sources conflict, write both and the date of each, mark `(รอยืนยัน)`, and name the agency that settles it. Example from the gap report: PwC Tax Summaries still used pre-2024 wording on foreign income while the Revenue Department orders Por. 161/2566 and 162/2566 changed it (report "ช่องว่างชุดปลั๊กอิน SQT Marketplace", item 8, 2026-12-09).

## Examples (as found in the gap report 2026-12-09, not re-checked here)

| Fact | Status | Expires | Source type |
|---|---|---|---|
| Exemption for foreign income remitted in the same or next year | ร่าง | — | Thailawonline · PwC (รอยืนยัน · ภายนอก: กรมสรรพากร; not on the [RD public hearing page](https://rd.go.th/68878.html) viewed 2026-12-09) |
| Platform fee (GP) reduction for shops with e-commerce registration | ใช้แล้ว | 2027-05-31 | news: PPTV, Nation (รอยืนยัน · ภายนอก: กรมพัฒนาธุรกิจการค้า) |
| Transfer and mortgage fee cut to 0.01% for homes up to 7 million baht | ใช้แล้ว (Interior Ministry announcement, Royal Gazette เล่ม 143 ตอนพิเศษ 161 ง, 1 Jul 2026) | 2027-06-30 | [Royal Gazette 120346](https://ratchakitcha.soc.go.th/documents/120346.pdf) (houses; condos 120347 not opened) · same source as `trading-finance:budget-and-debt` `home-buying.md` |

## Warning when a fact expires
1. **In the repo:** a fact with an end date gets a row in `scripts/check/expiry.json` (fields `date`, `file`, `what`, `quote`). `validate-marketplace.mjs` warns 30 days before the date and after it, and fails when the file named is gone (read from the file's `_about`, 2026-12-09). Adding a row is a wiring change for the lead, not for a skill author working alone.
2. **A value many files repeat** (a rate, a wage cap) goes in `scripts/check/facts.json` with `checked`, so the validator points at every file to update.
3. **At answer time:** if today is past `หมดอายุ`, or `ตรวจ` is more than 6 months old, open the official page before quoting. If you cannot, quote with `(ตรวจล่าสุด <date> · รอยืนยัน)`.
4. Do not store prices or fees a company sets, or values announced per period; write the page to open instead (rule from `skill-authoring` step 4).
