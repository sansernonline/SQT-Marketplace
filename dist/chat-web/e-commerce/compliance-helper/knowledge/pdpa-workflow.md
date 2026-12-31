# skill: pdpa-workflow

Use when a Thai SME handles PDPA paperwork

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


## reference: breach-runbook.md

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


## reference: data-subject-requests.md

# Data-subject request (DSR): the 7 steps

Moved from `SKILL.md` workflow C. The 30-day deadline is in `SKILL.md` section 1.

1. **Log the request (day 0) and name each right asked for.** One message can hold several ("send me my data, then delete it"): handle them in that order, copy first, then delete.
2. **Verify identity in proportion to the risk.** Matching the LINE account, phone or order the person already uses is enough for most requests; ask for a redacted ID card copy only when sending sensitive data or deleting an account. Checks so heavy they stop a real person are a refusal in disguise.
3. **Send a short acknowledgement within a few days**: request received, what we will search, the date the answer will come (inside 30 days).
4. **Search every system and tick it off**, using the ROPA as the list:

| System | Found | Notes |
|---|---|---|
| LINE OA chats | yes / no | |
| Marketplace order data (Shopee, Lazada, TikTok Shop) | yes / no | the platform holds the buyer account; we hold only what we exported |
| Google Sheets, order and customer lists | yes / no | |
| Customer relationship management (CRM) tool or POS | yes / no | |
| Email | yes / no | |
| Courier accounts (labels, COD records) | yes / no | |
| Backups and old exports | yes / no | |

5. **Decide per item**: fulfil, partly, or refuse. Write every refusal with its reason and the law relied on (for example, tax records must be kept 5–7 years, `shop-books` → `references/sme-bookkeeping.md` section 2), and keep that note with the ROPA (the Act requires refusals to be recorded, ม.30 and ม.39, รอยืนยัน the exact paragraph).
6. **Reply in writing by day 30**: what was found, what was done, what was refused and why, and how to complain to สคส.
7. **We only process the data for someone else** (for example, we pack orders for another brand): forward the request to that controller the same day and tell the person who will answer.


## reference: pdpa-templates.md

# PDPA templates

Contents: 1. ROPA · 2. Consent form · 3. DSR log and reply · 4. Breach log and notice to data subjects

## 1. ROPA (บันทึกรายการกิจกรรมการประมวลผล, ม.39 — record of processing activities, Section 39)

The column headings and sample rows below are Thai form wording to copy as written. Column order: activity · data collected · sensitive? · purpose · legal basis (Sections 24/26) · source · who has access · shared with (processor/country) · storage · retention period · deletion/destruction method · security measures.

| # | กิจกรรม | ข้อมูลที่เก็บ | ข้อมูลอ่อนไหว? | วัตถุประสงค์ | ฐานทางกฎหมาย (ม.24/26) | แหล่งที่มา | ผู้เข้าถึง | ส่งต่อให้ (ผู้ประมวลผล/ประเทศ) | ที่จัดเก็บ | ระยะเวลาเก็บ | วิธีลบ/ทำลาย | มาตรการความปลอดภัย |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | เงินเดือน | ชื่อ เลขบัตร บัญชีธนาคาร | ไม่ | จ่ายค่าจ้าง ภาษี ประกันสังคม | สัญญา + หน้าที่ตามกฎหมาย | พนักงาน | HR, บัญชี | ธนาคาร, สรรพากร, สปส. | ระบบเงินเดือน | 10 ปีหลังพ้นสภาพ (รอยืนยัน) | ลบในระบบ, ทำลายกระดาษ | สิทธิ์เฉพาะ HR |
| 2 | LINE OA ลูกค้า | ชื่อ LINE เบอร์ ที่อยู่จัดส่ง ประวัติแชท | ไม่ | ขายและจัดส่ง | สัญญา | ลูกค้า | ฝ่ายขาย | ผู้ให้บริการขนส่ง | LINE, ชีตคำสั่งซื้อ | 1 ปีหลังคำสั่งซื้อล่าสุด | ลบแถว | 2FA |
| 3 | กล้องวงจรปิด | ภาพบุคคล | ไม่ | ความปลอดภัย | ประโยชน์โดยชอบด้วยกฎหมาย | ผู้มาติดต่อ | รปภ., ผู้จัดการ | — | NVR | 30 วัน วนทับ | วนทับอัตโนมัติ | ห้องล็อก |

