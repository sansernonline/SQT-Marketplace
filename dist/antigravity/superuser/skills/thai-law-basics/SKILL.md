---
name: thai-law-basics
description: Use when a Thai scam, copyright, trademark, PDPA or tax rule is asked
---

# thai-law-basics — one shared home for Thai law facts that several plugins need

> **General information, not legal advice.** Say so in the answer. For a live case, the user asks the agency named here, or a Thai lawyer (ทนาย) or tax adviser.

## Why this skill exists
The same Thai facts (hotlines, sections of an Act, deadlines) were spread over `e-commerce`, `trading-finance`, `personal-life` and `graphic-design`. When a rule changes, copies drift apart. This skill keeps the cross-plugin basics in one place; branch skills keep their deep workflows and link here.

## Use when
- Someone was just scammed, a shop's bank account is frozen, a customer sent a suspicious slip, or a forex broker must be checked against the Securities and Exchange Commission (SEC, ก.ล.ต.).
- Who owns a design, logo, photo or AI-assisted work; checking a trademark before using a logo or name.
- The Personal Data Protection Act (PDPA) basics that every branch uses.
- "Which skill answers this tax question?"

Not for (go to the branch skill if installed): a full scam check before paying → `trading-finance:scam-check` · PDPA paperwork for a shop → `e-commerce:pdpa-workflow` · PDPA inside software → `software-development:pdpa-compliance` · computing a tax → the skill in [`tax-map`](references/tax-map.md) · a contract or quotation → `e-commerce:thai-business-docs`.

## Steps
1. Pick the part from the table below and open only that file.
2. Quote a hotline, section number or date only with its official link and check date from the file. A fact the file marks `(รอยืนยัน)` stays marked in the answer, with the agency to ask.
3. Read the rule-status field of each fact ([`rule-status`](references/rule-status.md)). Draft (ร่าง) or proposal (ข้อเสนอ) is never presented as current law. A fact past its expiry date or checked more than 6 months ago is re-checked on the official page before you quote it, or quoted with `(ตรวจล่าสุด <date> · รอยืนยัน)`.
4. For an emergency (money just left an account), give the first-hour steps first, in the order of the file, and explanation after.
5. End with one line: general information, not legal advice, and who to ask for this case.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| Just got scammed · shop account frozen · fake slip · is this forex broker legal | [references/scam-response.md](references/scam-response.md) |
| Who owns this design or AI work · can I use this logo or name | [references/ip-basics.md](references/ip-basics.md) |
| Personal data basics: lawful basis, consent, data-subject requests, a leak | [references/pdpa-basics.md](references/pdpa-basics.md) |
| Which plugin or skill handles this tax question | [references/tax-map.md](references/tax-map.md) |
| How to mark a rule as in force, draft or proposal, and warn when it expires | [references/rule-status.md](references/rule-status.md) |

## Check before done
- The answer says "general information, not legal advice" and names who to ask.
- Every hotline, section and date in the answer has an official link with a check date, or `(รอยืนยัน)`. No number comes from memory.
- No draft or proposal is presented as law in force.
- Deep work was handed to the branch skill instead of copied here.

## References
- [`references/sources.md`](references/sources.md) — every source, its type and check date
