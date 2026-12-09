# EU AI Act — what reaches a seller of AI software

Use when: a chatbot, agent, voice bot, AI feature or AI-generated content is offered to users in the European Union (EU) · a customer asks whether our AI product is "high-risk" · deciding whether to label AI output.

If no user or customer is in the EU, the Act does not bind us; say so and stop. Security of the agent itself is in `security-gate` [`owasp-agentic.md`](../../security-gate/references/owasp-agentic.md).

## 1 · Rules and dates

| Rule | Law | Status |
|---|---|---|
| The AI Act is Regulation (EU) 2024/1689 | [EUR-Lex 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) | ใช้แล้ว · ตรวจ 2026-12-09 |
| The "Digital Omnibus on AI" amended the dates: approved by Parliament 16 June 2026 and Council 29 June 2026, published in the Official Journal 24 July 2026 | Regulation (EU) 2026/1744 of 8 July 2026 (CELEX 32026R1744), OJ 24.7.2026, in force 27 July 2026 | ใช้แล้ว · [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) · ตรวจ 2026-12-09 · [Future of Privacy Forum, AI Omnibus timeline](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus) (secondary, updated 5 Aug 2026) · ตรวจ 2026-12-09 |
| Prohibited practices (Art. 5) apply since **2 February 2025**; a new ban on AI that generates child sexual abuse material or non-consensual intimate images applies from **2 December 2026** | Art. 5 as amended | ใช้แล้ว · Art. 113 as amended on [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) (Art. 5(1)(ba), (bb) and Art. 5(1a), (1b) from 2 Dec 2026) · ตรวจ 2026-12-09 |
| AI literacy (Art. 4) was softened from "ensure" to "support the development of" a sufficient level of AI literacy among staff | Art. 4 as amended | ใช้แล้ว · same FPF page · ตรวจ 2026-12-09 |
| General-purpose AI (GPAI) model duties apply since **2 August 2025**; models placed on the market before that have until **2 August 2027** | Chapter V | ใช้แล้ว · same FPF page · ตรวจ 2026-12-09 |
| Transparency duties apply from **2 August 2026**: tell people they are talking to an AI system unless obvious; mark synthetic content; disclose deepfakes. The synthetic-content marking duty in Art. 50(2) is postponed to **2 December 2026** only for providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content that were placed on the market before 2 August 2026 | Art. 50 · Art. 111(4) as amended | ใช้แล้ว (50(2) applies to those systems since 2 Dec 2026) · [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) · ตรวจ 2026-12-09 |
| High-risk systems in Annex III (e.g. hiring, credit scoring, education, essential services) apply from **2 December 2027**; high-risk via Annex I product safety law from **2 August 2028** | Art. 6, Annex I, Annex III, as amended | ผ่านแล้ว รอมีผล 2027-12-02 / 2028-08-02 · Art. 113 as amended on [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) · ตรวจ 2026-12-09 |

The Omnibus dates for Art. 5, Art. 50(2) and high-risk systems were checked on EUR-Lex 2026-12-09. The AI literacy and GPAI rows still rest on the FPF page (secondary): open the Omnibus text before quoting them to a customer (`รอยืนยัน`).

## 2 · What a small AI software seller usually has to do

| Our product | Likely role | Do now |
|---|---|---|
| Chatbot or voice bot talking to EU users (e.g. a WordPress chat plugin, a support bot) | Provider of an AI system with transparency duties | Show "you are chatting with an AI" at the start (Art. 50) · keep it on by default for the customer who deploys it |
| Tool that generates images, audio, video or text for publishing | Provider under Art. 50(2) | Machine-readable marking of AI output where feasible (from the date above) |
| Agent platform sold to companies who build their own agents | Provider of the tool; the customer may be provider or deployer of what they build | Give customers documentation and switches so they can meet their own duties |
| Anything used for hiring, credit, education access or other Annex III uses | Possibly high-risk | Stop and get legal review before selling into the EU (`รออนุมัติ`) |
| A product built on a third-party model via API | We are usually not the GPAI model provider | Keep the model provider's documentation on file |

Classification of a specific product is a legal judgement; write the facts and the likely role, and mark the conclusion `(รอยืนยัน · lawyer)`.
