# PDPA basics — the principles every branch uses

> General information, not legal advice. For a real breach or a complaint, ask the Personal Data Protection Committee office (สคส., PDPC) or a Thai lawyer.

Personal Data Protection Act B.E. 2562 (2019), PDPA. Official English translation: [pdpc.or.th PDF](https://www.pdpc.or.th/wp-content/uploads/2023/12/2_Personal-Data-Protection-Act-2019.pdf). Sections below as checked by `e-commerce:pdpa-workflow` (2026-10-06) and `software-development:pdpa-compliance` (ม.26 checked 2026-10-22); not re-checked in this file · สถานะ: ใช้แล้ว.

## Six principles
1. **Inventory first.** List what personal data you hold, why, where it sits and who sees it. Keep the record of processing (ROPA) — ม.39.
2. **Lawful basis before consent.** Contract, legal duty, legitimate interest and the other bases in ม.24 often fit; ask for consent only when nothing else does.
3. **Consent that is real.** Specific, separate from other terms, and as easy to withdraw as to give; stop processing for that purpose when withdrawn — ม.19.
4. **Sensitive data needs explicit consent** or a named exception: race, religion, health, criminal record, biometrics and the other kinds in ม.26.
5. **Data-subject requests within 30 days** (access, copy, correction, deletion, objection, portability) — ม.30 and the same practice for other rights.
6. **A leak: notify PDPC within 72 hours** of becoming aware unless it is unlikely to risk people's rights; tell affected people without delay when the risk is high — ม.37(4).

## AI systems (memory, logs, RAG)
PDPC issued guidelines on personal data in AI systems: advisory, but PDPC's own reading of the PDPA. They say logs and usage records can be personal data, ask for data minimisation, telling users they talk to AI, an impact assessment before high-risk AI, and deletion-friendly design such as separating data in RAG ([Tilleke & Gibbins](https://www.tilleke.com/insights/thailand-issues-personal-data-protection-guidelines-for-ai-systems), law firm, article 2026-10-14 · guideline issue date not stated, รอยืนยัน · ภายนอก: pdpc.or.th).

## Where the deep work is

| Job | Skill (if installed) |
|---|---|
| Shop paperwork: consent text, breach notice, request reply, vendor check | `e-commerce:pdpa-workflow` |
| Software that stores personal data: schema, retention, deletion, privacy notice | `software-development:pdpa-compliance` |
| Staff data in payroll and HR | `e-commerce:thai-employment` |

Fines and enforcement cases change; do not quote amounts from memory. Open pdpc.or.th, or quote with source and date.
