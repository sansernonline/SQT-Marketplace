# CLAUDE.md and memory · what goes where, how long, which wins

Use when you write, audit or trim a `CLAUDE.md`, or decide whether a lesson belongs in `CLAUDE.md`, auto memory, a rule file, a skill or a hook. Facts below are from the pages in Sources, viewed 2026-11-29.

## Where a thing belongs

| It is | Put it in | Why |
|---|---|---|
| A fact Claude needs in every session: test and build commands, project layout, "always do X" | `CLAUDE.md` | Loaded at the start of every session |
| A personal preference for every project | `~/.claude/CLAUDE.md` | Only you, all projects |
| A personal preference for one project (sandbox URL, test data) | `CLAUDE.local.md` at the project root, in `.gitignore` | Loads next to `CLAUDE.md`, not shared |
| A rule for part of the code (one folder, one file type) | `.claude/rules/<topic>.md` with a path scope | Loads only when matching files are open |
| A multi-step procedure | A skill | Loads only when called |
| A rule that allows no exception | A hook or a permission rule | `CLAUDE.md` is context, not enforced configuration; extra emphasis does not fix a line Claude keeps missing |
| A correction Claude learns by itself | Auto memory (`MEMORY.md` plus topic files) | Claude writes it; machine-local; not shared across machines |
| The owner's working style for the `superuser` plugin | AMEM `preference` pages, copied to `~/.claude/superuser-style.md`, through [`guide.md`](../guide.md) | Kept apart from `CLAUDE.md` so the plugin can be shared |

Add a line to `CLAUDE.md` when Claude makes the same mistake a second time, a review catches something Claude should have known, you type the same correction as last session, or a new teammate would need the same context.

## What a good line looks like

- Concrete enough to check. Write "Run `npm test` before committing", not "Test your changes".
- Only what Claude cannot work out from the code: how to confirm work (exact commands, how to run one test), places where the code misleads, decisions not in the repo, anything already corrected twice.
- Leave out obvious facts ("`UserService` handles users"), generic advice ("use meaningful names"), one-off fixes (a commit hash), and long explanations of well-known standards.
- Group lines under headers and bullets. Do not write dense paragraphs.
- Two lines that contradict each other: Claude may pick either one. Remove the old one.
- A note for human maintainers goes in a block-level HTML comment; it is stripped before loading and costs no tokens.

## How long

| File | Official limit | This set's own cap |
|---|---|---|
| Any `CLAUDE.md` | Aim under 200 lines; longer files reduce adherence. The whole file is read if it is 4 MiB or smaller | Project 40 lines, `~/.claude/CLAUDE.md` 60 lines (`context-budget/references/settings.md`; stricter than the docs) |
| `MEMORY.md` (auto memory) | Only the first 200 lines or 25 KB load at session start; keep one line per entry and move detail to topic files | Same |
| Imports with `@path` | Do not save context: imported files load with the file that imports them | Use a rule file with a path scope instead |

Topic files of auto memory are not loaded at startup; Claude reads them when needed.

## Which one wins

- All discovered files are joined into context, not overridden. Order runs from the filesystem root down to the working folder, and `CLAUDE.local.md` comes last in each folder. The text read last sits closest to the task, so a project line is read after a user line.
- Reading order is not a ruling. When two lines conflict, fix the conflict. Do not rely on position.
- Managed policy (`/etc/claude-code/CLAUDE.md` on Linux, `C:\Program Files\ClaudeCode\CLAUDE.md` on Windows) applies to everyone in the organization.
- In this set, the user's latest message beats the style file, and the style file beats a playbook default ([`guide.md`](../guide.md)).

## Audit and revise after a session

1. Read the file in full. Run the commands it lists and check that the paths exist.
2. Score it on 6 questions (the official claude-md-improver rubric, 100 points): commands and workflows 20 · architecture clarity 20 · non-obvious patterns 15 · conciseness 15 · currency 15 · actionability 15.
3. Write a short report first. Do not edit yet.
4. Propose targeted changes, each as a quoted diff with a reason, then wait for the user's answer. In Claude Code, `/doctor prompt-audit` does a similar scan for outdated or conflicting instructions and proposes edits without applying them.
5. Apply only what the user accepted. Keep the existing structure.
6. Most revisions remove lines. Cut what a newer model no longer needs, what the code shows, and what has gone stale.

Never put secrets or customer data in a `CLAUDE.md`: it is often shared through version control.

## Sources
- [How Claude remembers your project](https://code.claude.com/docs/en/memory) · viewed 2026-11-29 (locations, load order, 200-line target, `MEMORY.md` limits, `.claude/rules`, `/doctor prompt-audit`)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) · viewed 2026-11-29 (what to keep short, hook for rules without exceptions)
- claude-md-improver skill, `claude-md-management` plugin, local official marketplace copy · read 2026-11-29 (rubric, report before edit, what not to add)
