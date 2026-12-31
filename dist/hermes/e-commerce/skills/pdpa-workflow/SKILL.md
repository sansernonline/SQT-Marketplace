---
name: pdpa-workflow
description: Use when a Thai SME handles PDPA paperwork
argument-hint: <consent|breach|request|vendor> [details]
---

# Personal Data Protection Act (PDPA) Workflow for Thai SMEs

พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 turned into paperwork a small company can actually run. This is general information, not legal advice. Disputes, regulator letters and cross-border transfers go to a lawyer (ทนายความ) or a data protection officer (DPO, เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล). Works on its own; if installed, `pdpa-compliance` (software-development) covers designing systems that hold personal data.

## 1. Deadlines that matter

| Duty | Deadline | Section |
|---|---|---|
| Notify the Personal Data Protection Committee (PDPC) office (สคส.) of a personal-data breach | **within 72 hours** of becoming aware, unless the breach is unlikely to risk people's rights | ม.37(4) |
| Notify affected people | without delay, when the risk is high, with remedies | ม.37(4) |
| Answer a data-subject request (access, copy, correction, deletion, objection, portability) | **within 30 days** of receiving it | ม.30 (and same practice for other rights) |
| Withdraw consent | as easy as giving it; stop processing for that purpose | ม.19 |
| Keep the record of processing (ROPA) | continuously; show the regulator on request | ม.39 |

## 2. Lawful basis before consent

Consent is the weakest basis — it can be withdrawn. Pick the basis first (ม.24); ask for consent only when nothing else fits.

| Data use | Usual basis | Consent needed? |
|---|---|---|
| Deliver an order, payroll, employment file | contract (สัญญา) | no |
| Tax invoices, SSO, WHT records | legal obligation (หน้าที่ตามกฎหมาย) | no |
| CCTV for security | legitimate interest (ประโยชน์โดยชอบด้วยกฎหมาย) + sign at entrance | no |
| Marketing broadcasts, newsletters | consent | **yes**, separate tick, not pre-ticked |
| Health data (sick certificates), religion, biometrics (face scan time clock), criminal records | sensitive data — ม.26 | **explicit consent** unless a ม.26 exception applies (e.g. employment law duties, รอยืนยัน case by case) |
| Minors (under 20) | consent of the person with parental power (ผู้ใช้อำนาจปกครอง) unless the minor may act alone under the Civil and Commercial Code; under 10 → always the parent (ม.20) | yes |

## 3. Workflows

### A. Inventory and ROPA (once, then review yearly)
1. List every collection point: website forms, LINE OA, POS, CCTV, HR files, job applications, delivery labels.
2. For each: data items, purpose, basis, who can access, where stored, vendors, retention, deletion method.
3. Write it into the ROPA template ([references/pdpa-templates.md](references/pdpa-templates.md)).
4. Small businesses may be partly exempt from keeping a ROPA under a PDPC announcement — not if they handle sensitive data or high-risk processing (รอยืนยัน the current conditions); keeping one anyway is cheap.
5. PDPC published a **draft** ROPA practice guideline on 7 July 2569 (reported by tilleke.com; checked 2026-10-22). It is a draft, not yet in force (รอยืนยัน the final text on pdpc.or.th) — if it is adopted, align the template's columns with it.

### B. Privacy notice and consent
1. Privacy notice (ประกาศความเป็นส่วนตัว) at every collection point — what, why, basis, retention, rights, contact.
2. Consent form only for consent-based purposes, 1 tick per purpose, version and timestamp stored.
3. Withdrawal channel (LINE keyword, email) that works the same day.

### C. Data-subject request (DSR)
Follow the 7 steps in [`references/data-subject-requests.md`](references/data-subject-requests.md): log · verify identity · acknowledge · search every system · decide per item · reply in writing by day 30 · forward if we only process for someone else.
- Verify identity in proportion to the risk: matching the LINE account, phone or order is enough for most requests; checks so heavy they stop a real person are a refusal in disguise.
- Acknowledge within a few days. Write every refusal with its reason and the law relied on, and keep it with the ROPA (the Act requires refusals to be recorded).

### D. Breach response (clock starts when you become aware)
| Hour | Action |
|---|---|
| 0–4 | contain (reset passwords, revoke links, isolate device); start the incident log |
| 4–24 | scope: what data, how many people, sensitive?, likely harm; fix the cause as soon as it is known, and never hold the notice for the fix |
| 24–48 | decide: if there is a risk to people's rights, notify สคส.; if the risk is high, notify the people too |
| ≤ 72 | file the notification with สคส. (form and email address: [`references/breach-runbook.md`](references/breach-runbook.md)); if late, file anyway and explain the delay |
| after | prove the cause is closed; update ROPA and vendor terms |

Even breaches you decide not to report go in the incident log with the reason.

### E. Vendor check (before sharing data)
Before sharing data, follow [`references/vendor-check.md`](references/vendor-check.md): what to ask the vendor, and what its data processing agreement must say. The vendor must tell us of a breach fast enough for our 72-hour clock (section 1).

## Rules

- General information, not legal advice; incidents with legal exposure go to a Thai lawyer.
- Collect the minimum; delete on schedule — data you do not hold cannot leak.
- Do not copy national ID cards unless a law requires it; if needed, write the purpose on the copy.
- Penalties include administrative fines up to millions of baht and criminal penalties for some offences (ม.79–90) — treat deadlines as real.

## Related

- PDPA principles every plugin shares: `superuser:thai-law-basics` part `pdpa-basics`.

`line-oa` (chat logs) · `thai-employment` (health certificates) · `thai-business-docs` (data clauses) · if installed: `pdpa-compliance`, `web-service-essentials` (software-development).

## Run as a command

`/e-commerce:pdpa-workflow <consent|breach|request|vendor> [details]`

Run `pdpa-workflow` with the `compliance-helper` agent for: **$ARGUMENTS**

## References

| When | Open |
|---|---|
| Re-checking the deadlines in section 1 | [sources.md](references/sources.md) |
| Writing the ROPA, consent form, DSR reply or breach notice | [pdpa-templates.md](references/pdpa-templates.md) |
| Handling a data-subject request (workflow C) | [data-subject-requests.md](references/data-subject-requests.md) |
| Sharing data with a vendor or reading its agreement (workflow E) | [vendor-check.md](references/vendor-check.md) |
| Showing the breach clock on a real case | [worked-example.md](references/worked-example.md) |
| A shop's customer data leaked, or signing a DPA with a courier, chat tool or booking vendor | [breach-runbook.md](references/breach-runbook.md) |
