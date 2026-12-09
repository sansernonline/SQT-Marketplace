---
name: project-bootstrap
description: Use when starting a repository
---

# Project bootstrap

> **The one rule:** someone who has never seen this project must be able to run it within **30 minutes**,
> reading only `README.md` and asking nobody.

## When to use this skill

Starting a new repository · a newcomer needs half a day before the project runs · a pull request shows a whole-file diff because formatters disagree · nobody knows where the documents are

Not for: build and deploy pipeline → `cicd-and-release` · per-environment settings and secrets → `web-service-essentials` · choosing an architecture → `architecture` · test framework → `test-automation` · naming documents → `workspace-rules/document-naming`

---

## 1 · Folder layout

**The root (the folder the user opens) follows `project-docs` → `references/project-doc-set.md` item 1, layout B.** The root tree, the ecosystem layout and the SuperUser file locations (`.claude/superuser/`) are defined there and only there. Code lives in `<project-name>/`. For its inner layout, the `extension/` folder, per-stack exceptions, layout A and the stray-folder fix, open [`references/folder-layout.md`](references/folder-layout.md).

**Code folder name.** Take the project folder name, lowercase it, and turn each run of spaces and punctuation into a single `-`:
`Lumio - Light Meter/` → `lumio-light-meter/`
Run every build, test and run command from inside this folder. In languages that force a package-name format (Dart `name:` in pubspec · Python package), keep naming the package by the language's rules, because this rule governs only the folder name.

**Root rules (the top level of the project folder):**
- Hold only what is in the `project-docs` → `references/project-doc-set.md` item 1 layout. Exceptions are declared in the project's README. README, CHANGELOG and config files live in the repo. Received `.docx`/`.xlsx` files go in `ref/`. Ones we write go in `docs/`.
- **Temporary files never live at the root.** If a temp file an agent created lands at the root, move it into `_to_delete/` at once.
- Folder and file names in the repo are lowercase with hyphens and no spaces. **The exception is a language with its own convention.** Follow that language.

---

## 2 · README — broad outline, then survey the project before choosing sections

Open [`references/readme-workflow.md`](references/readme-workflow.md) before writing a README: layer 1 outline, layer 2 survey (record it in `_to_delete/readme-survey.md`), layer 3 choice of sections.

> **Every command must have been run on a clean machine.** Most READMEs are wrong because the author
> already has everything on their own machine and cannot see the missing steps.
>
> **1 install command, 1 run command.** If there are 12 steps, write them as `scripts/setup.sh`.

---

## 3 · CHANGELOG

Keep a Changelog 1.1.0, with `[ยังไม่ปล่อย]` always on top. Open [`references/changelog-rules.md`](references/changelog-rules.md) for the heading order and the table that says when one is needed.

---

## 4 · Formatters and linters · 5 · Dependencies

Set up `.editorconfig`, `.gitattributes` (`end_of_line = lf`), a formatter and a linter, and have CI check them. Always commit the lock file. Open [`references/formatters-and-dependencies.md`](references/formatters-and-dependencies.md) for the details.

---
## 6 · Checklist when opening a new project

Tick `[x]` only for items you **ran or opened in this round**. For an item not yet built or run, write `[ ]` and say what is pending. For an item that does not apply to this project, write `N/A — <reason>`.

- [ ] `README.md` answers the layer 1 questions the project has content for · sections and commands come from the layer 2 survey results (`_to_delete/readme-survey.md` exists) · commands have been run on a clean machine
- [ ] `.claude/superuser/CONTEXT.md` section "กติกา" has the line `- **ชื่อโปรเจกต์:** <Name>` with the name the owner agreed, in its exact case, before the first file is named (`workspace-rules/document-naming` section 2) · the README `# ` heading starts with the same name
- [ ] The root matches the layout in `project-docs` → `references/project-doc-set.md` item 1 (repo named as the lowercase project name joined by `-` · an ecosystem uses `ecosystem/`) and has no temp files or `.docx` at the root
- [ ] Add-ons and sub-programs of the app live in `<project-name>/extension/<name>/`, each with its own README and a CI build, or `N/A` when the app has none
- [ ] `.env.example` lists every value with comments. If the project reads no environment variables at all (for example an offline mobile app), do not create it, but write "ไม่มีค่าตั้งภายนอก" (no external settings) in the README
- [ ] `.editorconfig` · `.gitattributes` · formatter · linter are set up, and CI checks them
- [ ] `.gitignore` covers `.env` · build folders · `_to_delete/` · Android: `key.properties` · `*.jks` · `*.keystore`
- [ ] `docs/README.md` is an index, with an owner for each document
- [ ] `CHANGELOG.md` has an "ยังไม่ปล่อย" heading waiting
- [ ] At least 1 test runs and passes, to prove the layout works
- [ ] `main` is protected and needs a pull request and CI. A repo with no remote, or a solo repo, may skip this, but must write the reason in the README and run tests and the linter before each commit instead.
- [ ] **Have someone who did not set up the project follow the README, and time them**

---

## References

| When | Open |
|---|---|
| Choosing the inner layout, `extension/`, layout A, or the `docs/README.md` index | [`references/folder-layout.md`](references/folder-layout.md) |
| Choosing code, test and file-name layout per stack | [`references/code-folder.md`](references/code-folder.md) |
| Writing a README (outline · survey · sections) | [`references/readme-workflow.md`](references/readme-workflow.md) · [`references/readme-skeleton.md`](references/readme-skeleton.md) · [`references/readme-by-stack.md`](references/readme-by-stack.md) |
| Writing a CHANGELOG entry | [`references/changelog-rules.md`](references/changelog-rules.md) · [`references/changelog-examples.md`](references/changelog-examples.md) |
| Setting up formatters, linters, lock files, a new library | [`references/formatters-and-dependencies.md`](references/formatters-and-dependencies.md) |
| File templates | `assets/starter-files.md` |

Temp files → `workspace-rules/temp-file-discipline` · commits that can build a CHANGELOG → `git-and-review` · before adding a dependency → `code-craft`, `research-with-sources/prior-art-review`
