# Breach runbook for an online shop: the 72 hours, and the vendor contract that makes them possible

Use when: customer data from the shop leaked or may have leaked (order sheet shared by link, LINE OA admin account taken over, courier or chat-tool vendor hacked, laptop lost) · or before signing with a vendor that will hold customer data (courier or fulfilment (3PL), chat tool, booking or CRM system).

General information, not legal advice. The PDPA itself is explained in the shared `superuser:thai-law-basics` skill if installed; this file is the shop's playbook. A regulator letter, a demand from a customer's lawyer, or a breach of sensitive data goes to a Thai lawyer (ทนายความ) or a data protection officer (DPO) the same day.

## Why a small shop cannot skip this

Fines by the Personal Data Protection Committee (PDPC) in 2024–2025, as reported by a law firm (status: decided cases; [DLA Piper, Sep 2025](https://privacymatters.dlapiper.com/2025/09/thailand-pdpa-crackdown-2025-are-you-next-major-fines-and-lessons-from-thailands-latest-enforcement/), from research notes, checked 2026-12-09 · แหล่งเดียว):

- an e-commerce company, ฿7 million (2024)
- a technology retailer, ฿7 million: no DPO, breach not reported (2025)
- a cosmetics company, ฿2.5 million: breach not reported (2025)
- a collectible-toy retailer, ฿500,000, **and its outsourced booking-system vendor ฿3 million**, even though the retailer paid the victims quickly (2025)

The pattern: not reporting costs more than the leak, and the vendor can be fined too.

## The clock

Rule (status: in force): notify the PDPC office (สคส.) without delay and **within 72 hours of becoming aware**, unless the breach is unlikely to risk people's rights; tell the affected people without delay when the risk is high (PDPA ม.37(4), see [SKILL.md](../SKILL.md) section 1). The detailed rules are in the PDPC Notification on Criteria and Procedures for Personal Data Breach Notification B.E. 2565 (2022), Royal Gazette vol. 139 special section 292 ง, 15 Dec 2565 (status: in force; [PDPC copy](https://www.pdpc.or.th/wp-content/uploads/2023/12/announce-15122565.pdf), ตรวจ 2026-12-09; ม.37(4) wording checked in the [PDPA text on pdpc.or.th](https://www.pdpc.or.th/wp-content/uploads/2023/12/1_Personal-Data-Protection-2562.pdf), ตรวจ 2026-12-09). A 2025 PDPC clarification says (status: in force guidance; [DLA Piper, 3 Feb 2025](https://privacymatters.dlapiper.com/2025/02/thailand-pdpcs-clarification-on-personal-data-breach-notification/), law firm, opened 2026-12-09 · แหล่งเดียว for the first, second and fourth points below):

- The 72 hours start when the shop reasonably believes a breach has happened or is likely, after a first check; judged case by case.
- The shop may notify in stages: first what it knows, details later.
- A late notice is still accepted up to 15 days after becoming aware, with a real reason for the delay; the shop asks สคส. to excuse the delay and explains why (official: ข้อ 7 of the 2565 notification, ตรวจ 2026-12-09). Late is better than never.
- Keep every risk assessment and record, even when the shop decides not to notify.

| Hour | Who | Do |
|---|---|---|
| 0 | whoever finds it | tell the owner at once; write the time in the breach log ([pdpa-templates.md](pdpa-templates.md) section 4) |
| 0–4 | owner + admin | contain: change passwords, remove shared links, log out every LINE OA and Seller Center admin, revoke API or app access, call the vendor if the leak is on their side |
| 4–24 | owner | scope: which data (name, phone, address, slip, ID card photo), how many customers, any sensitive data, what harm is likely (scam calls, fraud); fix the cause as soon as it is known and prove it is closed; still open or unknown → say so in the notice, and never hold the notice for the fix |
| 24–48 | owner (+ lawyer if sensitive or large) | decide: risk to people → notify สคส.; high risk → also tell the customers, with what they should do (ignore calls claiming to be the shop, never pay a "refund fee") |
| ≤ 72 | owner files | fill the PDPC breach form (Word or PDF, version 25 Feb 2569) from [pdpc.or.th/17259](https://www.pdpc.or.th/17259/) and email it to saraban@pdpc.or.th (ตรวจ 2026-12-09, status: in force; basis: ประกาศ สคส. เรื่อง ช่องทางอิเล็กทรอนิกส์ในการแจ้งเหตุการละเมิดข้อมูลส่วนบุคคล พ.ศ. 2568 (ฉบับปรับปรุง), https://www.pdpc.or.th/9953/); if facts are missing, file in stages |
| after | owner | update the record of processing (ROPA) and the vendor terms; add to the log why each decision was made |

The agent drafts the notice and the customer message; both go to **รออนุมัติ**. The owner sends them, because the owner answers for what they say.

Shop-specific traps: an order sheet in Google Sheets "anyone with the link" is a leak once the link is posted; a LINE OA admin who left still holding access; ID card photos kept in chat for COD or returns; customer lists sent to a live host or packer by personal LINE.

## The vendor contract (data processing agreement, DPA)

A vendor that holds the shop's customer data for the shop (courier or 3PL, chat or CRM tool, booking system, live-commerce agency, freelance admin) is a processor (ผู้ประมวลผลข้อมูลส่วนบุคคล). The shop stays responsible, and the 2025 toy-retailer case shows the vendor can be fined as well. Check the agreement with [vendor-check.md](vendor-check.md); for a shop the clauses that matter most are:

| Clause | What to ask for |
|---|---|
| Breach notice to the shop | within 24 hours of the vendor knowing, so the shop still has time inside its own 72 (24–48 hours is the floor in `vendor-check.md`) |
| Contact for incidents | a named person and phone, not only a ticket form |
| Data used only for the shop's orders | no use of the shop's customers for the vendor's own marketing |
| Sub-processors | listed; new ones only after notice to the shop |
| Return or delete at the end | with written confirmation and a date |
| Storage country | named; storage abroad needs the cross-border check (lawyer) |
| Help with the shop's breach report and data-subject requests | in writing, at no extra charge or at a stated rate |

A platform (Shopee, Lazada, TikTok Shop) is usually a controller in its own right for the buyer data it holds, not the shop's processor; its terms cannot be negotiated. What the shop can control is the data it copies out of the platform (order exports, address sheets): keep the minimum, delete on schedule.

Small vendors and freelancers often have no DPA. Then send a short written data agreement before giving access, using the clauses above (Thai wording: [pdpa-templates.md](pdpa-templates.md); a lawyer should check it once, then reuse).

## Check before done

- The breach log shows the time the shop became aware, every decision, and why.
- Either a notice to สคส. was filed within 72 hours (or late with a reason), or the log says why the risk was judged unlikely.
- Notices and customer messages sat under รออนุมัติ; the agent sent nothing.
- Every vendor holding customer data has a signed DPA with a breach-notice time shorter than 72 hours.
- Fines and rules quoted carry their link, date checked and status; general information, not legal advice.

## Sources

- [DLA Piper: PDPC clarification on breach notification, 3 Feb 2025](https://privacymatters.dlapiper.com/2025/02/thailand-pdpcs-clarification-on-personal-data-breach-notification/) · opened 2026-12-09 (law firm · แหล่งเดียว)
- [DLA Piper: Thailand PDPA crackdown 2025, Sep 2025](https://privacymatters.dlapiper.com/2025/09/thailand-pdpa-crackdown-2025-are-you-next-major-fines-and-lessons-from-thailands-latest-enforcement/) · from research notes, checked 2026-12-09 (law firm · แหล่งเดียว)
- Official text: [PDPC breach notification B.E. 2565](https://www.pdpc.or.th/wp-content/uploads/2023/12/announce-15122565.pdf) · [PDPA B.E. 2562](https://www.pdpc.or.th/wp-content/uploads/2023/12/1_Personal-Data-Protection-2562.pdf) · filing form and email: https://www.pdpc.or.th/17259/ · ตรวจ 2026-12-09 · in force
