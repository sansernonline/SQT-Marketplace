# Thai government services map — which app or office for which errand

Use when the user asks "can I do this online?", "which app do I need?", or "where do I go for X?". This map points to the right channel; the steps for each errand live in the file named in the last column.

General information, not legal advice. Apps change their menus often: before telling the user "do it in the app", open the agency page in the Sources column. If it does not confirm the service, write `(รอยืนยัน · ภายนอก: <agency> page)` and give the office as the safe route.

## The three apps

| App | What it is | Use it for | Do not use it for |
|---|---|---|---|
| **ThaID** (ไทยดี, กรมการปกครอง · DOPA) | Digital ID. Proves who you are to other services | Log in to other agencies' systems; DOPA's own registration services on the BORA web portal | Payments. It is a key, not a wallet |
| **ทางรัฐ** (Thang Rat) | One front door that gathers many agencies' services | Look up rights and status in one place; register for some state relief rounds (see `home-upkeep/references/flood-prep.md`) | Anything the agency's own page says must be done in person |
| **เป๋าตัง** (Pao Tang, Krungthai Bank) | Wallet plus state programme front end | Confirm or check state welfare card (บัตรสวัสดิการแห่งรัฐ) rights; e-KYC for state programmes; receive programme money | Proving identity to agencies that ask for ThaID |

Facts checked 2026-12-10:
- ThaID: DOPA lists 52 services that accept ThaID login, among them the Revenue Department e-Filing, Social Security Office, Department of Land Transport (vehicle plate booking, Smart Queue), Department of Lands (LandsMaps), Department for the Empowerment of Persons with Disabilities, Student Loan Fund, OCPB (consumer complaints) and the Administrative Court e-Litigation — page "ข้อมูลล่าสุดเมื่อ 6 ตุลาคม 2568" (bora.dopa.go.th/thaid_authen_services/).
- ThaID registers one phone at a time; a new phone cancels the old one (DOPA Digital ID guide, bora.dopa.go.th, opened via search 2026-12-10). Self-registration by photo of card and face, or at a registration office.
- ทางรัฐ sign-up: with the ID card, with ThaID, or at a service point when the card scan fails (news reports only, agency page not opened · รอยืนยัน · ภายนอก: dga.or.th page for ทางรัฐ).
- เป๋าตัง: the state welfare card round 2569 lets existing holders confirm rights through เป๋าตัง, ทางรัฐ, the programme website, Krungthai ATMs or state banks (prd.go.th notices, 2569). Deadlines differ between notices · check welfare.mof.go.th before quoting a date (รอยืนยัน).

## Errand → channel

| Errand | First channel | If the app fails or the case is unusual | Steps in |
|---|---|---|---|
| Move house registration (ย้ายทะเบียนบ้าน) | District office | ThaID self-move on BORA portal: not confirmed (รอยืนยัน · ภายนอก: bora.dopa.go.th) | `home-upkeep/references/moving-house.md` |
| New or lost ID card, birth, death, marriage, name change | District office (สำนักงานเขต · ที่ว่าการอำเภอ) | — | `references/life-event-update-list.md` · `references/civil-paperwork.md` |
| Income tax return | Revenue Department e-Filing (ThaID login accepted) | Revenue office | `trading-finance:income-tax-th` if installed |
| Social security status, contributions, claims | SSO e-service (ThaID login accepted) · hotline 1506 | SSO area office | `family-care/references/benefits-navigator.md` |
| บัตรทอง unit, health scheme | สปสช. app or 1330 | Unit or สปสช. office | `health-admin/references/health-scheme-rights.md` |
| Elderly, disability, child grants | Local office (อปท. · เขต in Bangkok) | — | `family-care/references/benefits-navigator.md` |
| State welfare card (บัตรสวัสดิการแห่งรัฐ) | เป๋าตัง or ทางรัฐ | State bank branch | this file, "The three apps" |
| Vehicle tax, plate booking, licence queue | DLT apps and web (ThaID login accepted for some) | DLT office | `home-upkeep/references/vehicle-care.md` |
| Land parcel lookup | LandsMaps (ThaID login accepted) | Land office | `home-upkeep/references/home-owner-paperwork.md` |
| Complaint about an agency or official | 1111 · 1567 | — | `references/civil-paperwork.md` §3 |
| Consumer dispute | OCPB 1166 / complaint.ocpb.go.th | — | `references/legal-help-prep.md` §6 |

## How to answer

1. Name the errand and the person it is for (self, a parent, a child).
2. Give the first channel from the table, then the fallback.
3. If someone else goes in person, add a power of attorney (`references/civil-paperwork.md` §2).
4. Warn once: government agencies do not send links by SMS or LINE asking for a login or OTP. A message like that is a scam → `trading-finance:scam-check` if installed, or `digital-hygiene`.

## Sources

- [ระบบบริการที่ยืนยันด้วย ThaID](https://www.bora.dopa.go.th/thaid_authen_services/) · opened 2026-12-10 (page dated 6 Oct 2568)
- [ระบบ Digital ID ของกรมการปกครองในแอป ThaID](https://www.bora.dopa.go.th/app-thaid/) · seen in search 2026-12-10
- [ประชาสัมพันธ์ยืนยันสิทธิบัตรสวัสดิการแห่งรัฐ ปี 2569](https://thainews.prd.go.th/thainews/news/view/2075560/?bid=1) · seen in search 2026-12-10
- [Krungthai: ผูกบัญชีกับเป๋าตัง](https://krungthai.com/th/content/personal/paotang/how-to-bind-account) · seen in search 2026-12-10