Plus header (Thai wording): ชื่อผู้ควบคุมข้อมูล, ที่อยู่, ผู้ติดต่อ/DPO, วันที่ปรับปรุงล่าสุด (data controller name, address, contact/DPO, last updated date).

## 2. Consent form (หนังสือให้ความยินยอม)

Output the form below in Thai to the customer, filling the `{…}` fields.

```
หนังสือให้ความยินยอมในการเก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคล   ฉบับที่ {v1.2} วันที่ {…}

{ชื่อบริษัท} ("บริษัท") ขอความยินยอมจากท่านสำหรับวัตถุประสงค์ต่อไปนี้ ท่านเลือกให้หรือไม่ให้ความยินยอมแต่ละข้อได้
และการไม่ให้ความยินยอมไม่มีผลต่อการซื้อสินค้า/บริการของท่าน

[ ] ยินยอม [ ] ไม่ยินยอม  ส่งข่าวสารและโปรโมชันทาง {LINE/อีเมล/SMS}
[ ] ยินยอม [ ] ไม่ยินยอม  {วัตถุประสงค์อื่น เช่น ใช้ภาพถ่ายในสื่อประชาสัมพันธ์}

ข้อมูลที่ใช้: {…}   ระยะเวลาเก็บ: {…}
ท่านถอนความยินยอมได้ทุกเมื่อที่ {ช่องทาง} โดยง่ายเท่ากับการให้ความยินยอม
รายละเอียดเพิ่มเติม: ประกาศความเป็นส่วนตัว {ลิงก์}   ติดต่อ: {อีเมล/โทร}

ลงชื่อ ……………… ({ชื่อ})  วันที่ ………
```

Store: who, which version, which ticks, when, channel. Never pre-tick, never bundle with terms of sale.

## 3. DSR log and reply

DSR = data subject request. Column headings (Thai): number · date received (day 0) · due (+30 days) · requester · right type · identity verified by · outcome · reason if refused · date replied.

| เลขที่ | วันที่รับ (วันที่ 0) | ครบกำหนด (+30 วัน) | ผู้ขอ | ประเภทสิทธิ | ยืนยันตัวตนโดย | ผลการดำเนินการ | เหตุผลถ้าปฏิเสธ | วันที่ตอบ |
|---|---|---|---|---|---|---|---|---|

Reply (send in Thai): "บริษัทได้รับคำขอ {ประเภท} ของท่านเมื่อวันที่ {…} และได้ดำเนินการ {…} แล้วเมื่อวันที่ {…} / ไม่สามารถดำเนินการได้ในส่วน {…} เนื่องจาก {เหตุตามกฎหมาย} ท่านมีสิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล"

## 4. Breach log and notice

Log fields (Thai, in this order: time known · finder · nature of the incident · data affected · number of people · sensitive? · containment · risk assessment (low/some/high) · notified PDPC with time and reference number · notified data subjects with time and channel · root-cause fix): วันเวลาที่ทราบ · ผู้พบ · ลักษณะเหตุ · ข้อมูลที่กระทบ · จำนวนคน · ข้อมูลอ่อนไหว? · การระงับเหตุ · ประเมินความเสี่ยง (ต่ำ/มี/สูง) · แจ้ง สคส. (วันเวลา, เลขอ้างอิง) · แจ้งเจ้าของข้อมูล (วันเวลา, ช่องทาง) · การแก้ไขต้นเหตุ.

