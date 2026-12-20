# Rights and trademark — who owns the design, AI-made parts, checking a logo before use

> General information, not legal advice. Before a client signs or a mark is filed, ask a Thai IP lawyer or the Department of Intellectual Property (DIP, กรมทรัพย์สินทางปัญญา). Law text, sources and check dates: `superuser:thai-law-basics` `references/ip-basics.md` (shared skill; this file does not repeat the sections).

## 1. Who owns the work — settle it in the quotation
| Who made it | Default owner in Thailand | Write in the quote or contract |
|---|---|---|
| Freelancer or studio on commission | The **client** (Copyright Act ม.10), unless agreed otherwise | Whether the designer may show it in a portfolio or reuse parts; what source files are handed over |
| Staff designer, in the course of employment | The **employee** (ม.9) unless agreed otherwise **in writing**; the employer may use it for the job's purpose | An ownership clause in the written employment contract |
| Fonts, stock photos, icons, AI platform output inside the design | The licence of each item, not the client | A list of each item with its licence and whether the client's use is covered |

Sections from WIPO Lex, checked 2026-12-09 (links in `ip-basics.md`). A US client may expect the US default, which is the reverse of ม.10; say which law the contract follows.
Revision rounds, kill fee, assignment or licence, and the handover pack: [`client-job-terms.md`](client-job-terms.md).

## 2. AI-assisted work
- Only the human-made parts are protected in Thailand and the US; prompts alone are not enough (sources and status in `ip-basics.md`).
- Keep a **human-contribution log** in the brand folder (`brand-kit/v1/rights/`): sketches, what was redrawn by hand, edits, tool and model version, date. It is the evidence of the human part.
- Tell the client in the handoff which parts were AI-made and may carry no copyright. A licence to use an AI tool commercially does not by itself mean anyone owns the output.

## 2b. EU AI Act Article 50 — only if the work is shown or sold in the EU
Skip this section when neither the owner nor the client publishes into the EU. If they do:
- **Who must do what.** The AI tool's provider must mark its output in a machine-readable way (Art. 50(2)); that is the tool vendor's duty, so do not strip that metadata on export. Whoever publishes a **deep fake** (an AI image, audio or video that resembles real people, objects, places or events and could pass as real) must disclose that it is AI-generated or manipulated (Art. 50(4)).
- **Creative work.** For evidently artistic, creative, satirical or fictional work, the duty shrinks to disclosing that AI content exists, in a way that does not spoil the work (a credit line, caption or the platform's AI label).
- **When.** At the latest at first exposure, clearly; the transparency duties apply from 2 August 2026.
- **How, in practice.** Keep or add Content Credentials (C2PA) per `design-by-type` [`tools-and-c2pa.md`](../../design-by-type/references/tools-and-c2pa.md), set the platform's AI label per `campaign-set` `references/ai-disclosure.md`, and note the label in the handover pack (`client-job-terms.md` section 3).
- The Commission's Code of Practice on marking and labelling AI content is voluntary; a transition to 2 December 2026 for marking by tools already on the market before 2 August 2026 is reported by law firms only (รอยืนยัน · ภายนอก: the Digital Omnibus text in the Official Journal).

Sources (checked 2026-12-10): [European Commission, Code of Practice on marking and labelling AI-generated content](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content) (published 2026-06-10; "from 2 August 2026"; voluntary) · Article 50 wording read on the unofficial mirror https://artificialintelligenceact.eu/article/50/ because EUR-Lex returned an empty page (รอยืนยัน · ภายนอก: compare with Regulation (EU) 2024/1689 on EUR-Lex) · Art. 3(60) deep fake definition not opened (รอยืนยัน · ภายนอก: same).

## 3. Check the mark before the owner commits
Do this before the logo goes on anything printed or before the name is announced:
1. DIP register search, then **AI Image Search** (upload the logo, read the similarity score) and **Trademark Checker** (suggested classes and a rough registrability estimate). Addresses and status: `ip-basics.md` "Trademark check".
2. Search the classes the business really sells in, not only the obvious one.
3. Abroad or an export brand: WIPO Global Brand Database.
4. Write in the kit README: what was searched, classes, date, result. A clean search is a lead, not clearance; filing and legal advice go to DIP or a lawyer.
5. A close match: change the mark now. It is cheaper than a rebrand after printing.

## 4. Showing other brands' marks (logo rows, integrations, partner lists)
- Use the owner's real mark file; never draw a look-alike. A fictional client's own mark is designed, never borrowed from a real brand (taste-skill icons).
- A mark with no usable licence is named in type, not redrawn: "Xbox and Nintendo are in no permitted set: name the console in type, never a drawn mark" (taste-skill icons).
- "Every mark is still its owner's trademark: nominative use only. Name tools the product really works with, never imply endorsement" (taste-skill icons). Test: does the product really work with it? If not, remove the mark.
- Credits line, ready to use: "Product names and logos are trademarks of their owners."

The same check applies when `design-by-type` makes a new logo.
