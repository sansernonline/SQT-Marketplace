# skill: project-docs

Use when choosing project docs, onboarding docs or release notes

# project-docs — pick the right docs, then write them for the reader who uses them

> **One rule:** every doc must answer who reads it and what they decide after reading. If it cannot answer, do not write it.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Are the paths and commands in CLAUDE.md still true?", agent docs drifted from the code | [`scripts/docs-truth.mjs`](scripts/docs-truth.mjs) · checks that every path with a folder (`docs/guide.md`, `src/auth/login.ts`) and every `npm run` script named in `CLAUDE.md` · `AGENTS.md` · `README.md` exists · bare file names (`SKILL.md`) and two-part names without a dot (`owner/repo`, `ground-rules/simplify`) are skipped on purpose, because in agent docs they are usually generic names, not paths · `--ignore '.claude/**'` for folders kept out of git · put it in CI or a card's `done_when` |
| "Which docs does this project need?", "docs are scattered", "a client asks what we deliver", "open-items Excel" | [`references/project-doc-set.md`](references/project-doc-set.md) (table of docs: [`references/technical-docs.md`](references/technical-docs.md)) |
| "Onboard a new developer", "30/60/90-day guide", "a new QA joins next week" | [`references/onboard.md`](references/onboard.md) |
| "Release notes for 1.4.0", "what changed in this version for users" | [`references/release-notes.md`](references/release-notes.md) (templates: [`references/writer-templates.md`](references/writer-templates.md)) |
| "Put the docs on a website", "searchable manual with versions" | [`references/docs-site.md`](references/docs-site.md) |
| The project has 2 or more sub-projects, each with its own docs | [`references/ecosystem.md`](references/ecosystem.md) |

To list the open items in the open-items Excel, run `scripts/open_items.py`. The checklist of docs is in `assets/doc-set-checklist.md`.

## Steps every part shares

1. Ask who reads the doc, and what they must do after reading. Unknown answers go in as `(รอยืนยัน)` (awaiting confirmation), and the work goes on.
2. Look for the real document first. Keep one source for each fact, and link to it instead of copying it.
3. Put files that come from the client or the old system in `ref/`. Treat `ref/` as read-only.
4. Create a folder only when it has real content, not in advance.
5. Write the doc in the register its reader needs, then check it with a fresh reader who has not seen the project.

## Check before done

- No password, token or account secret is in any doc. Link to the place where access is requested instead.
- A document that outsiders must not see stays in `docs/` in the repo. It does not go on a public docs site.
- A public docs site is not used as free hosting for an online business or a SaaS product, and the site counts as public even when the repo is private.
- Release notes are written for users, from the commits since the last version, and every unknown is marked `(รอยืนยัน)`. Do not drop an item because its effect on users is unknown: keep it in the notes, and put `(รอยืนยัน)` on the same line as the item name (for example, "Payment code cleanup (รอยืนยัน): effect on users not known yet").
- Every sub-project folder in an ecosystem is named `ecosystem/`, and shared docs live once in the root `docs/`.


## reference: docs-site.md

# Docs site

Pick a docs-site generator when a manual or developer documentation must go on the web, be searchable, and have several versions · use with `SKILL.md` item 1 (where the documents live) and the templates in [`writer-templates.md`](writer-templates.md).
Facts checked 2026-10-23 from official docs · npm · PyPI · GitHub and real tests (section "Sources").
Abbreviations: Application Programming Interface (API) · Software Development Kit (SDK) · Architecture Decision Record (ADR) · SIL Open Font License (OFL) · Software as a Service (SaaS) · user interface (UI)

## 1 · Is a docs site needed

| Situation | Use |
|---|---|
| People outside the team read often (public API · SDK · a manual updated every release) · search needed · several versions at once | a docs site (this file) |
| The team reads it themselves | `README.md` + `docs/*.md` on GitHub is enough |
| The customer signs for acceptance | `.docx` per `SKILL.md` item 2.1 · a docs site does not replace the handover document (acceptance test and handover pack: `qa-docs/references/uat-and-handover.md`) |

## 2 · Comparing the 4 generators

| | MkDocs Material | Docusaurus | Starlight | VitePress |
|---|---|---|---|---|
| Requires | Python | Node · React | Node · Astro | Node · Vue |
| Latest version | 9.7.7 | 3.10.2 | 0.42.6 (not yet 1.0) | 1.6.4 · 2.0 is still alpha |
| Built-in search | yes · lunr.js + lunr-languages (can set `lang: th`) | no · the official one is Algolia DocSearch · local search uses a community plugin | yes · Pagefind is on by default, no setup | yes · MiniSearch (`provider: 'local'`) or Algolia |
| Versioning | via `mike`, an external tool | built in, `docusaurus docs:version` | community plugin `starlight-versions` | none · issue #109 is still open |
| Multiple languages (i18n) | the UI can be translated (`th` exists) · a multilingual site = one project per language + a language switcher | built in | built in · a Thai UI is included | built in |
| licence | MIT | MIT | MIT | MIT |

MkDocs Material: the maintainers announced they will maintain only critical fixes until 5 May 2027 and told users to move to Zensical (version 0.0.71 · status Alpha · MIT) · a new project that must live for years should record this in an ADR.
Quick pick: Python team → MkDocs Material (plan a move) · need built-in versioning → Docusaurus · want a light site with little setup → Starlight · Vue team → VitePress

## 3 · Thai search, tested for real

Thai has no spaces between words, so a search engine that splits words on spaces cannot find a word in the middle of a sentence · tested 2026-10-23 with 2 Thai pages, searching 9 words: ภาษี · กำกับ · สต็อก · สินค้า · ร้านค้า · ภาษีมูลค่าเพิ่ม · อิเล็กทรอนิกส์ · ตัดสต็อก · ทะเบียน

| Search engine (version tested) | Used in | What the docs say about Thai | Found |
|---|---|---|---|
| Pagefind 1.5.2 (builds an index, searches in the browser) | Starlight | has `th` · no stemming · the word-segmentation section mentions only Chinese, Japanese, Korean | 6/9 · missed กำกับ · ทะเบียน · ภาษีมูลค่าเพิ่ม |
| lunr 2.3.9 + lunr-languages 1.23.0 `th` (word splitting with wordcut · tested in Node, not in the theme) | MkDocs Material · plugin `@easyops-cn/docusaurus-search-local` (accepts every lunr-languages language) | Material accepts `lang: th` | 6/9 · missed ร้านค้า · ตัดสต็อก · ภาษีมูลค่าเพิ่ม |
| MiniSearch 7.2.0 defaults (prefix + fuzzy as in VitePress) | VitePress | VitePress segments with `Intl.Segmenter` only for Chinese and Japanese | 0/9 |
| MiniSearch + a `tokenize` that uses `Intl.Segmenter('th', { granularity: 'word' })` | VitePress (`options.miniSearch.options.tokenize`) | `tokenize` can be set by yourself | 9/9 (tested in Node 22 · not yet tested in a whole VitePress site) |
| Algolia DocSearch | Docusaurus · Starlight · VitePress | Algolia's language table: Thai segmentation "Not supported" | not tested |

- Results depend on the project's vocabulary → before delivery, search 20 real terms and record the results in the docs site's README.
- DocSearch is free only for technical documentation and technical blogs that are public. The site must be live and have no non-technical content.

## 4 · Hosting

| | GitHub Pages | Cloudflare |
|---|---|---|
| Price | free · a free account needs a public repo | Pages has a free plan · Workers static assets: static file requests are free and unlimited |
| Limits | site ≤ 1 GB · bandwidth 100 GB/month (soft) · build 10 times/hour (soft · builds through GitHub Actions do not count) · a deploy over 10 minutes fails | Pages free plan: 500 builds/month · 1 build at a time · max 20 minutes · 20,000 files · each file ≤ 25 MiB |
| Conditions | must not be used as free hosting for an online business or SaaS · the site is public even if the repo is private | the Pages page tells new projects to start on Workers |

A document that outsiders must not see does not go on a public site. Keep it as `docs/*.md` in the repo (how each host restricts readers has not been checked).

## 5 · Thai fonts

- Use the same fonts as the app: `Inter` + `Noto Sans Thai` (`ui-craft` part `web-app-design` → `references/tokens.md`) · other Google Fonts choices that have Thai letters and are OFL: Sarabun · IBM Plex Sans Thai · Anuphan
- Load through the Google Fonts CSS2 API with `display=swap` · the API splits out the `/* thai */` block with `unicode-range: U+0E01-0E5B …` by itself, so the browser loads only the parts the page uses (seen in the CSS the API returned 2026-10-23)
- Thai line-height is the English value plus 0.1 (`ui-craft` item 2)
- Set the font in the slot the theme exposes · the setting names and CSS variables of each theme have not been checked

