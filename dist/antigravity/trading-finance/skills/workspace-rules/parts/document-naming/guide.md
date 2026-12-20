
# Naming and versioning documents

> **The one rule:** a file that a system already keeps history for (git · Google Docs version history) **must not carry a version in its name.**
> A file that leaves that system **must carry one**, because nothing else can tell you who holds which copy.

## When to use this skill

- Creating a new document that the team or the client will keep.
- Sending a document to people outside the team.
- A folder starts to fill with `final`, `final2`, `ล่าสุด` (latest), `แก้แล้ว` (edited).
- Someone asks "so which version do we go with?"

## When to use another skill instead, or together

| Task | Skill | |
|---|---|---|
| Markdown formatting | `design-gate/polished-document-style` | instead |
| The look of the rendered file | `document-design` (plugin `software-development`) | instead |
| Temporary files during work | `superuser:workspace-rules` | instead |
| Code work: commit messages · version of the **program** · the project document index | `git-and-review` · `cicd-and-release` · `project-bootstrap` (plugin `software-development`) | instead / together |

**The revision-history table template and the standard file-name list** are in `assets/naming-cheatsheet.md`.

---

## 1 · Pick the format before naming

**One test: if someone signs it or it goes outside the team, make it a deliverable file. A document that changes with the work stays markdown in the documents folder (e.g. `docs/`).**

| Document | Format | Reason |
|---|---|---|
| Proposal · quotation · handover report · acceptance certificate · contract (software project document sets → plugin `software-development`) | **docx** | Someone signs it, so the version must be locked |
| User manual | **docx + PDF** | End users can open it on any machine |
| Presentation slides | **pptx** · if html is requested → a single .html file (file type per `slide-deck` in plugin `software-development`) · PDF when the target machine lacks the fonts | |
| Work procedures · internal guides · README · meeting notes · decision records (code work → plugin `software-development`) | **markdown** in the documents folder | It changes often, needs diffs, and is easy to search |

> 🚨 **Markdown source that can be re-rendered is kept permanently in `docs/src/<topic>.md`, then rendered to docx into the documents folder (`docs/`).**
> `docs/` holds exactly one deliverable for that topic, the .docx. No .md or .pdf of the same topic sits beside it.
> On the next revision, edit `docs/src/` and render again. Never open Word and edit by hand (matches `document-design`). The "ต้นฉบับ" (source) line on the cover points to this file.

**Make a PDF only for user manuals, or when the client asks.** Otherwise, one docx.

---

## 2 · File name format

```
<Project>-<type>[-<topic>]-v<M>.<m>[-YYYY-MM-DD].<ext>
```

Everything is lowercase, only `[a-z0-9-.]`, except `<Project>`: the project name exactly as the owner agreed it, from the line in "Where the project name comes from" below (owner 2026-12-10: "ชื่อไฟล์ควรเป็น Capit คือชื่อโปรเจกต์", so `Capit-mockup.html`, not `CAPIT-mockup.html` or `capit-mockup.html`). **No status word** (`-draft` · `-review` · `-approved`) in any name: the number already says it, `v0.x` is a draft and `v1.0` on is finished (section 3). No approval step is needed to reach `v1.0` (owner 2026-12-09: "เปลี่ยนจาก draft เป็นชื่อเฉยๆ ไม่ต้องมี approve").

| Document type | Format | Example |
|---|---|---|
| Finished file | `<project>-<type>-v<M>.<m>.<ext>` with `M` 1 or more | `acme-quote-v1.0.docx` · `acme-quote-v1.1.docx` |
| Draft, still being written or commented on | `v0.x` | `blip-test-cases-v0.3.docx` |
| Several topics | Add the topic after the type | `acme-report-sales-v0.3.docx` |
| Version actually sent to the client | Add the date at the very end, in International Organization for Standardization (ISO) 8601 format | `acme-quote-v2.0-2026-09-25.docx` |
| Markdown document | `<type>-<topic>.md`, lowercase, hyphens | `docs/guide-onboarding.md` |
| Any other file that starts with the project name (mockup · test cases · figures · logo) | `<Project>-<what>.<ext>` | `mockup/Capit-mockup.html` · `assets/figures/Capit-arch-er.png` |
| Meeting notes (exception: date first) | `YYYY-MM-DD-<topic>.md` | `docs/meetings/2026-09-25-kickoff.md` |

