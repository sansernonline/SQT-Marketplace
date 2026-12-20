# Principle · data, AI systems and connecting tools
> Data and Artificial Intelligence (AI) work must give results that can be traced back, and when it goes wrong it must fail visibly, not answer with confidence and be silently wrong.

## What good work looks like
1. **Import and export with a stated schema format and character encoding; rejected rows are refused with a reason, and the raw file is kept unchanged** — Bad data that has flowed in is hard to fix afterwards, and a file with no declared encoding garbles Thai · Check by eye: there is a rejected-rows report with row numbers and causes, the raw file is read-only, and the exported file opens Thai correctly (S1, S2, S3)
2. **Every analysis result can be rebuilt from the raw data through recorded steps, with no untraceable manual edits** — A number that cannot be reproduced cannot be checked or trusted · Check by eye: every number in the report points back to a script and its source data, and assumptions are written down (S4, S5, S6)
3. **Change a prompt only when it measures better on a test set drawn from real work, and pin the model version** — A prompt edited by feel improves one case and worsens another without anyone knowing · Check by eye: success criteria are written, the test set includes edge cases, and results are recorded before and after every edit (S7, S8, S9, S10)
4. **A Retrieval-Augmented Generation (RAG) system answers only from the retrieved documents, can cite its sources, and measures retrieval separately from answer writing** — You must know whether it failed by not finding or by writing wrongly in order to fix the right part · Check by eye: answers have sources to open, the system says it does not know when the documents have no answer, and there is a separate retrieval score (S11, S12, S13)
5. **Treat model output and retrieved content as untrusted data, and give the system the least privilege** — Text planted by an attacker can instruct the model, and if a system can see secrets, take in outside content and send data out all at once, data can leak · Check by eye: output is checked before it takes real action, no agent has all three of those abilities, and irreversible actions need human approval (S14, S15, S16)
6. **A voice agent confirms details that are costly if wrong (name, address, amount) with an explicit user yes, and confirms the rest implicitly** — Confirming everything is slow and annoying, and confirming nothing causes wrong transactions · Check by eye: before payment or deletion there is a read-back step that waits for a yes (S17, S18, S19)
7. **A voice agent says it is an AI, admits its limits plainly, and hands over to a human after repeated failures to understand** — Users must know what they are talking to and should not be stuck in a loop with a system that cannot help · Check by eye: the opening line says it is an AI, and after the set number of misunderstandings there is a path to a real person (S18, S19, S20)
8. **A Model Context Protocol (MCP) server's tools have clear descriptions and schemas, validate every input, ask for the least privilege, and do not pass on tokens not issued to the server itself** — The model picks tools from their descriptions, and the server is the last gate before the real system · Check by eye: few tools, each with a clear purpose; permission scope starts at read-only; dangerous operations need confirmation; calls are logged (S22, S23, S24)

## Common mistakes
- Export CSV without guarding cells that start with = + - @ → the spreadsheet runs a formula the attacker planted (S25)
- Edit the raw data in place to "clean" it → the original cannot be viewed or the work repeated (S4, S5)
- Judge prompt quality from a few examples the author picked → good on those examples, broken on real work (S7, S9)
- Let an agent read outside email or web pages while it can send data out → text with embedded instructions can pull out secrets (S14, S16)
- Let a voice agent stay silent a long time while waiting for the model → the user thinks the call dropped; too much one-way delay hurts the conversation (see the numbers in skill `ai-engineering`) (S26)
- One MCP tool that can do everything → the model picks wrongly and a single token opens everything (S14, S24)

## Use with
skills: `data-analysis` · `data-import-export` · `ai-engineering` · `pdpa-compliance` · `web-service-essentials` · playbook: `ai-feature` · `feature` · `prototype` · `review`