## 6 · Content lives in the repo beside the code

- The docs site source lives in the code folder `<project-name>/docs/` with the generator's config file (layout A of `project-bootstrap` item 1) · code and manual change in the same pull request
- Type B projects: the handover `.docx` · ADR · runbook · BUILD-PLAN stay in `docs/` at the root · the docs site takes only what outsiders read (manual · tutorial · API reference · release notes) · the same content must never live in 2 places
- Build in Continuous Integration (CI) on every pull request and deploy on merge (`cicd-and-release`)
- An exception to the root is declared in the code folder's README (`SKILL.md` item 1)

## Sources

| Topic | URL or evidence (2026-10-23) |
|---|---|
| MkDocs Material | https://squidfunk.github.io/mkdocs-material/ (status · Zensical) · .../plugins/search/ · .../setup/changing-the-language/ · .../setup/setting-up-versioning/ |
| Docusaurus | https://docusaurus.io/docs/search · https://docusaurus.io/docs/versioning · https://docusaurus.io/docs/i18n/introduction |
| Starlight | https://starlight.astro.build/guides/site-search/ · .../guides/i18n/ · .../resources/plugins/ |
| VitePress | https://vitepress.dev/reference/default-theme-search · https://vitepress.dev/guide/i18n · https://github.com/vuejs/vitepress/issues/109 |
| Pagefind | https://pagefind.app/docs/multilingual/ |
| lunr-languages | https://github.com/MihaiValentin/lunr-languages (file `lunr.th.js` uses wordcut) |
| MiniSearch | https://lucaong.github.io/minisearch/types/MiniSearch.Options.html |
| Algolia | https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages/ · https://docsearch.algolia.com/docs/who-can-apply/ |
| Docusaurus local-search plugin | https://github.com/easyops-cn/docusaurus-search-local |
| Versions and licence | registry.npmjs.org · pypi.org · api.github.com (Zensical: GitHub = MIT · PyPI = Alpha) |
| GitHub Pages | https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits · .../creating-a-github-pages-site |
| Cloudflare | https://developers.cloudflare.com/pages/platform/limits/ · https://developers.cloudflare.com/pages/ · https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ |
| Google Fonts | https://developers.google.com/fonts/docs/css2 · `METADATA.pb` in https://github.com/google/fonts · real CSS from fonts.googleapis.com |
| Thai search test | Pagefind via `npx pagefind@1.5.2` + a browser · lunr and MiniSearch via Node 22 · 2 test pages, the 9 search words in item 3 |


## reference: ecosystem.md

# Ecosystem project: 1 system split into several sub-projects

Read this when a project has 2 or more sub-projects and each one has its own doc set. The short rule is in `SKILL.md` section 1.

Use it when the project is a product suite with 2 or more sub-projects, and each has its own doc set (SRS · mockup · architecture). Example: Quanton, split into CONNECT · LAB · INTEL · DESK.
**The folder must always be named `ecosystem/`.** Never use `projects/`, `modules/` or `apps/`. When someone opens the folder, they must see at once that everything inside is a piece of one system.

```
<project-name>/
├─ docs/                ecosystem-level docs — README (index) · BUILD-PLAN · project-plan · BRD · figures/
├─ ecosystem/
│  └─ <code>-<SUB>/     1 folder per sub-project, e.g. QTN-CONNECT
│     ├─ docs/          srs.md · architecture.md · decisions/ · figures/ · fsd-*.md · test-plan.md
│     ├─ mockup/
│     ├─ qa/
│     └─ <sub-name>/    code repo of this sub-project (lowercase, joined with `-`)
├─ ref/ · assets/ · _to_delete/ · .claude/   shared by the whole ecosystem (same rules as type B)
```

- Docs that cover every sub-project (BRD · project plan · BUILD-PLAN) live in one place, the root `docs/`. Never copy them into each sub-project.
- Create a sub-project folder when you start writing that sub-project's docs. Do not create folders in advance.
- Sub-project folder name = project code + sub-project name in capitals (`QTN-CONNECT`). Use the same code the docs cite.
- If a project already uses `projects/`, rename it to `ecosystem/` and fix the paths in every doc and script in the same pass.
- A project with a single product does not need `ecosystem/`. Use type B as usual.
- An add-on or sub-program of one app (browser extension · plugin · CLI · hook client · SDK) without its own doc set is not a sub-project. It stays in that app's repo under `extension/<name>/` (`project-bootstrap` item 1). Move it here only when it gets its own SRS, mockup or release cycle.


## reference: onboard.md

<!-- merged from skill `onboard` on 2026-11-27 · description was: Use when a new team member needs onboarding docs (30/60/90-day guide) via technical-writer. -->
Use the `technical-writer` agent to create an onboarding guide for: **the user's request**

The technical writer should:

1. **Initial Discovery** — gather:
   - Role + level (junior, senior, lead)
   - Team they're joining
   - Tech stack they'll work with
   - Existing onboarding materials
   - Common confusion points from past onboards

2. **Apply Diátaxis framework** — onboarding has 4 parts:
   - **Tutorial** — first day setup + first task
   - **How-To** — common dev workflows (pull request (PR), deploy, test)
   - **Reference** — links to systems, who-owns-what
   - **Explanation** — architecture overview, history

3. **Structure as 30/60/90 day plan:**

   **Day 1-7: Setup & Orientation**
   - Environment setup checklist
   - Setup check before hand-over: run every setup command in the README on a clean checkout (fresh clone or a `infra-and-deploy` container), note the first step that fails, and fix the README — the guide must not paper over a broken README (idea from borghei codebase-onboarding · rewritten)
   - Tool access (Slack, GitHub, Amazon Web Services (AWS), etc.) — put the link to where access is requested; never put passwords or tokens in the document
   - Key people to meet (intros)
   - Codebase tour (key directories)
   - First small task (warm-up)

   **Day 8-30: Foundation**
   - Architecture overview
   - Domain knowledge basics
   - First real feature/bug fix
   - Pair programming sessions
   - Code review participation

   **Day 31-60: Contribution**
   - Independent feature delivery
   - On-call shadowing (if applicable)
   - Participate in planning meetings
   - Start mentoring suggestions

   **Day 61-90: Full Productivity**
   - Lead small initiatives
   - Contribute to design discussions
   - Improve team processes
   - Performance check-in

4. **Include practical sections:**

   **Quick Reference Card:**
   - Critical commands
   - Important Slack channels
   - On-call info / escalation (channel names and the on-call schedule; no passwords or tokens — link to where access is requested instead)
   - Where to find docs
   - Who to ask about X

   **Codebase Tour:**
   - Repository structure
   - Build / test / deploy commands
   - Branching strategy
   - Code style + linting

   **Team Norms:**
   - Meeting cadence
   - Communication channels (Slack vs email vs sync)
   - PR review expectations
   - Working hours / time zones

5. **Produce polished onboarding doc** using `design-gate/polished-document-style` skill:
   - Welcome message
   - 30/60/90 timeline (a timeline figure in the house style of the skill `diagrams` — project documents must not use default Mermaid · Mermaid is allowed only for a rough sketch in chat or a short README note)
   - Checklist per phase
   - Frequently Asked Questions (FAQ) section
   - Glossary of company terms

6. **Hand-off suggestions:**
   - Architecture deep dive → `solution-architect`
   - Security training → `security-engineer`
   - Domain training → `business-analyst`
   - Buddy system pairing → `project-manager`


## reference: project-doc-set.md