**Where the project name comes from.** One place only: the line `- **ชื่อโปรเจกต์:** Capit` under the heading "กติกา" (rules) in `.claude/superuser/CONTEXT.md`, next to the `git อัตโนมัติ` line, because that heading already holds what the owner agreed for the project and the lead reads it at the start of every task (chosen 2026-12-10 by a 3-agent vote, 3 of 3). Every skill that names a file, and `doc-name-check.mjs`, reads that line.

1. The line exists → copy the name letter for letter. Never change its case and never invent a short code (the agent that wrote `CAPIT` guessed).
2. No line yet → take the first `# ` heading of the code folder's `README.md`, up to the first ` - ` ` — ` or `:` (`# Capit` → `Capit`); no code folder → the owner's root folder name up to ` - ` (`Capit - Screen and Video Capture` → `Capit`). Write the line under "กติกา" at once and list the choice under **ตัดสินใจเอง**, so the owner corrects it once.
3. The name in file names holds letters and digits only. A product name with a space (`Speak Go`) is joined as written (`SpeakGo`), listed under **ตัดสินใจเอง**.

**File name rules:**

- No spaces; use hyphens. Spaces break links and command-line commands.
- **The date is always ISO `YYYY-MM-DD`** and goes at the very end, so sorting by name also sorts by time. The one exception: meeting notes put the date first, because the `docs/meetings/` folder holds only meeting notes, so it sorts by date at once.
- File names are in English even when the content is Thai. This avoids trouble when attaching to email and zipping across systems.
- Never put a person's name in a file name. `-somchai-edit` is a sign that people are not working from one source.
- Never name a file `final` · `final2` · `final_ล่าสุด` · `แก้แล้ว`: nobody can tell which is newer, or what was edited from which version. Use the version and the revision history instead.

**Upper or lower case** (researched 2026-12-06, sources at the end of this file). Every source agrees on the rule above case: no spaces, no special characters, one scheme for the whole set. For case itself:

| What | Case | Example | Why |
|---|---|---|---|
| Folders | lowercase, hyphens | `docs/figures/src/` · `docs/meetings/` | Google and Microsoft put file and folder names in lowercase. Linux treats `Docs` and `docs` as two folders while Windows and macOS treat them as one, so mixed case breaks links when the files move |
| Working files: markdown · images · scripts | lowercase, hyphens, except the project name (next row) | `guide-onboarding.md` · `srs-cover.png` | Same reason · the NARA file-naming post also starts from lowercase |
| The project name inside any file name | exactly as the line ชื่อโปรเจกต์ | `Capit-mockup.html` · `Capit-brd-v0.2.docx` | It is a proper noun the owner chose (owner 2026-12-10). One fixed spelling, read from one line, keeps the set consistent, so the Linux-versus-Windows reason above does not apply: there is never a second spelling |
| Files a tool looks for by name | the exact name the tool expects, usually all capitals | `README.md` · `CHANGELOG.md` · `CONTRIBUTING.md` · `SECURITY.md` · `LICENSE` · `AGENTS.md` · `CLAUDE.md` · `.github/ISSUE_TEMPLATE/` · a skill's `SKILL.md` · team files (`CONTEXT.md` · `BUILD-PLAN.md`) · a docs site's `index.md` (lowercase); the full list `doc-name-check.mjs` accepts is `MD_KNOWN` at its top | GitHub finds these by their exact names, and capitals sort them first so people find them (Keep a Changelog) |
| Exported deliverables | lowercase, hyphens, same as working files, except the project name | `acme-report-sales-v0.3.docx` | The St Andrews digital standards and the Purdue College of Liberal Arts (CLA) file-naming guide both say all lowercase separated by hyphens (opened 2026-12-07). The owner asked on 2026-12-07 "why is the case still not the same everywhere", so the earlier capitals house rule is dropped. ISO 19650 examples write codes in capitals, but the summaries opened state no case rule |