## Sources (checked 2026-11-27)
- S1 · Data Validation for Machine Learning (Breck et al.), MLSys 2019 · https://mlsys.org/Conferences/2019/doc/2019/167.pdf · principle 1 (check data against a schema before use)
- S2 · Model for Tabular Data and Metadata on the Web, W3C Recommendation · https://www.w3.org/TR/tabular-data-model/ · principle 1 (UTF-8 by default, check cells against data types)
- S3 · RFC 4180 Common Format and MIME Type for CSV Files, IETF · https://www.rfc-editor.org/rfc/rfc4180 · principle 1 (state the charset)
- S4 · Good enough practices in scientific computing, PLOS Computational Biology · https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005510 · principle 2 (keep raw data, record every step)
- S5 · Ten Simple Rules for Reproducible Computational Research, PLOS Computational Biology · https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1003285 · principle 2 (no manual edits, trace every result)
- S6 · Tidy Data, Hadley Wickham, Journal of Statistical Software · https://www.jstatsoft.org/article/view/v059i10 · principle 2
- S7 · Prompt engineering overview, Anthropic · https://platform.claude.com/docs/en/docs/build-with-claude/prompt-engineering/overview · principle 3 (success criteria and testing first)
- S8 · Prompt engineering, OpenAI · https://developers.openai.com/api/docs/guides/prompt-engineering · principle 3 (pin the version, build an eval set)
- S9 · Define success criteria and build evaluations, Anthropic · https://platform.claude.com/docs/en/test-and-evaluate/develop-tests · principle 3 (test set matches real work, includes edge cases)
- S10 · Prompt design strategies, Google Gemini API · https://ai.google.dev/gemini-api/docs/prompting-strategies · principle 3 (iterate)
- S11 · Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis et al. · https://arxiv.org/abs/2005.11401 · principle 4 (source of the answer)
- S12 · Ragas: Automated Evaluation of RAG, Es et al. · https://arxiv.org/abs/2309.15217 · principle 4 (measure retrieval and generation separately)
- S13 · Introducing Contextual Retrieval, Anthropic · https://www.anthropic.com/news/contextual-retrieval · principle 4 (retrieval quality is the bottleneck)
- S14 · OWASP Top 10 for LLM Applications 2025, OWASP GenAI Security Project · https://genai.owasp.org/llm-top-10/ · principle 5 (Prompt Injection, Improper Output Handling, Excessive Agency)
- S15 · NIST AI 600-1 Generative AI Profile, NIST · https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf · principle 5 (test before use, keep a human in charge)
- S16 · The lethal trifecta for AI agents, Simon Willison · https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ · principle 5
- S17 · Confirmations, Google Conversation Design · https://developers.google.cn/assistant/conversation-design/confirmations · principle 6 (explicit only for high-risk tasks)
- S18 · Be trustworthy, Alexa Design Guide · https://developer.amazon.com/en-US/alexa/alexa-haus/design-principles/be-trustworthy · principle 6, 7
- S19 · Voice agent design, Google Cloud Dialogflow CX · https://docs.cloud.google.com/dialogflow/cx/docs/concept/voice-agent-design · principle 6, 7 (read back only what needs confirming, hand over to a human on the third failure)
- S20 · Article 50 Transparency obligations, EU AI Act · https://artificialintelligenceact.eu/article/50/ · principle 7 (users must know they are talking to an AI)
- S22 · Tools, Model Context Protocol specification 2025-06-18 · https://modelcontextprotocol.io/specification/2025-06-18/server/tools · principle 8 (validate input, control permissions, rate limit, human approval)
- S23 · Security Best Practices, Model Context Protocol · https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices · principle 8 (no token passthrough, least-privilege scope)
- S24 · Writing effective tools for agents, Anthropic · https://www.anthropic.com/engineering/writing-tools-for-agents · principle 8 (consolidate tools, concise output)
- S25 · CSV Injection, OWASP · https://community.owasp.org/attacks/CSV_Injection · Common mistakes
- S26 · G.114 One-way transmission time, ITU-T · https://www.cs.columbia.edu/%7Eandreaf/new/documents/other/T-REC-G.114-200305.pdf · Common mistakes (one-way delay and conversation)
