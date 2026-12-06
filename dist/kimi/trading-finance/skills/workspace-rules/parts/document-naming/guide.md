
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
<project code>-<type>-<topic>-v<M.m>-<status>.docx
```

| Document type | Format | Example |
|---|---|---|
| Exported file | `<project>-<type>-v<M.m>-<status>.docx` | `ACME-QUOTE-v1.2-APPROVED.docx` |
| Several topics | Add the topic after the type | `ACME-REPORT-sales-v0.3-DRAFT.docx` |
| Version actually sent to the client | Add the date at the very end, in International Organization for Standardization (ISO) 8601 format | `ACME-QUOTE-v1.2-APPROVED-2026-09-25.docx` |
| Markdown document | `<type>-<topic>.md`, lowercase, hyphens | `docs/guide-onboarding.md` |
| Meeting notes (exception: date first) | `YYYY-MM-DD-<topic>.md` | `docs/meetings/2026-09-25-kickoff.md` |

**File name rules:**

- No spaces; use hyphens. Spaces break links and command-line commands.
- **The date is always ISO `YYYY-MM-DD`** and goes at the very end, so sorting by name also sorts by time. The one exception: meeting notes put the date first, because the `docs/meetings/` folder holds only meeting notes, so it sorts by date at once.
- File names are in English even when the content is Thai. This avoids trouble when attaching to email and zipping across systems.
- Never put a person's name in a file name. `-somchai-edit` is a sign that people are not working from one source.
- Never name a file `final` · `final2` · `final_ล่าสุด` · `แก้แล้ว`: nobody can tell which is newer, or what was edited from which version. Use the version, status and revision history instead.

**Check with the script:** `node <this skill's folder>/scripts/doc-name-check.mjs docs/*` → it lists wrong names with a proposed name. To rename many files, add `--plan _to_delete/renames.json` to get a plan without touching files, check or edit the plan, then run `--plan _to_delete/renames.json --apply`. The script does not rename `APPROVED` files, does not overwrite existing files, and does not put received files (`ref/`) in the plan.

---

## 3 · Versions

| Which number goes up | When |
|---|---|
| **major** (1.x → 2.0) | Scope changes · document structure changes · needs a new sign-off |
| **minor** (1.1 → 1.2) | Content added or edited, still the same topic |
| No number change | Typo fixes, layout, but you **must still log it in the revision history** |

- The first version shown to anyone is `v0.1`, and the first version someone signs is `v1.0`.
- **Version numbers only move forward.** Never go back to an old number.
- A file that a system keeps history for has no version number in its name. To refer to a version, use a tag, commit, or version history.

---

## 4 · Status is a different thing from version

| Status | Means | Who may edit |
|---|---|---|
| `DRAFT` | Still being written | The author |
| `REVIEW` | Sent for review, awaiting comments | The author, following the comments received |
| `APPROVED` | Signed off | **No edits.** Raise a new version as DRAFT |

> **Once `APPROVED`, never edit the original file**, even for a typo.
> If you can, the version the client holds and the one we hold will differ, even though the file names match letter for letter.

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
| Figures and images a document uses | `docs/figures/<document>-<what>.png`, lowercase English with hyphens (`srs-cover.png` · `srs-flow-login.png`), so a name says which document it belongs to and what it shows. The HTML or script that rebuilds a figure lives in `docs/figures/src/`, with how to run it at the top of each file. `doc-name-check.mjs` checks exported documents only and prints `skip` for images, so check figure names against this row yourself |
| Folder index | `docs/README.md` holds a table of each file and what it is, with what to read first (DockXI `docs/README.md`, 2026-12-06) |
| Sending by chat or email | Always send a file with the version and status in the name. Never send `เอกสาร.docx` |
