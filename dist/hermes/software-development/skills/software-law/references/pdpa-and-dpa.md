# PDPA inside the system, and the DPA when we process data for a customer

Use when: a system we build or host stores a customer's users' personal data · the customer asks for a data processing agreement (DPA) · a contract needs PDPA clauses.

How to design the system itself (inventory, legal basis, consent, data subject rights, retention, breach handling) is in [`pdpa-compliance`](../../pdpa-compliance/SKILL.md); section numbers are in its [`legal-sections.md`](../../pdpa-compliance/references/legal-sections.md). PDPA basics for a business owner are in `superuser:thai-law-basics`. This file covers only the contract side.

## 1 · Are we controller or processor?

| We… | Role | Status |
|---|---|---|
| Decide why and how the data is used (our own SaaS users, our own shop) | Data controller (ผู้ควบคุมข้อมูลส่วนบุคคล) | ใช้แล้ว · PDPA B.E. 2562 · [PDPC](https://www.pdpc.or.th/) · ตรวจ 2026-12-09 |
| Build or host a system that holds the client's customers' data and act on the client's instructions | Data processor (ผู้ประมวลผลข้อมูลส่วนบุคคล) | ใช้แล้ว · as above |
| Build the system and hand it over, never touching live data | Neither, for that data · say so in the contract | ใช้แล้ว · as above |

## 2 · Duties of a processor, and the agreement

PDPA section 40 says the processor acts only on the controller's instructions (unless they conflict with the law), keeps appropriate security and tells the controller about a breach, and keeps records of processing. A processor that goes beyond the instructions is treated as a controller for that processing. The controller must prepare an agreement with the processor to control what the processor does. — PDPA ม.40 · text checked at [pdpathailand.com ม.40](https://pdpathailand.com/pdpa/content_eng/article40_eng.php) (unofficial English) · official text via [PDPC](https://www.pdpc.or.th/) `(รอยืนยัน · open the Royal Gazette text · ลองเปิด https://www.pdpc.or.th/ และ https://ratchakitcha.soc.go.th/DATA/PDF/2562/A/069/T_0052.PDF 2026-12-09 ไม่ได้)` · ตรวจ 2026-12-09 · ใช้แล้ว

## 3 · Clauses a DPA should hold (when we are the processor)

| Clause | Why |
|---|---|
| Subject, duration, types of data and data subjects, purpose | Defines the instructions we act on (ม.40) |
| We act only on written instructions; we tell the client if an instruction looks unlawful | ม.40 first duty |
| Security measures, listed or linked as an annex | ม.40 second duty |
| Breach notice to the client without delay, with what we know | The client has 72 hours to notify the office (ม.37(4), see `pdpa-compliance`) · our deadline to the client must leave them time, e.g. 24 hours `(ตัวอย่าง)` |
| Sub-processors (cloud, email, SMS, AI API) listed, with notice before adding one | The client must know where data goes, including abroad (ม.28 in `pdpa-compliance`) |
| Help with data subject requests and audits | The client owns the duty; we supply the means |
| Records of processing we keep | ม.40 third duty |
| Return or delete data at the end, with proof | Ending a service is the most forgotten step (`pdpa-compliance` processors file) |
| Liability split and cap | Ties to [`dev-contract-sla.md`](dev-contract-sla.md) section 3 |

When we are the controller and hire a processor (a cloud host, an AI API), the same list turns around: we ask them for it, or check that their standard DPA covers it.

Sample opening line `(ตัวอย่าง)`:
> ผู้รับจ้างจะประมวลผลข้อมูลส่วนบุคคลตามคำสั่งเป็นลายลักษณ์อักษรของผู้ว่าจ้างเท่านั้น และเพื่อวัตถุประสงค์ตามภาคผนวก ก เท่านั้น