- Never keep two names that differ only by case (`Report.md` and `report.md`): Windows and macOS see one file, while git on Linux sees two. To change only the case, rename through a temporary name (`git mv Report.md tmp.md` then `git mv tmp.md report.md`); `doc-name-check.mjs --plan <file> --apply` already does this.
- The project's root folder name belongs to the owner and is left as it is; the code folder inside it follows `workspace-setup` (lowercase, hyphens), even though file names keep the project name's case: a folder name also becomes a repository name and a path in URLs.

**Check with the script:** `node <this skill's folder>/scripts/doc-name-check.mjs docs/* mockup/* qa/*` → it lists wrong names with a proposed name. It reads the project name from the nearest `.claude/superuser/CONTEXT.md` above each file (or `--project Capit`) and flags the project name in the wrong case in any file, `.html` and `.png` included; with no line it checks names as all lowercase and says where to add the line. To rename many files, add `--plan _to_delete/renames.json` to get a plan without touching files, check or edit the plan, then run `--plan _to_delete/renames.json --apply`. The script drops an old status word from a `v0.x` draft, but does not rename finished files (an old name with the word `APPROVED`, or any version from `v1.0` on, such as `v1.0` or `v1.3-draft`, because they have been sent), does not overwrite existing files, and does not put received files (`ref/`) in the plan.

---

## 3 · Versions

Drafts take `0.x`, as in the SharePoint major/minor model (Microsoft Support, "How versioning works in lists and libraries", opened 2026-12-07). From `1.0` on, every number is a finished issue, so anyone can tell a draft from a finished file by the number alone. The author, or the owner, decides when a document is finished; there is no separate approval step (owner 2026-12-09).

| Version | Means | Example |
|---|---|---|
| `v0.1` `v0.2` … | Drafts, still being written or commented on | `blip-test-cases-v0.2.docx` |
| `v1.0` | First finished version | `acme-quote-v1.0.docx` |
| `v1.1` `v1.2` … | Small revisions (wording · typo · a detail that does not change what was agreed) | `acme-quote-v1.1.docx` |
| `v2.0` | Large revision (scope · price · dates · terms, anything the reader must check again) | `acme-quote-v2.0.docx` |

- Every version from `v1.0` on is finished. Only `v0.x` is still a draft.
- A revision gets its new number when it is finished. While it is being written or commented on, it lives in the working file (the source the document is rendered from, or a shared document with its own history), which has no version in its name (last bullet below). Readers comment on that working file; export a numbered file once the revision is done.
- A client who signs or accepts a document does so in the document (signature block · revision history row "ฉบับเซ็นรับ"), never in the file name.
- **Version numbers only move forward.** Never go back to an old number.
- Typo fixes, layout and content edits are still logged in the revision history.
- A file that a system keeps history for has no version number in its name. To refer to a version, use a tag, commit, or version history.

---

## 4 · Status is shown by the version, never by a word

| Version | Status | Who may edit the exported file |
|---|---|---|
| `v0.x` | Draft, being written or sent for comments | The author, who exports the next `v0.x` after changes |
| `v<M>.<m>` with `M` 1 or more | Finished | **No one.** Revise the working file, then export `v<M>.<m+1>` (small) or `v<M+1>.0` (large) |

> **Once a numbered file is sent, never edit it**, even for a typo. Fix the working file and export the next number.
> If you do, the version the client holds and the one we hold will differ, even though the file names match letter for letter.
> Names from before 2026-12-09 carry a status word, such as `acme-quote-v0.3-draft.docx`, `BLIP-TEST-cases-v1.3-DRAFT.docx` or `acme-quote-v1.2-APPROVED.docx`. A `v0.x` draft may drop the word; a file from `v1.0` on was already sent, so keep it as it is and use the plain form from the next issue. The script flags both, and its rename plan skips the second kind.

---

## 5 · The revision history must be in the file

**A file name says only which version this is, not what changed.**
Every exported document must have this table on its first page, or on page 2 right after the cover when it has one, so the cover stays clean (DockXI SRS, 2026-12-06).

