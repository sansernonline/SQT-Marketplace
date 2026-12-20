---
name: pdpa-compliance
description: Use when software stores personal data in Thailand
---

# PDPA — personal data

> **The one rule:** data you never collect cannot leak, needs no care and never has to be deleted.
> The first question is always "do we need to collect it?", not "how do we keep it safe?"

> Caution: this is guidance for people who build systems. **It is not legal advice.**
> Anything with legal effect must be decided by a legal adviser.

## When to use this skill

- The system stores names, phone numbers, emails, addresses, ID card numbers, photos or other data that identifies a person
- A customer or the legal team asks about PDPA compliance
- You must build a consent page, or a page where users request deletion of their data
- You will send data to an outside service provider

## When **not** to use it

| Task | Use this instead |
|---|---|
| A trail of who did what to the data | `web-service-essentials` |
| Tables and column-level encryption | `database-design` |
| Authentication and permissions | `web-service-essentials` |
| Masking data in logs | `errors-and-logs` |
| Where to keep keys | `web-service-essentials` |
| Consent forms, privacy notices and a company's PDPA documents (not a software system) | (if plugin `e-commerce` is installed) `e-commerce:pdpa-workflow`; if it is not, use item 3 of this skill as the outline |

## 1 · Make the inventory first

**Without this inventory you cannot answer "where is my data?"**

Columns and example rows: [`references/inventory-example.md`](references/inventory-example.md).

**List every place that really holds data**: main database · backups · logs · analytics systems ·
file storage · spreadsheets the team keeps by hand · mobile apps (Android Auto Backup and files exported through the share sheet)

## 2 · Legal basis — not everything needs consent

| Basis | Use when | Example |
|---|---|---|
| **Contract** | Needed to provide the agreed service | Delivery address |
| **Legal obligation** | The law requires you to keep it | Tax documents |
| **Legitimate interest** | Necessary, and does not harm rights excessively | Security logs · fraud prevention |
| **Consent** | No other basis works | Marketing · behavior-tracking cookies |

> **Consent is the weakest basis because it can be withdrawn at any time.**
> If you ask consent for the delivery address and the person withdraws, the system cannot ship.
> **The delivery address uses the contract basis**, not consent.
>
> A button labeled "accept all" that blocks use of the service unless pressed does not count as freely given consent.

## 3 · Consent that works in practice

| Required | Details |
|---|---|
| **Separate by purpose** | Email marketing · behavior tracking · sharing with partners — separate checkboxes |
| Not pre-ticked | It must be the user's own action |
| Text an ordinary person can understand | Not a 500-word legal paragraph |
| **Recorded** | Who · for what · when · which text version · through which channel |
| Withdrawing is as easy as giving | If it takes 1 click to give, it must take 1 click to withdraw |
| Withdrawal takes real effect | **Code must actually stop using that data**, not just store the flag |

Required table: `consent` — `user_id` · `purpose` · `granted` · `granted_at` · `withdrawn_at` ·
`policy_version` · `source` · `ip`
**Keep it as history, never overwrite.** You must be able to prove later what the person agreed to at that time.

## 4 · Data subject rights

The system must be **able to do these for real**, not wait for manual work each time. In general you must respond within 30 days.

What the system must do per right: [`references/data-subject-rights.md`](references/data-subject-rights.md).

> **"Erasure" is the hardest one.** Data sits in the database, backups, logs, analytics systems
> and outside providers. **Design for deletion from day one**, not a hunt afterward.
>
> Soft delete alone **does not count as deletion**. Data the law requires you to keep (such as tax documents)
> may be kept, but you must tell the data subject what you keep and why.

## 5 · Collect only what you need

Techniques (ranges · hashing · column encryption · masking · a separate table): [`references/minimization-techniques.md`](references/minimization-techniques.md).

**Sensitive data has a stricter tier** (section 26), for example race, ethnic origin, political opinion, creed, religion or philosophy, sexual behavior,
criminal record, **health data**, disability, trade union data, genetic data, biometric data, and other data that affects the subject in a similar way.
It may be collected only when truly necessary, and needs stricter measures than usual (พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (Personal Data Protection Act B.E. 2562, 2019) section 26, checked 22 Oct 2026 (B.E. 2569))

**Never use real data on development machines or staging.** Always mask it first (see `cicd-and-release`).

**Do not export a full-data Excel file for someone who needs only the totals.**

## 6 · Retention

- Set it **per data type**, not one value for the whole system
- **Have a real deletion job that runs on a schedule.** A policy with no job running does not exist.
- Logs that contain personal data also have a lifetime (see `errors-and-logs`)
- Data backups need a rotation cycle that makes old data disappear on its own in the end
- Before the first real deletion, show the list of what will be deleted and have a person approve it

## 7 · Outside providers and sending data abroad

Open [`references/processors-and-transfers.md`](references/processors-and-transfers.md) before any data goes to an outside provider or abroad. Analytics and ad trackers count as sending data out — **they need a legal basis**.

## 8 · When data leaks — the first 72 hours

| Order | What to do |
|---|---|
| 1 | **Stop the leak first** — revoke keys, close the channel |
| 2 | Assess the scope — what data, how many people, is it sensitive |
| 3 | Preserve evidence — logs and system state **before** you overwrite anything |
| 4 | Notify the internal owner and the legal adviser at once |
| 5 | **Notify the สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (Personal Data Protection Committee Office) within 72 hours** when the conditions are met |
| 6 | Notify the data subjects when the risk to them is high |
| 7 | Record the incident with `incidents-and-monitoring` |

**Prepare in advance, not when it happens** — who decides to notify · the legal adviser's phone number ·
the notification message template · how to pull the list of affected people

## 10 · Frequently cited sections and regulated sectors

Open [`references/legal-sections.md`](references/legal-sections.md) when someone asks "which section is this?", and before designing for health · finance · telecom (their own regulators add rules).

## References

| When | Open |
|---|---|
| A term (controller · processor · sensitive data) must be explained | [glossary.md](references/glossary.md) |
| The app keeps data on the user's device only (no server, no accounts, sends nothing out) | [device-only-apps.md](references/device-only-apps.md) |
| Filling in the inventory (step 1) | [inventory-example.md](references/inventory-example.md) |
| Choosing how to collect or store less (step 5) | [minimization-techniques.md](references/minimization-techniques.md) |
| Writing an app's privacy notice page · store privacy policy URL, privacy labels or Data safety form · notice changes | [privacy-notice.md](references/privacy-notice.md) |
| Building a rights feature (step 4) | [data-subject-rights.md](references/data-subject-rights.md) |
| Sending data to an outside provider or abroad (step 7) | [processors-and-transfers.md](references/processors-and-transfers.md) |
| Someone asks which section of the Act applies · health, finance or telecom data | [legal-sections.md](references/legal-sections.md) |
| Marketing messages · exported files · deletion jobs · after a leak: which other skill | [related-skills.md](references/related-skills.md) |