Notice to people (send in Thai): "เมื่อวันที่ {…} บริษัทพบเหตุ {…} ซึ่งอาจกระทบข้อมูล {…} ของท่าน บริษัทได้ {มาตรการ} แล้ว บริษัทขออภัยในเหตุที่เกิดขึ้น ขอแนะนำให้ท่าน {เปลี่ยนรหัสผ่าน/ระวังข้อความหลอกลวง} สอบถามได้ที่ {…}" — if scam calls are a risk, add the anti-online-scam hotline **1441** (AOC, 24 hours).


## reference: sources.md

# Sources · pdpa-workflow

Section 1 deadlines:

Last checked 2026-10-06 · Sources: https://www.thansettakij.com/technology/660448 · https://muic.mahidol.ac.th/th/news/siththikaarekhaathuengkh-muulswnbukhkhl-right-to-access-maatraa-30 · official text: https://www.pdpc.or.th

Section C (data-subject request) flow:

The 2-letter flow (acknowledge, then answer) and the system checklist follow Anthropic's dsar-response skill (`anthropics/claude-for-legal` privacy-legal, Apache-2.0, read 2026-11-10), rewritten for Thai sellers; no text copied.

Breach runbook and vendor DPA (`breach-runbook.md`):

Last checked 2026-12-09 · PDPC breach notification B.E. 2565 and the 2025 clarification (stages, late up to 15 days, keep records; status: in force): https://privacymatters.dlapiper.com/2025/02/thailand-pdpcs-clarification-on-personal-data-breach-notification/ (law firm · แหล่งเดียว) · 2024–2025 fines incl. ฿3M on a vendor: https://privacymatters.dlapiper.com/2025/09/thailand-pdpa-crackdown-2025-are-you-next-major-fines-and-lessons-from-thailands-latest-enforcement/ (law firm · แหล่งเดียว) · official text, ตรวจ 2026-12-09 (in force): PDPC breach notification B.E. 2565, Royal Gazette vol. 139 special section 292 ง, 15 Dec 2565, ข้อ 7 = late notice up to 15 days https://www.pdpc.or.th/wp-content/uploads/2023/12/announce-15122565.pdf · filing form + saraban@pdpc.or.th https://www.pdpc.or.th/17259/ · electronic channel notification 2568 https://www.pdpc.or.th/9953/


## reference: vendor-check.md

# Vendor check before sharing data

Moved from `SKILL.md` workflow E. "Section 1" and "section C" mean those parts of `SKILL.md`; section C now lives in [data-subject-requests.md](data-subject-requests.md).

What data, why, where stored (country), sub-processors, security measures, breach history, a data processing agreement (ข้อตกลงการประมวลผลข้อมูล) with breach-notice duty to you within 24–48 hours.

When the vendor sends its own agreement (chatbot, CRM, fulfilment warehouse, ad agency), check that it says:

- the vendor processes the data only on our written instructions and for our purpose
- staff and sub-processors are bound to confidentiality; new sub-processors need our notice or consent
- security measures are named, not just "appropriate"
- the vendor tells us of a breach fast enough for our 72-hour clock (section 1)
- the vendor helps us answer data-subject requests (section C)
- data is returned or deleted when the contract ends, with written confirmation
- the country where data is stored; storage abroad needs the cross-border check (lawyer)

These duties of a processor (ผู้ประมวลผลข้อมูลส่วนบุคคล) come from ม.40 (รอยืนยัน the full list in the Act's text on pdpc.or.th). Clauses that cap the vendor's liability at a token amount or let it use our customers' data for its own purposes go to a lawyer (`thai-business-docs` → `references/doc-contract-th.md` section 6).


## reference: worked-example.md

# Worked example: a clinic sends a patient list to the wrong group

Moved from `SKILL.md`. It shows workflow D (breach response) with the 72-hour clock.

A clinic's LINE OA admin sends a patient list (120 names + phone + diagnosis) to the wrong group at 10:00 Monday.
Health data is sensitive, so the risk is high. Contain: delete the message, ask the group to delete it, log at 10:15. Notify สคส. by **10:00 Thursday**; notify the 120 patients without delay with what happened and a contact. Root cause: too many staff had admin rights. Reduce them and add a 2-person check for files.