```markdown
| เวอร์ชัน | วันที่ | ผู้แก้ | แก้อะไร | เหตุผล |
|---|---|---|---|---|
| 1.2 | 2026-09-25 | สมชาย | เพิ่มบทสรุปผู้บริหาร · ตารางราคาเป็น 12 รายการ | ลูกค้าขอเพิ่มสรุป |
| 1.1 | 2026-09-12 | สมชาย | แก้ระยะส่งมอบจาก 3 วันเป็น 5 วัน | ถามผู้ขนส่งแล้วทำไม่ได้ |
| 1.0 | 2026-09-01 | สมชาย | ฉบับเซ็นรับ | — |
```

- **The "แก้อะไร" (what changed) column must be concrete.** "Improved the content" helps nobody.
- Put the newest on top. A reader opening the file wants to know what changed last.

---

## 6 · Storage and sending

| Topic | Rule |
|---|---|
| Source | Lives in `docs/src/` of the work, in one place only (code work: `project-docs` in plugin `software-development`) |
| Exported files | Live in the documents folder (`docs/`) or the client's storage, **not the project root** |
| Received files | Keep their original name; never rename. They refer to that name |
| Files mid-conversion | `_to_delete/` (see `superuser:workspace-rules`) |
| Figures and images a document uses | `docs/figures/<document>-<what>.png`, lowercase English with hyphens (`srs-cover.png` · `srs-flow-login.png`), so a name says which document it belongs to and what it shows. A generator that puts the project name in front (the Mermaid engine's `prefix` in `diagrams`) writes it as in section 2: `Capit-arch-er.png`. The HTML or script that rebuilds a figure lives in `docs/figures/src/`, with how to run it at the top of each file. `doc-name-check.mjs` checks an image only when its name starts with the project name (the name's case, the rest lowercase) and prints `skip` for other images, so check those against this row yourself |
| Folder index | `docs/README.md` holds a table of each file and what it is, with what to read first (DockXI `docs/README.md`, 2026-12-06) |
| Sending by chat or email | Always send a file with the version in the name; a `v0.x` number tells the reader it is still a draft. Never send `เอกสาร.docx` |

---

## Sources (opened by the research agents on 2026-12-06)

- [Google developer documentation style guide: Filenames](https://developers.google.com/style/filenames) — lowercase file and directory names, hyphens
- [Microsoft Learn .NET style guide](https://learn.microsoft.com/en-us/contribute/content/dotnet/dotnet-style-guide) — "only lowercase letters, numbers, and hyphens"
- [GitHub Docs: default community health files](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file) — `CONTRIBUTING.md` · `SECURITY.md` and others by exact name
- [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) — "Call it CHANGELOG.md"
- [git-config `core.ignoreCase`](https://git-scm.com/docs/git-config) — set to true on file systems that ignore case
- [NARA Records Express: best practices for file naming](https://records-express.blogs.archives.gov/2017/08/22/best-practices-for-file-naming) — no spaces, starts from lowercase
- [Stanford Libraries](https://guides.library.stanford.edu/c.php?g=1186700) · [Harvard Medical School](https://datamanagement.hms.harvard.edu/collect/file-naming-conventions) · [UK Data Service](https://ukdataservice.ac.uk/learning-hub/data-producer-support/managing-data-during-the-project/file-and-workflow-management/structuringfoldersanddirectories/) · [Smithsonian Libraries](https://library.si.edu/research/best-practices-filenaming-organizing-and-working-data) · [NC State Archives](https://archives.ncdcr.gov/government/digital-records/digital-preservation-and-access/file-naming) — no spaces, be consistent, no case rule
- [St Andrews digital standards, filenames](https://st-andrews.ac.uk/digital-standards/file-standards/filenames) and [Purdue CLA naming conventions](https://www.cla.purdue.edu/resources/digital-media/knowledge-base/best-practices/naming-conventions.html), both opened 2026-12-07 — all lowercase, separated by hyphens. [Microsoft Support, How versioning works in lists and libraries](https://support.microsoft.com/en-US/SharePoint/lists/documents-and-library/how-versioning-works-in-lists-and-libraries), opened 2026-12-07 — drafts 1.1 1.2 1.3, published as 2.0
- [Symetri: ISO 19650 file naming update](https://www.symetri.co.uk/insights/blog/iso-19650-file-naming-update) — codes written in capitals in its examples; the National Annex itself was not opened
