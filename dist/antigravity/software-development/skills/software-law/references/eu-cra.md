# EU Cyber Resilience Act (CRA) — vulnerability reporting and deadlines

Use when: software or a device with software is sold or made available in the European Union (EU) · a customer in the EU asks about CRA · an actively exploited vulnerability is found in a product we sell there.

First decide whether it applies. If nothing we make is placed on the EU market, the CRA does not bind us; write that as the answer, with the facts it rests on.

## 1 · Rules and dates

| Rule | Law | Status |
|---|---|---|
| The CRA is Regulation (EU) 2024/2847 on horizontal cybersecurity requirements for products with digital elements | [EUR-Lex 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj) | ใช้แล้ว · ตรวจ 2026-12-09 |
| Manufacturers must report from **11 September 2026**, when ENISA's Single Reporting Platform became operational; open-source software stewards from **11 December 2027** | Art. 14 (manufacturers) · Art. 24(3) and 71(2) (stewards and timing) | ใช้แล้ว (manufacturers) · ผ่านแล้ว รอมีผล 2027-12-11 (stewards) · [European Commission, CRA reporting](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) (page updated 23 Nov 2026) · ตรวจ 2026-12-09 |
| Actively exploited vulnerability: **early warning within 24 hours** of becoming aware · **notification within 72 hours** · **final report no later than 14 days** after a fix or mitigation is available | Art. 14 | ใช้แล้ว · same page · ตรวจ 2026-12-09 |
| Severe incident affecting the product's security: 24-hour early warning · 72-hour notification · **final report within one month** of the notification | Art. 14 | ใช้แล้ว · same page · ตรวจ 2026-12-09 |
| Reports go through ENISA's Single Reporting Platform to the CSIRT (computer security incident response team) where the manufacturer has its main establishment, which shares them with the other countries where the product is sold | Art. 16 | ใช้แล้ว · same page · ตรวจ 2026-12-09 |
| The remaining CRA duties (secure by design, vulnerability handling, CE marking, support period) apply later | Art. 71(2) | ผ่านแล้ว รอมีผล **2027-12-11** · [Commission CRA reporting page](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) · ตรวจ 2026-12-09 |
| A manufacturer with no main establishment in the EU reports to the coordinator CSIRT of the Member State, in this order: where its authorised representative handles most of its products · where the importer placing most of its products is established · where the distributor making most of them available is established · where most users are | Art. 14(7) | ใช้แล้ว · [EUR-Lex 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng) · ตรวจ 2026-12-09 |
| Importer = a person established in the EU who places on the market a product carrying the name or trademark of a non-EU person; distributor = anyone else in the supply chain who makes it available without changing its properties. Duties: authorised representatives Art. 18 · importers Art. 19 (tell the manufacturer of a vulnerability without undue delay; tell market surveillance authorities immediately if there is a significant cybersecurity risk) · distributors Art. 20 · an importer or distributor that sells under its own name or substantially modifies the product takes on manufacturer duties, Art. 21. Scope: products with digital elements with a data connection to a device or network, Art. 2(1) | Art. 2(1) · 3(16), 3(17) · 18–21 | ใช้แล้ว · [EUR-Lex 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng) · ตรวจ 2026-12-09 |

## 2 · What to set up before the first report is due
1. A list of products sold in the EU, each with its owner and support period.
2. A public way to receive vulnerability reports (`SECURITY.md` with a contact and a disclosure policy).
3. A clock: "became aware" starts the 24 hours, so the on-call person logs the time a report is confirmed as actively exploited.
4. A short runbook with three templates (24 h early warning · 72 h notification · final report) and who signs each. Incident handling itself follows `incidents-and-monitoring`; security triage follows `security-gate`.
5. Access to ENISA's Single Reporting Platform tested before it is needed `(รอยืนยัน · how a non-EU manufacturer registers)`.

Filing a report with a regulator is an outward, irreversible step: the owner approves each one (`รออนุมัติ`).