<!-- merged from skill `project-doc-set` on 2026-11-27 · description was: Use when choosing a project doc set or open-items Excel -->
# Project doc set

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When **not** to use it](#when-not-to-use-it)
- [1 · Docs inside or outside the repo](#1--docs-inside-or-outside-the-repo)
- [2 · Choose the doc set by project size](#2--choose-the-doc-set-by-project-size)
- [3 · Writing order](#3--writing-order)
- [4 · Who writes which doc, with which skill](#4--who-writes-which-doc-with-which-skill)
- [5 · Figures in docs: choose correctly from the start](#5--figures-in-docs-choose-correctly-from-the-start)
- [6 · Colour theme of the doc set](#6--colour-theme-of-the-doc-set)
- [7 · Checklist before delivering the doc set](#7--checklist-before-delivering-the-doc-set)
- [8 · Anti-patterns](#8--anti-patterns)
- [10 · Links to other skills](#10--links-to-other-skills)

> **One rule:** every doc must answer **who reads it** and **what they decide after reading**.
> If it cannot answer, do not write it.

---

## When to use this skill

Use it when: opening a new project and deciding which docs it needs · docs are scattered and nobody knows which is the real one · a client asks what will be delivered · about to write a doc but unsure what must come first.

## When **not** to use it

| Situation | Use instead |
|---|---|
| Folder layout of the **code** (including the `docs/` inside code in type A) · README · CHANGELOG · linter | `project-bootstrap` |
| Naming **files** and version numbers of docs | `workspace-rules/document-naming` |
| Actually writing one doc | The skill for that doc (table in section 4) |
| Making document pages look good | `document-design` |

---

## 1 · Docs inside or outside the repo

**Decide this first** (moving later means fixing links across the whole project). **The default is type B**, even when the docs are pure markdown. The code lives in `<project-name>/` (lowercase, joined with `-`). Use type A only when the user asks.

- **Type B** (docs outside the repo): use it for every set size (S · M · L). `.docx` / `.xlsx` / mockups / PNGs that the client must see stay out of pull requests. The root layout is below (this section owns the root layout).
- **Type A** (docs inside the repo): only when the user asks and the docs are pure markdown. Docs and code change in the same pull request. The root looks like type B but has no root `docs/`. The `docs/` folder sits inside the code folder, and its inner layout belongs to `project-bootstrap` section 1.
- A type A project that grows deliverable docs moves to type B **as a whole set in one go**. A doc that lives in 2 places means 2 versions.

### Type B layout

```
<project-name>/
├─ ref/                 things received — TOR · meeting notes · screenshots of the old system · client files  **read-only, never edit**
├─ docs/                every doc we write — delivered .docx and technical .md live together
│  ├─ figures/          exported figures — .png only        [exists when delivered docs have figures]
│  │  └─ src/           source files of the figures (.html · .mmd · .drawio)
│  ├─ decisions/        ADR-NNNN-<slug>.md, one decision per file  [optional]
│  ├─ runbook-<topic>.md  guide for when the system has problems, one topic per file  [optional]
│  └─ research/         research on a reference app (`product-planning` part `reference-app-research`) [optional]
├─ mockup/              .html that opens and really clicks
├─ qa/                  test cases · test results · bugs/ bug reports
├─ assets/              logos · icons in all sizes · favicon · wordmark (.svg source + exports)
├─ _to_delete/          every kind of temporary item
├─ .claude/            project skills (such as verify) — must sit where Claude Code is opened
│  └─ superuser/        SuperUser working files — CONTEXT.md · HISTORY.md · IMPROVEMENTS.md · log/ · inbox/ · learn/
└─ <project-name>/      code repo, project name lowercase joined with `-` — inner layout belongs to `project-bootstrap`
```

**SuperUser files** (`.claude/superuser/` · `docs/BRIEF.md` · `AGENTS.md`/`GEMINI.md`): the single source is [`superuser/references/team-files.md`](../../superuser/references/team-files.md).

**ADRs and runbooks live in the root `docs/`, not in `<project-name>/docs/`.** Type A moves the whole `docs/` into the code folder, with the same inner layout. Paths: `docs/decisions/ADR-NNNN-<slug>.md` · `docs/runbook-<topic>.md`. This section is the only place that defines this.

**Root exceptions:** `.sandbox/` may sit at the root when you use `infra-and-deploy` · `AGENTS.md` / `GEMINI.md` under the conditions above. Declare every exception in the README of the code folder.

**Root folders: fixed names, created when real content exists, not in advance.** Use the names exactly as in this table, singular or plural as written. A near-miss name splits one kind of file across two folders and breaks links in docs and skills (found 2026-12-07 in 2 projects: `mockups/` and `asset/`; owner approved this table 2026-12-08).

| Folder | Holds | Create when | Never name it at the root |
|---|---|---|---|
| `ref/` | Things received: TOR · meeting notes · screenshots of the old system · client files (read-only; never mix them into `docs/`) | You get files from the client or the old system | `refs/` · `reference/` · `references/` |
| `docs/` | Every doc we write · `figures/` when a delivered doc has a self-drawn figure (otherwise the figure is stuck inside the `.docx`) · `decisions/` when a decision needs explaining later · `research/` when the user wants an app like an existing one | The first doc | `doc/` · `document/` · `documents/` |
| `mockup/` | `.html` that opens and really clicks | The first mockup | `mockups/` · `mock/` · `prototype/` |
| `qa/` | Test cases (always here; `docs/test-plan.md` holds only the plan) · test results · `bugs/` | Test cases exist | `test/` · `tests/` · `QA/` at the root (code tests live beside the code in the code folder) |
| `assets/` | Logos · icons in all sizes · favicon · wordmark (`.svg` source + exports) | There is a logo or icon | `asset/` · `images/` · `img/` |
| `_to_delete/` | Every kind of temporary item (`workspace-rules/temp-file-discipline`) | The first temporary item | `tmp/` · `temp/` · `to_delete/` |

**Ecosystem project** (2 or more sub-projects, each with its own doc set): the folder is always named `ecosystem/` (never `projects/` `modules/` `apps/`). `ecosystem/<code>-<SUB>/` holds `docs/` `mockup/` `qa/` and its own repo. Docs that cover all sub-projects live in one place, the root `docs/`. Full layout and rules: [`ecosystem.md`](ecosystem.md). An add-on or sub-program of one app (browser extension · plugin · CLI · hook client · SDK) with no doc set of its own is not a sub-project: it lives in the code repo under `<project-name>/extension/<name>/` (`project-bootstrap` item 1).


**Folder rules (both types):**

- **`.docx` and `.md` may share one `docs/`.** No need for separate folders, because the extension already says who reads it.
- **Never lose the source files of figures.** If a figure must change next year and only the PNG is left, the whole figure must be redrawn.
- **Every button in a mockup must really click**, because a fake button makes the review wrong.
- **`.docx` / `.xlsx` live only in `docs/` and `qa/`.** Do not scatter them to the project root.
- **Temporary items go to `_to_delete/`** (`workspace-rules/temp-file-discipline`).
- **`docs/README.md` is the index.** It says what to read first and who owns what (template in `project-bootstrap` → `assets/starter-files.md`).

---

## 2 · Choose the doc set by project size

Size is measured by **duration × number of people who must agree**, not by lines of code.

**S** ≤ 2 weeks · one team · nobody outside the team signs — **M** 1–3 months · internal client · delivered in rounds — **L** > 3 months · external client signs off · contractual obligations

### 2.1 · Deliverable docs: people read and sign them

| Doc | Format | Readers | S | M | L |
|---|---|---|:-:|:-:|:-:|
| Project Plan | `.docx` | client · team | ○ | ● | ● |
| SRS | `.docx` | dev · client | ○ | ● | ● |
| Architecture | `.docx` | dev · ops | ○ | ● | ● |
| Test Plan | `.docx` | QA · client | ○ | ● | ● |
| User guide (`MAN`) | `.docx` → `.pdf` | end users | ○ | ● | ● |
| FSD | `.docx` | dev · QA | ○ | ○ | ● |
| BRD | `.docx` | business side | ○ | ○ | ● |
| Document Checklist | `.docx` | everyone | ○ | ○ | ● |
| Test Cases | `.xlsx` | QA | ○ | ○ | ● |

● required · ○ not needed unless there is a specific reason
**Set S has none of these docs.** That is correct.

---

### 2.2 · Technical docs: the team and agents use them while building

All markdown. They **depend on what the project contains**, not on project size. Full table (file · question answered): [`technical-docs.md`](technical-docs.md).

- **Always:** `<project-name>/README.md` · `docs/BUILD-PLAN.md`
- **Conditional:** USER-STORIES and `docs/sprints/sprint-NN.md` (work runs in sprints) · AGENT-LOOP (an agent writes code in rounds) · API-SPEC (an API that others call) · DATA-DICTIONARY (a database exists) · EVALUATION-POLICY and PROMPT-LIBRARY (LLM used) · `docs/decisions/ADR-NNNN-<slug>.md` (decisions that will be questioned again) · `docs/runbook-<topic>.md` (system in real use and someone on call)

---

## 3 · Writing order

**Delivery track.** Never skip a step that belongs to the set for that size. Skip steps that are not in the set, such as BRD · FSD in set M.

```
Project Plan ─► BRD ─► SRS ─┬─► mockup
                            └─► Architecture ─► FSD
                                                 │
              User Guide ◄─ Test Cases ◄─ Test Plan
```

**The next doc may build on the DRAFT of the previous one.** Put `(รอยืนยัน)` (awaiting confirmation) on every unconfirmed item in both docs. Never set the next doc to APPROVED before the previous one, because if the upstream doc changes, the whole chain must be redone.
The one exception: **the mockup may run in parallel with the SRS**, because screenshots help the SRS get confirmed faster.

### 3.1 · Open-items register: when the user asks "what is still stuck", answer with an Excel file, not chat text

Labels such as `(รอยืนยัน)` · `(รอวัดใน Phase 0)` (awaiting measurement in Phase 0) and question tables are spread over every doc, so the decision maker sees no overall picture. Merge them into one file with the script. Do not read them all by hand:

```
python scripts/open_items.py docs/ docs/<Project>-open-items-v0.1.xlsx --project <Project>    # test the script: --self-test
```

- It reads every `.docx` in `docs/`: question tables · tables of undecided assumptions · sign-off tables still "waiting" · labels in the body. It skips revision history, table of contents, label-explanation lines and `(รอบหลัง)` (later round).
- The **สรุป** (summary) sheet counts by document × type with formulas. The **รายการค้าง** (open items) sheet has the heading in the doc · who answers · decide by · value used for now · cross-references · and "สถานะ" (status) and "คำตอบ" (answer) columns for people to fill in.
- Types (ประเภทที่ต้องเลือก), shown in Thai in the sheet: **เจ้าของตัดสิน** (owner decides: a web search cannot close it) · **ทีมตัดสิน** (team decides: BA · SA) · **กฎหมาย** (legal) · **วัดจริง** (needs a real-world number: none is published) · **ลงนาม** (sign-off). A question that cites an owner question in another doc also counts as "เจ้าของตัดสิน".
- **Before sending, read the list by eye.** The script matches wording. A row that was already answered but does not use the words "ตอบแล้ว · ปิดแล้ว · ตัดสินแล้ว" (answered · closed · decided) still gets through.
- When the user fills in answers: write the answer into the source doc, remove the label, record it in the revision history, then rerun the script. This file is a work list, not a source. Do not edit answers in this file in place of the doc.

**Technical track.** Write when you reach the point of need. No need to wait for anyone: README · BUILD-PLAN before the first line of code · DATA-DICTIONARY when designing the first table · API-SPEC at the first endpoint · PROMPT-LIBRARY at the first prompt really used · ADR at decision time (not in the final wrap-up, because the real reasons are gone by then) · Runbook before going live. Full table in [`technical-docs.md`](technical-docs.md).

---

## 4 · Who writes which doc, with which skill

Full table (agent · skill for each of 16 doc types): [`technical-docs.md`](technical-docs.md). Main ones: SRS → `requirements-writing` · FSD → `requirements-writing` · ADR → `architecture` · Test → `qa-docs` · mockup → `ui-craft` · README → `project-bootstrap`

---

## 5 · Figures in docs: choose correctly from the start

- Figures in every kind of project doc (BRD · SRS · FSD · ADR · ER · flowcharts) · slides · print work → `diagrams` (one house style). Keep them in `docs/figures/` with sources in `src/`. **Default Mermaid is banned from project docs.**
- Quick figures in a README · PR · code notes → Mermaid (`diagrams`) embedded in `.md` (colours are random and meaningless, Thai overflows the boxes, and shrunk to A4 it is unreadable).

**Every figure header needs all 6 items:** project logo · title · 1-line subtitle · figure number · version and date · owner (details in `diagrams` → `references/diagram-figures.md` section 3).

---

## 6 · Colour theme of the doc set

Declare it once per project, at the top of every doc's source file:

```markdown
<!-- doc-theme: accent=#2A78D6 -->
```

(The example uses the house colour `#2A78D6`. Replace it with the project's main colour.)

`document-design` · `slide-deck` · `diagrams`
read this value instead of picking colours themselves, so docs, slides and every figure form one set.

**Colour comes from the work, not from taste.** If there is a brand colour, use it. If not, use the house colour of `document-design`, write `(รอยืนยัน)`, and carry on without stopping to ask.
Exceptions that do not follow the theme: service provider logo colours · grey structural lines · green = pass / red = fail

---

## 7 · Checklist before delivering the doc set

- [ ] In every `.docx`, open the Navigation Pane and **see all headings** (use real Heading styles, not bold text)
- [ ] Every doc has a revision history page · version number · date · author
- [ ] Every figure has a figure number and is cited in the body at least once
- [ ] The source file of every figure is in `docs/figures/src/` (if this folder exists)
- [ ] Technical docs that meet the conditions in section 2.2 are all present. For example, if there is an API there must be an API-SPEC, and if an LLM is used there must be a PROMPT-LIBRARY
- [ ] Every abbreviation is spelled out at first appearance
- [ ] File names follow `workspace-rules/document-naming`: no `final2`, no `ล่าสุด` ("latest")
- [ ] Docs in the set cite each other's versions consistently
- [ ] Run `scripts/open_items.py`, and the open-items register has no row with status "เปิด" (open), or the client knows about every row still open
- [ ] Tell the user what is left in `_to_delete/` (delete only what `workspace-rules/temp-file-discipline` step 10 allows: old task folders nothing else still uses)

---

## 8 · Anti-patterns

Wrong: `.docx` with no Heading style · keeping only the PNG and not the source · `.docx` and mockups inside the code repo (at this point move to type B) · a doc in 2 places (= 2 versions) · FSD before the SRS is confirmed · using an LLM with no PROMPT-LIBRARY · sub-projects named `projects/` `modules/` `apps/` · empty folders created in advance · one doc that answers every question

---

## 10 · Links to other skills

Doc status in `docs/BUILD-PLAN.md` → `superuser/status-report` · checklist for the printed version → `assets/doc-set-checklist.md`

**Read more when needed:** [`writer-templates.md`](writer-templates.md): `technical-writer` doc templates (tutorial · API reference · release notes · for README see `project-bootstrap`)

**When the guide must go on the web, be searchable and have many versions:** [`docs-site.md`](docs-site.md): choosing MkDocs Material · Docusaurus · Starlight · VitePress · Thai search test results · hosting · Thai fonts


## reference: release-notes.md

<!-- merged from skill `release-notes` on 2026-11-27 · description was: Write user-facing release notes for a version with the technical-writer agent. -->
Use the `technical-writer` agent to create release notes for: **the user's request**

The technical writer should:

1. **Initial Discovery** — gather (unknown → `(รอยืนยัน)`, keep going):
   - Audience (end users, developers, both?)
   - Tone (formal, friendly, technical)
   - Channel (in-app, email, blog, GitHub)
   - Time period covered (date range or version range)

2. **Gather inputs** — source is the commits since the last tag (written per `git-and-review`) plus `CHANGELOG.md`:
   - Commit log since last release (`git log`)
   - Merged pull requests (PRs) with their descriptions
   - Closed issues/tickets
   - Breaking changes noted

3. **Categorize changes:**
   - New features (user-visible)
   - Improvements (existing features enhanced)
   - Bug fixes (with severity context)
   - Breaking changes — every one carries 3 fields: **what changed** · **who is affected** (which users, integrations or versions) · **how to migrate** (steps or link); a field unknown → `(รอยืนยัน)`, never a one-line "X removed"
   - Security updates (Common Vulnerabilities and Exposures (CVE) entries patched)
   - Documentation updates (if significant)

4. **Translate dev-speak to user value:**
   - ผิด: "Refactored auth middleware"
   - ถูก: "Login is now 40% faster" — only with a measured number (before/after, how measured); no measurement → describe the change without a number
   - ผิด: "Fixed null pointer in cart.ts:127"
   - ถูก: "Fixed crash when removing the last item from cart"

   **Thai text:** use the news register (`human-writing` `thai-grammar.md` section 4). No first person. Write each line as subject + verb + object ("ส่งออกรายงานเป็น CSV ได้แล้ว"). End with the version number and the date.
   - ผิด: "ได้มีการปรับปรุงประสิทธิภาพในส่วนของการส่งออก ซึ่งทำให้ผู้ใช้ได้รับประสบการณ์ที่ดีขึ้น"
   - ถูก: "ส่งออกรายงาน 1,000 แถวใช้เวลา 3 วินาที จาก 12 วินาที"
   - ผิด: "เราได้แก้ไขข้อผิดพลาดที่เกิดขึ้นเมื่อผู้ใช้ทำการลบสินค้าชิ้นสุดท้าย"
   - ถูก: "ลบสินค้าชิ้นสุดท้ายในตะกร้าแล้วแอปไม่ปิดตัวเองอีก"

5. **Produce release notes** following the release-notes template in `project-docs/references/writer-templates.md`:
   - Too long; didn't read (TL;DR) highlights at top
   - Feature sections with examples
   - Migration guide for breaking changes
   - Contributors acknowledgment

6. **Generate accompanying communications** (if requested):
   - X / social post draft
   - Email announcement
   - Changelog entry (technical, separate)

7. **Hand-off suggestions:**
   - Marketing copy → `growth-specialist`
   - User docs updates → technical-writer (continue)
   - Migration code examples → `developer`


## reference: technical-docs.md

# Technical docs: table, writing order and who writes what

Read this when choosing the technical doc set or about to write one of them. The summary is in `SKILL.md` sections 2.2–4.

## Technical docs (section 2.2)

This group is **all markdown** and **does not depend on project size**. It depends on what the project contains.

| Doc | File | Answers the question | Needed when |
|---|---|---|---|
| README | `<project-name>/README.md` | How to install and run | **Always** |
| BUILD-PLAN | `docs/BUILD-PLAN.md` | What to build first and next · where we are now | **Always** |
| USER-STORIES | `docs/USER-STORIES.md` | What to build for whom · which story is ready for a sprint · what the AC (acceptance criteria) are | Work runs in sprints or there is a backlog (`requirements-writing`) |
| Sprint plan | `docs/sprints/sprint-NN.md` | Which stories this sprint takes · what the goal is · what the risks are | Work runs in sprints (`/sprint-plan`). One file per sprint; never overwrite old ones |
| AGENT-LOOP | `docs/AGENT-LOOP.md` | How the agent works in a cycle · what the stop condition is | An agent writes code in rounds (`spec-to-code-loop`) |
| API-SPEC | `docs/API-SPEC.md` | What each endpoint accepts, returns and how it fails | There is an API that others call (`api-design`) |
| DATA-DICTIONARY | `docs/DATA-DICTIONARY.md` | What a field means · what values it can take | There is a database or data schema (`database-design`) |
| EVALUATION-POLICY | `docs/EVALUATION-POLICY.md` | What measures whether the output is good enough · what the pass threshold is | Output comes from a model or LLM that is not always right |
| PROMPT-LIBRARY | `docs/PROMPT-LIBRARY.md` | Which prompt is the real one · which version · what changed | An LLM sits on the system's main path |
| ADR | `docs/decisions/ADR-*.md` | Why we chose this way and not the other | A decision will be questioned again (`architecture`) |
| Runbook | `docs/runbook-<topic>.md`, one topic per file | What to do when the system goes down at 2 a.m. | A system is really running and someone is on call |

> **The 4 conditional docs (LLM · API · database) are the ones people forget most often.**
> The team then ends up asking the agent every round "which prompt is the real one" or "what does this field mean".

## Technical track: when to write (section 3)

| Write when | Doc |
|---|---|
| Before the first line of code | README · BUILD-PLAN |
| Before letting an agent work in rounds | AGENT-LOOP |
| When designing the first table | DATA-DICTIONARY |
| When designing the first endpoint | API-SPEC |
| When writing the first prompt that will really be used | PROMPT-LIBRARY · EVALUATION-POLICY |
| When deciding something that will be questioned again | ADR |
| Before going live | Runbook |

> **Write the ADR and DATA-DICTIONARY at decision time, not in the project wrap-up.**
> You can write them afterwards, but the real reasons are gone by then.

## Who writes which doc, with which skill (section 4)

| Doc | agent | skill used |
|---|---|---|
| README · CHANGELOG | `technical-writer` | `project-bootstrap` |
| Project Plan | `project-manager` | `document-design` |
| BRD · user story | `business-analyst` | `requirements-writing` |
| SRS | `system-analyst` | `requirements-writing` |
| FSD | `system-analyst` | `requirements-writing` |
| Architecture | `solution-architect` | `architecture` · `diagrams` |
| ADR | `solution-architect` | `architecture` |
| Test Plan · Test Cases | `qa-tester` | `qa-docs` |
| mockups | `ux-designer` | `ui-craft` |
| User guide (`MAN`) | `technical-writer` | `design-gate/polished-document-style` |
| Runbook | `devops-engineer` | `incidents-and-monitoring` |
| BUILD-PLAN | `project-manager` | `superuser:ground-rules` |
| AGENT-LOOP | `developer` | `spec-to-code-loop` |
| API-SPEC | `system-analyst` | `api-design` |
| DATA-DICTIONARY | `system-analyst` | `database-design` |
| PROMPT-LIBRARY · EVALUATION-POLICY | `developer` | none (pairs with skill `ai-engineering`) |


## reference: writer-templates.md

# technical-writer templates — README · tutorial · API reference · release notes

**Contents:** README · Tutorial Template · API Reference Template · Release Notes Template

Open when you actually have to write this kind of document · put `(รอยืนยัน)` (to be confirmed) on any part you do not know.

## Standard Outputs

### README

There is no README template here — use the single template of `project-bootstrap` (`SKILL.md` item 2 and `assets/starter-files.md`). The 15-section skeleton (9 always present · 6 present when the project has that thing) is in `references/readme-skeleton.md` · commands per language are in `references/readme-by-stack.md`.

### Tutorial Template

````markdown
# Tutorial: Build Your First X in 10 Minutes

> **What you'll learn:** by the end, you'll have built Y and understand Z.

## What You'll Need

- Node.js 22+ (Node 18 หมดอายุ 30 เม.ย. 2568, Node 20 หมด 30 เม.ย. 2569 — endoflife.date ตรวจ 22 ต.ค. 2569)
- A free account at example.com
- 10 minutes

## Step 1: Set Up

Run:
```bash
npx create-thing my-project
cd my-project
```

> **What just happened?** Brief explanation.

You should see:
```
✓ Project created
```

## Step 2: Configure

...

## Step 3: Run It

...

## Congratulations!

You've built X. Try these next:

- [Add feature A](#how-to-add-a) (how-to)
- [Understand B](#concept-b) (explanation)
- [Full API](#reference) (reference)
````

### API Reference Template (per endpoint)

````markdown
## POST `/api/v1/resource`

Create a new resource.

### Authentication

Required. Bearer token in `Authorization` header.

### Request

```http
POST /api/v1/resource HTTP/1.1
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "string (required)",
  "tags": ["string (optional)"]
}
```

### Parameters

| Field | Type | Required | Description |
|-------|------|:--------:|-------------|
| `name` | string | ✓ | Display name, 1-100 chars |
| `tags` | string[] | ✗ | Up to 10 tags |

### Response: 201 Created

```json
{
  "id": "res_abc123",
  "name": "...",
  "created_at": "2025-01-15T10:30:00Z"
}
```

### Errors

| Code | When |
|:----:|------|
| 400 | Validation failed (see body) |
| 401 | Missing/invalid token |
| 429 | Rate limit (60 req/min) |

### Code Examples

```typescript
const res = await fetch('/api/v1/resource', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ name: 'My Resource' })
});
```
````

### Release Notes Template

> Breaking Changes must always come before the other sections (right after Highlights) — the full release notes rules are in the skill `release-notes.md`.

````markdown
# Release v2.1.0 — YYYY-MM-DD

## Highlights

> The TL;DR for busy readers.

- **New:** X feature — try it: `command`
- **Improved:** Y is faster — <measured number only, e.g. p95 login 1.2 s → 0.7 s; drop the number if not measured>
- **Fixed:** Z bug affecting users on platform A

## Breaking Changes

### `api.oldMethod()` removed

**Before:**
```typescript
api.oldMethod(arg)
```

**After:**
```typescript
api.newMethod({ arg })
```

[Migration guide](#)

## New Features

### Feature Name

Description with user-facing benefit.

```bash
# Example usage
command --new-flag
```

[Read the docs](#)

## Improvements

- Faster initial load time
- Better error messages for X

## Bug Fixes

- Fix issue where ... ([#1234](#))
- Resolve crash when ... ([#5678](#))

## Contributors

Thanks to: @alice, @bob, @charlie
````

### Release Notes Template (Thai)

> Same structure as the English version · wording at news register (`human-writing` `references/thai-grammar.md` section 4): no first person · each line has subject + verb + object · numbers must be measured, and if there are none, leave them out · right/wrong examples are in the skill `release-notes.md` item 4.

````markdown
# เวอร์ชัน 2.1.0 — YYYY-MM-DD

## สรุป

- **ใหม่:** ส่งออกรายงานเป็น CSV ได้แล้ว — เมนู รายงาน → ส่งออก
- **เร็วขึ้น:** ส่งออกรายงาน 1,000 แถวใช้เวลา 3 วินาที จาก 12 วินาที
- **แก้แล้ว:** ลบสินค้าชิ้นสุดท้ายในตะกร้าแล้วแอปไม่ปิดตัวเองอีก

## สิ่งที่ต้องแก้ก่อนอัปเดต

### `api.oldMethod()` ถูกถอดออก

**เดิม:** `api.oldMethod(arg)` · **ใหม่:** `api.newMethod({ arg })` · [วิธีย้าย](#)

## ฟีเจอร์ใหม่

### ชื่อฟีเจอร์

ผู้ใช้ทำอะไรได้ 1 ประโยค แล้วตามด้วยตัวอย่างคำสั่งหรือภาพหน้าจอ

## ปรับปรุง

- หน้าแรกโหลดเสร็จใน 1.2 วินาที จาก 2.8 วินาที
- ข้อความแจ้งเตือนตอนอัปโหลดไฟล์ผิดชนิด บอกชนิดที่รับได้แล้ว

## แก้บั๊ก

- ยอดรวมในใบเสนอราคาไม่เพี้ยนเมื่อมีส่วนลดเป็นเปอร์เซ็นต์ ([#1234](#))

## ผู้ร่วมพัฒนา

ขอบคุณ @alice @bob @charlie

เวอร์ชัน 2.1.0 · ออก YYYY-MM-DD
````


---

# skill: product-planning

Use to name a product or app, plan a roadmap or sprint, or copy an app

# product-planning — plan what to build next, sprint by sprint, and learn from each one

> **One rule:** every plan states the outcome it serves and the number it must move. Items without that link wait in the backlog.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Build a roadmap", "quarterly plan", "RICE scores", "success metrics for next half-year" | [`references/product-roadmap.md`](references/product-roadmap.md) (templates: [`references/product-doc-templates.md`](references/product-doc-templates.md)) |
| "Plan sprint 12", "backlog refinement", "what fits in this sprint" | [`references/sprint-plan.md`](references/sprint-plan.md) |
| "How long and how much?", "write a quote", "fixed price or by the hour?" | [`references/estimate-and-quote.md`](references/estimate-and-quote.md) |
| "Write a project proposal", "client pipeline", "which deals do we chase this week?" | [`references/client-pipeline.md`](references/client-pipeline.md) |
| "Run the retro", "what went well, what did not, action items" | [`references/retrospective.md`](references/retrospective.md) |

Scoring files: `templates/rice.json` for RICE and `templates/knapsack.json` for fitting work into a capacity. Sources are in [`references/sources.md`](references/sources.md).

## Steps every part shares

1. Look for the team's existing format first (roadmap, backlog file, last retro). Use it before writing a new one.
2. Do not ask. Decide the choices that change the plan by research + vote (list under ตัดสินใจเอง); write missing facts as `(รอยืนยัน · ผู้ใช้: <what to give>)` and go on.
3. Score items by putting them in a JSON file and running `decision-desk/decision-scoring` (`priority` for RICE, `knapsack` for capacity). Do not do the arithmetic by hand.
4. Save the output to its own file, such as `docs/sprints/sprint-NN.md`. Never overwrite an earlier sprint.

## Check before done

- Each roadmap outcome names a counter-metric that must not get worse, such as refund rate while pushing conversion.
- Confidence is a fraction from 0 to 1, never a percentage.
- A retrospective changes only the retro document and the action items. It does not edit any skill, agent or playbook. Lessons go into the agent team's skills only on a separate order to collect lessons.
- The sprint plan lists only stories with status Ready from the backlog index.
- A roadmap or quarter plan has a section "สิ่งที่ไม่ทำในรอบนี้" naming each item left out and why in one line, because the trade-off is what the reader needs to agree to.

## Parts
| When | Open |
|---|---|
| Naming a product, shop, app or brand | [parts/product-naming/guide.md](parts/product-naming/guide.md) |
| Someone wants an app like another app | [parts/reference-app-research/guide.md](parts/reference-app-research/guide.md) |


## reference: client-pipeline.md

# Client pipeline — project proposal, pipeline and follow-up for consulting work

Use when: a lead asks for a system and we need a project proposal (ใบเสนอโครงการ) · "where do our deals stand?" · "who do we need to chase this week?" · a won deal must turn into a project.

The price itself (breakdown, three-point estimate, buffer, fixed price or T&M, the quote document, change requests) is in [`estimate-and-quote.md`](estimate-and-quote.md). The contract, NDA, code ownership and DPA are in `software-law`. This file is the path between: from first contact to a signed contract and a project kick-off.

## 1 · Stages

Keep one file per deal and one index. Each deal is in exactly one stage.

| Stage | Enter when | Leave when (exit check) | Output |
|---|---|---|---|
| 1 Lead | Someone asks, or we reach out | We know the problem, who decides and the rough budget or timing | Lead note |
| 2 Discovery | A call or meeting is booked | Problem, goal, users, current system, constraints and decision date written and confirmed by the client | Discovery note · NDA first if they will show internal data (`software-law` → `nda.md`) |
| 3 Proposal | Discovery confirmed | Proposal and quote sent | Proposal (section 2) + quote (`estimate-and-quote.md` §5) |
| 4 Negotiation | Client replied with questions or changes | Scope, price and terms agreed in writing | Revised quote · contract draft (`software-law` → `dev-contract-sla.md`) |
| 5 Won | Contract signed and first payment terms set | Kick-off held | Project folder, backlog, first sprint (`sprint-plan.md`) |
| × Lost / On hold | Client said no, or no reply after the follow-up rule | — | One line why, for the review in section 4 |

## 2 · Project proposal (ใบเสนอโครงการ) outline

A proposal explains why and what; the quote states the price and terms. Send both, the quote as an annex.

1. The client's problem in their words, and the outcome they want (a number if they gave one).
2. What we propose: the solution in plain language, with one simple diagram if it helps (`diagrams`).
3. Scope: in and out, phased if large (phase 1 small enough to decide fast).
4. How we work: milestones, demos, who the client needs to provide and when.
5. Team and relevant past work.
6. Timeline summary and price summary, pointing to the quote.
7. Risks and assumptions, each with what happens if it turns out wrong.
8. Next step and the date the offer is valid until.

Write it with `human-writing`; lay it out with `document-design` when it goes out as Word or PDF.

## 3 · Tracking and follow-up

Deal index columns: `| ดีล | ลูกค้า | ขั้น | มูลค่าประมาณ | โอกาส (0–1) | ติดต่อล่าสุด | ทำต่อ | วันที่นัด |` (deal · client · stage · estimated value · chance as a fraction · last contact · next action · due date).

- Every open deal has a next action and a date. A deal without one is stale; list stale deals at the top of the weekly review.
- Follow-up rhythm after a proposal is sent `(ตัวอย่าง · a starting habit, not a measured value)`: day 3 check it arrived · day 7 offer a call · day 14 ask whether to close or hold · then move to On hold.
- Weighted pipeline = sum of value × chance, by expected close month. Use it for capacity planning only; chance is a guess, so show it as a range when presenting.
- Client contacts are personal data: keep only what the deal needs, in one place, and delete lost leads' details after a set period (`pdpa-compliance`).

## 4 · Monthly review
- Win rate by stage reached and by source of the lead.
- Lost reasons grouped (price · timing · scope · went with someone else · no reply).
- One change to try next month, written as an action item.

## Sources

No official standard governs a sales pipeline; the stages and rhythm above are common consulting practice written for this plugin (`(รอยืนยัน)` as numbers to adjust per team). Rules with legal effect are linked to `software-law` and `pdpa-compliance`, which carry their own sources and check dates.


## reference: estimate-and-quote.md

# Estimate and Quote

Use when someone asks "how long and how much will this take?", "write me a quote", or "fixed price or by the hour?". Turns a scope into a range, a buffer, a price, and change-request terms.

## 1. Break the work down

1. List the deliverables the customer will see, then split each into tasks of about 1 to 3 days. If a task is bigger, split again. If it is unknown, make a short spike (timeboxed research) and estimate that.
2. Include the work people forget: testing, bug fixing, deploy, data migration, meetings and review, documentation, handover.
3. Write assumptions next to the list: what the customer supplies (content, accounts, designs), which integrations exist, how many review rounds, which devices and browsers. An estimate is only valid under its assumptions.
4. List what is out of scope in plain words.

## 2. Estimate each task as a range (3 points)

Give three numbers per task: **a** optimistic, **m** most likely, **b** pessimistic.

- Expected = (a + 4m + b) / 6. Spread (standard deviation) = (b − a) / 6. For a sum of independent tasks, add the expected values, then take the square root of the sum of squared spreads. About a 90% interval is expected ± 1.645 × spread. Source: Wikipedia, Three-point estimation. Only 1 source was opened (รอยืนยัน · agent: open PMBOK or a university text for the PERT weights).
- Worked example (ตัวอย่าง): a = 2, m = 4, b = 12 days gives expected (2 + 4×4 + 12) / 6 = 5.0 days and spread (12 − 2) / 6 = 1.7 days. The long tail is why 5.0 is higher than the most likely 4.
- Show the customer a range ("6 to 9 weeks"), not one number. A single figure sounds like a promise.
- Ask the developers, not only the manager. Estimate effort first, then convert to calendar time with real availability (days per week, holidays, other work).

## 3. Add risk buffer

- Give each risk a line: what could go wrong, how likely, how many days it costs. Add the likely cost as a named buffer line, not hidden inside task numbers.
- Raise the buffer when requirements are vague, a third-party API or new tool is involved, the customer answers slowly, or the team has not done this kind of job before. The size is a judgement; agree it with the owner. No standard percentage is claimed here (รอยืนยัน · agent: GAO Cost Estimating and Assessment Guide or a PMI source on contingency; the GAO PDF did not download this round).
- Keep a record of past estimates against actuals, and use the ratio to calibrate the next one.

## 4. Pick the contract type

| | Fixed price | Time and material (T&M) |
|---|---|---|
| Customer pays | An agreed price for an agreed scope | Hours worked × rate, plus approved expenses |
| Cost risk sits with | The builder | The customer |
| Fits when | Scope is clear and stable | Scope is unclear, or will change as you learn |
| Needs | Detailed spec, acceptance criteria, change-request rules | A cap or budget alert, regular time reports |

Source for the logic: the US Federal Acquisition Regulation (FAR). Fixed price fits when requirements are reasonably definite and a fair price can be set up front (FAR 16.202-2). It puts maximum risk and full responsibility for costs on the contractor (FAR 16.202-1). T&M is for when it is not possible at the start to estimate accurately the extent or duration of the work, and it carries a ceiling price that the contractor exceeds at its own risk (FAR 16.601). FAR governs US government buying; use it for the logic, not as Thai law. For Thai contract and tax wording, ask a lawyer or accountant (รอยืนยัน · agent: check with the owner's counsel).

Middle paths: a fixed price for phase 1 (discovery or a first release), then T&M or a new fixed price for later phases; or T&M with a not-to-exceed cap.

Price = effort (expected + buffer) × rate + third-party costs (hosting, licences, stock assets) + margin. Show the customer the total and the phases.

## 5. Write the quote

A quote has: customer and project name · date and validity period · scope as a deliverable list · assumptions · exclusions · timeline with milestones · price and payment steps tied to milestones · what counts as acceptance and how long the customer has to review · warranty or bug-fix period · change-request rule · who owns the code and when.

Sample wording for a Thai customer (ตัวอย่าง):

> ใบเสนอราคานี้ครอบคลุมเฉพาะงานตามรายการในข้อ 1 และอยู่ภายใต้สมมติฐานในข้อ 2 หากขอบเขตหรือสมมติฐานเปลี่ยน ทีมจะประเมินผลกระทบต่อราคาและเวลาเป็นลายลักษณ์อักษรก่อนเริ่มงานส่วนที่เปลี่ยน
> ราคามีผลถึงวันที่ ... งวดชำระเป็นไปตามตารางในข้อ 5

## 6. Scope and change requests

- Scope is the written deliverable list plus the exclusions. Anything not in it is a change.
- Each change request records: what is asked, who asked, the effect on days, price and date, and who approves. Work on it starts only after written approval (an email or chat message is enough if both sides agreed).
- Small fixes inside a stated allowance (for example, review rounds in the assumptions) are not changes. State the allowance in the quote.
- Under T&M the same rule works as a budget alert: tell the customer when 80% of the budget is used (a suggested habit, not a standard).
- The change-request process is common practice; no official source was opened for it (รอยืนยัน · agent: open PMBOK or Scrum Guide text on change control).

## Sources

- [Wikipedia: Three-point estimation](https://en.wikipedia.org/wiki/Three-point_estimation) · viewed 2026-11-29
- [Wikipedia: PERT](https://en.wikipedia.org/wiki/Program_evaluation_and_review_technique) · viewed 2026-11-29
- [FAR 16.202-1 Firm-fixed-price contracts: description](https://www.acquisition.gov/far/16.202-1) · viewed 2026-11-29
- [FAR 16.202-2 Firm-fixed-price contracts: application](https://www.acquisition.gov/far/16.202-2) · viewed 2026-11-29
- [FAR 16.601 Time-and-materials contracts](https://www.acquisition.gov/far/16.601) · viewed 2026-11-29


## reference: product-doc-templates.md

# Product document templates — vision · roadmap · PRD brief

**Contents:** Product Vision Statement · Polished Roadmap · Product Requirements Document (PRD) Brief

Open this only when you actually need to write this kind of document · put `(รอยืนยัน)` (awaiting confirmation) on anything you do not know

- [Product Vision Statement](#product-vision-statement)
- [Polished Roadmap](#polished-roadmap)
- [Product Requirements Document (PRD) Brief](#product-requirements-document-prd-brief)

## Standard Outputs

### Product Vision Statement

```markdown
# Product Vision: <Product Name>

## Vision (5-year)
> One sentence describing what the product will become.

## Mission (1-year)
> One sentence describing what we'll achieve this year.

## Target User
- Primary persona: ...
- Their key job-to-be-done: ...

## Differentiation
- We are NOT: ...
- We ARE: ...
- Why we win: ...
```

### Polished Roadmap

```markdown
# Product Roadmap: <Product> — Q1-Q4 <YYYY>

| | |
|--|--|
| **Document Type** | Product Roadmap |
| **Version** | 1.0 |
| **Status** | Draft |
| **Product Owner** | @pm-name |
| **Time Horizon** | 12 months |

---

## Strategic Themes

| Theme | Why It Matters | Success Metric |
|-------|---------------|----------------|
| Activation Lift | Conversion is 30% below industry | +15% activation rate |
| Monetization | Unlock paid tier | $XXk Monthly Recurring Revenue (MRR) by Q4 |
| International | Expand to APAC | 3 new locales |

## Quarterly Plan

> รูปไทม์ไลน์ (Gantt) วาดตามแบบประจำบ้านของ skill `diagrams` — เอกสารโปรเจกต์ไม่ใช้ Mermaid ค่าเริ่มต้น · ข้อมูลที่ใช้วาด:

| Theme | งาน | เริ่ม | ยาว / ต่อจาก |
|-------|-----|-------|--------------|
| Activation | Onboarding redesign | `<YYYY>`-01-01 | 60 วัน |
| Activation | Free trial extension | ต่อจาก Onboarding redesign | 30 วัน |
| Monetization | Pricing experiments | `<YYYY>`-02-01 | 45 วัน |
| Monetization | Paid tier launch | ต่อจาก Pricing experiments | 30 วัน |
| International | Asia-Pacific (APAC) research | `<YYYY>`-03-01 | 30 วัน |
| International | JP/KR/TH localization | ต่อจาก APAC research | 90 วัน |

## Feature Prioritization (RICE)

| Feature | Reach (users / quarter) | Impact (0.25–3) | Confidence | Effort (person-months) | RICE Score | Priority |
|---------|:-----:|:------:|:----------:|:------:|:----------:|:--------:|
| Onboarding redesign | 10,000 | 2 | 80% | 2 | 8,000 | P0 |
| Paid tier | 5,000 | 3 | 90% | 3 | 4,500 | P1 |
| Mobile app | 8,000 | 1 | 60% | 4 | 1,200 | P2 |

> **RICE = (Reach × Impact × Confidence) / Effort** — ตัวเลขข้างบนเป็นตัวอย่างสมมติ · Impact ใช้สเกล 0.25 / 0.5 / 1 / 2 / 3 · Effort เป็นคน-เดือน (ตรงกับ `SKILL.md` ข้อ 4)

## Out of Scope (This Year)

- Enterprise Single Sign-On (SSO) (revisit Q1 next year)
- AI chatbot (waiting for market signal)

## Key Metrics Dashboard

| Metric | Current | Q1 Target | Q4 Target |
|--------|--------:|----------:|----------:|
| Activation rate | 18% | 25% | 35% |
| MRR | $50k | $80k | $200k |
| Net Promoter Score (NPS) | 32 | 40 | 50 |

## Strategic Risks

| Risk | Likelihood | Impact | Mitigation |
|------|:----------:|:------:|------------|
| Competitor launches similar feature | Medium | High | Speed to market |
| Key engineering hire delayed | Low | Medium | External contractors |

## Sign-off

| Role | Name | Status | Date |
|------|------|:------:|------|
| CEO | @ceo | Pending | — |
| Head of Eng | @eng | Pending | — |
| Head of Sales | @sales | Pending | — |
```

### Product Requirements Document (PRD) Brief

```markdown
# PRD: <Feature Name>

| | |
|--|--|
| **Author** | @pm-name |
| **Status** | Draft |
| **Target Release** | Q2 <YYYY> |

## Problem Statement

> What user problem are we solving? Why now?

## Target User

Primary persona + their context.

## Solution Overview

High-level approach — NOT detailed spec.

## Success Metrics

| Metric | Baseline | Target | How Measured |
|--------|---------:|-------:|--------------|
| ... | ... | ... | ... |

## Hypothesis

> If we build <X>, then <metric Y> will improve by <Z>%, because <reasoning>.

## Out of Scope

What we explicitly are NOT doing in v1.

## Risks & Open Questions

| ID | Item | Owner |
|----|------|------|
| Q1 | ... | @pm |

## References

- User research: [link]
- Competitive analysis: [link]
```


## reference: product-roadmap.md

<!-- merged from skill `product-roadmap` on 2026-11-27 · description was: Build a product roadmap with the product-manager agent — quarterly plan, RICE, success metrics. -->
Use the `product-manager` agent to build a product roadmap for: **the user's request**

The product manager should:

1. **Initial Discovery** — gather (unknown → `(รอยืนยัน)`, keep going):
   - Business strategy / company Objectives and Key Results (OKRs)
   - Target users + key personas
   - Current product state (what exists)
   - Resources (team size, budget)
   - Strategic themes (what matters most)
   - Past learnings (what's been tried)

2. **Define strategic themes** (3-5 max):
   - Each theme = a focus area for the period
   - Each theme has a measurable success criterion, written as an outcome: **จาก X เป็น Y ภายใน Z สำหรับใคร** (e.g. "checkout completion from 62% to 75% by end of Q3 for mobile buyers") — a feature list is not an outcome
   - Each outcome names one counter-metric that must not get worse while chasing it (e.g. refund rate while pushing conversion)
   - Themes should align with company strategy

3. **Generate candidate features:**
   - From user research / feedback
   - From competitive analysis
   - From data / analytics insights
   - From team brainstorming

4. **Prioritize using RICE (Reach, Impact, Confidence, Effort):**
   - **R**each — how many users affected per period
   - **I**mpact — magnitude (0.25 = minimal, 3 = massive)
   - **C**onfidence — how sure are we, as a fraction 0–1 (0.5 / 0.8 / 1), never a percentage
   - **E**ffort — person-days (or hours), same unit for every item
   - Score = (R × I × C) / E — do not compute by hand: put the items in a JSON file and run `decision-desk/decision-scoring` command `priority` (`node decide.mjs priority <file.json>`; example [`templates/rice.json`](../templates/rice.json), verified run: PromptPay 853.33 ranks first). Paste the script's table, not your own arithmetic

5. **Allocate to quarters:**
   - Consider dependencies
   - Balance theme coverage
   - Leave buffer (~20%) for unknowns

6. **Define out-of-scope explicitly:**
   - What we're NOT doing this period and why
   - When we'll revisit

7. **Set measurable goals per quarter:**
   - North star metric
   - Supporting Key Performance Indicators (KPIs) (AARRR framework — Acquisition, Activation, Retention, Referral, Revenue)
   - Leading indicators

8. **Produce polished roadmap document** using `design-gate/polished-document-style` skill:
   - Cover with version/status
   - Strategic themes table
   - Gantt timeline (a figure in the house style of the skill `diagrams` — no Mermaid in project documents)
   - RICE prioritization table
   - KPI dashboard
   - Strategic risk register
   - Sign-off section

9. **Hand-off suggestions:**
   - Detail requirements → `business-analyst`
   - Technical feasibility → `solution-architect`
   - Delivery planning → `project-manager`

**Read more when needed:** [`product-doc-templates.md`](product-doc-templates.md) — product document templates

## References

- [`sources.md`](sources.md) — open to re-check dated figures, prices and rules, and their sources


## reference: retrospective.md

<!-- merged from skill `retrospective` on 2026-11-27 · description was: Run a sprint retrospective covering what went well, what didn't, and action items. -->
> This retro belongs to the **human team**. The result is only the retro document and action items. **Do not edit any skill · agent · playbook.** If the user wants the lessons to go into the agent team's skills, the user must give a separate "รวมบทเรียน" (collect lessons) order (the `learn-from-session` playbook of `superuser`).

Use the `project-manager` agent to facilitate a retrospective for: **the user's request**

The PM should run this structured retro:

## 0 · Look for an existing format first (every time)

Before using the structure or template in this file, check whether the user, the customer or the project already has its own format:

- **Where to look:** the retro format the team used last round (recorded in `docs/retros/` or on the board the user points to) · action items left open from the last round · team size and the main problem of this round
- **Result:** found → use that format (headings, order, field names, running numbers) and say in the answer which file it came from · not found → use the template in this file as a fallback and say that no earlier format was found
- **Every format still needs:** choose the style to fit this round: a normal round can use Start/Stop/Continue · a round with a major event uses a timeline · a quiet team uses write-first-then-speak · always open with the action items left open from the last round

## 1. Set the Stage
Take the following from the conversation and the sprint files (sprint facts and the retro input in step 2); do not ask. Anything missing → write `(รอยืนยัน · ผู้ใช้: <what to give>)` and keep going:
- What was the sprint goal?
- Was it achieved? (yes/partial/no)
- Any major events during sprint?
- What went well — what should we keep doing?
- What didn't go well — what should we stop doing?
- Any ideas to try next sprint, or puzzles we don't understand yet?

## 2. Gather Data (Start/Stop/Continue + Mad/Sad/Glad)

Using the answers from the start question, organize into:

### Went Well (Glad)
What should we **continue** doing?
- ...

### Didn't Go Well (Sad/Mad)
What should we **stop** doing?
- ...

### Ideas to Try
What should we **start** doing?
- ...

### Puzzles
Things we don't yet understand:
- ...

## 3. Generate Insights

For each major theme:
- Why did this happen?
- What's the systemic cause?
- Is this a one-time issue or pattern?

## 4. Decide on Actions

Produce **3-5 concrete action items** (not 20 — focus matters):

| Action | Owner | Due | Success Metric |
|--------|-------|-----|----------------|
| ...    | ...   | ... | ...            |

Rules:
- Each action has ONE owner (not "the team")
- Each action has a due date
- Each action has a way to measure if it worked
- If you can't measure it, it's not a real action

## 5. Close

- Summarize key takeaways (2-3 lines)
- Acknowledge team wins
- Confirm next retro date

## Output Format

```markdown
# Sprint Retrospective: <sprint>

## Contents

- [0 · Look for an existing format first (every time)](#0--look-for-an-existing-format-first-every-time)
- [1. Set the Stage](#1-set-the-stage)
- [2. Gather Data (Start/Stop/Continue + Mad/Sad/Glad)](#2-gather-data-startstopcontinue--madsadglad)
- [3. Generate Insights](#3-generate-insights)
- [4. Decide on Actions](#4-decide-on-actions)
- [5. Close](#5-close)
- [Output Format](#output-format)

**Date:** YYYY-MM-DD
**Facilitator:** ...
**Participants:** ...

## Sprint Goal & Outcome
- Goal: ...
- Achieved: Yes | Partial | No

## What Went Well
- ...

## What Didn't Go Well
- ...

## Ideas to Try
- ...

## Action Items
| Action | Owner | Due | Metric |

## Key Takeaways
- ...

## Carry-over from Last Retro
- Action X: Done | In progress | Not started
```


## reference: sources.md

# Sources · product-roadmap

- Step 2 outcome and counter-metric rule: idea from borghei outcome-roadmap, rewritten.


## reference: sprint-plan.md

<!-- merged from skill `sprint-plan` on 2026-11-27 · description was: Use when the user asks to plan a sprint — backlog refinement, prioritization, capacity (user command). -->
Use the `project-manager` agent to facilitate sprint planning for: **the user's request**

The project manager (PM) should:

1. Read the backlog from the index table in `docs/USER-STORIES.md` (format: `requirements-writing`). Candidates are stories with status Ready. Only if the file does not exist, ask for the backlog — and have `business-analyst` write it into that file first
2. Ask for team capacity (members, days, allocation %)
3. For each story:
   - Verify it has acceptance criteria (AC) (if not, refer to `business-analyst`)
   - Get story point estimate (consult `developer` if needed)
   - Confirm dependencies are clear
4. Propose sprint scope based on capacity: when stories do not all fit, use `decision-desk/decision-scoring` command `knapsack` (`node decide.mjs knapsack <file.json>`; example [`templates/knapsack.json`](../templates/knapsack.json)) — budget = the team's story points, cost = points, value = RICE score, `"must": true` for stories already promised. The script also names the runner-up set; if it is within 10% let the product owner choose
5. Identify risks for this sprint
6. Write the sprint plan to `docs/sprints/sprint-NN.md` (two-digit number, one file per sprint, never overwrite an earlier sprint) with:
   - Sprint goal (one sentence)
   - Committed stories with point totals
   - Daily standup schedule
   - Demo / review date
7. Write back to `docs/USER-STORIES.md`: committed stories get status In sprint and the sprint number in the Sprint column; new estimates go into Points. Stories sent back for missing AC stay Draft
