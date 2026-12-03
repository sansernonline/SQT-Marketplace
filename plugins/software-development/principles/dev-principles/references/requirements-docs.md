# Principle · Requirements and project documents (SRS, FSD, user story, ADR, release notes, README)
> A document must let someone who was not in the meeting understand what will be built, why, and when it counts as done.

## What good work looks like
1. **One requirement covers one thing, reads one way, and can be checked.** A requirement that bundles several things or uses vague words cannot be tested, and teams build it differently. Check by eye: read each requirement and say how you would test it. It has no words like "ง่าย" (easy), "เร็ว" (fast), "เหมาะสม" (suitable), "ฯลฯ" (etc.), and no "และ/หรือ" (and/or) hiding two things (S1, S2, S3)
2. **Every requirement has a reason and a source.** A requirement not tied to a real need becomes extra work and starts endless arguments when scope is cut. Check by eye: you can point to who it came from and which problem it solves, and assumptions are written apart from the requirement (S1, S2, S4)
3. **Each document has one reader and one job.** Readers come for different reasons, and mixing them means nobody finds what they came for. Check by eye: the header names the reader and the question this document answers, and anything outside that job links to another document (S5, S6, S7)
4. **A user story says who wants what and why, in the user's language, and is small enough to finish in one iteration.** It describes a goal, not a screen, so the team can find its own solution. Check by eye: the story names a specific user, names no button or table, and meets INVEST (independent, negotiable, valuable, estimable, small, testable) (S4, S8, S9)
5. **Acceptance criteria are examples that pass or fail, written in business language.** They are agreed before work starts, so everyone knows what done means. Check by eye: each criterion reads "given this condition, when this happens, then this result" (Given-When-Then) with real sample values, and one criterion does not change when the screen changes (S10, S11, S4, S9)
6. **An ADR (architecture decision record) records only hard-to-reverse decisions, with context, rejected options and consequences.** Later readers then do not follow or overturn a decision without knowing why. Check by eye: 1 decision per record, at most 1–2 pages, with a status; a superseded record stays and points to the new one, never overwritten (S12, S13, S14)
7. **Release notes are written for users, not copied from commits, and the version number tells users the effect.** MAJOR.MINOR.PATCH has a fixed meaning: MAJOR when the change cannot work with the old version, MINOR when adding compatible features, PATCH when fixing bugs. Check by eye: every release has a date, newest first, changes grouped by type, and says what users must do for a breaking change (S15, S16, S17)
8. **A README first answers what the project does, how to start, where to get help and who maintains it, then links to long documents.** The README is the first page people see; if it is long and stale, people stop trusting it. Check by eye: a newcomer can install and run the example from the README alone, and long content has moved elsewhere (S18, S19, S7)
9. **Keep documents next to the code, change them with the code, and delete dead ones.** An outdated document misleads more than no document. Check by eye: a code change that alters behavior also changes the docs in the same pull request, and no page lacks an owner (S7, S20, S12)

## Common mistakes
- Vague qualities such as "ระบบต้องใช้งานง่ายและเร็ว" (the system must be easy to use and fast) → cannot be tested or agreed at handover (S1, S2)
- A user story that is a technical task or describes a screen → no user value is visible and the team cannot choose a solution (S4, S8)
- Acceptance criteria written as click-by-click steps → the whole set breaks whenever the screen changes (S10, S11)
- An ADR overwritten in place, or one that drops the rejected options → history is lost and people reopen the same argument (S12, S13, S14)
- Release notes copy commit messages whole, or the version number does not match what users experience → users upgrade and break without warning (S15, S16)
- One document mixes spec, manual and design rationale → nothing can be found and updates miss places (S5, S6, S7)

## Use with
skills: `requirements-writing` · `architecture` · `project-docs` · `legacy-spec-recovery` · `document-design` · `diagrams` · `developer-experience` · playbook: `project-docs` · `new-project` · `feature`

## Sources (checked 2026-11-27)
- S1 · Guide to Writing Requirements (GtWR) v4, INCOSE · https://www.incose.org/docs/default-source/working-groups/requirements-wg/gtwr/incose_rwg_gtwr_v4_040423_final_drafts.pdf · principles 1, 2 (characteristics C1–C9)
- S2 · How to Write a Good Requirement, NASA Systems Engineering Handbook · https://www.nasa.gov/seh/appendix-c-how-to-write-a-good-requirement · principles 1, 2 (one thing, verifiable, vague words, rationale)
- S3 · EARS: Easy Approach to Requirements Syntax, Alistair Mavin · https://alistairmavin.com/ears/ · principle 1
- S4 · User Stories, Atlassian · https://www.atlassian.com/agile/project-management/user-stories · principles 2, 4, 5
- S5 · ISO/IEC/IEEE 29148:2018, ISO · https://www.iso.org/standard/72089.html · principle 3 (defines the information each process must produce)
- S6 · Diátaxis, Daniele Procida · https://diataxis.fr/ · principle 3 (4 kinds of documents by reader need)
- S7 · Documentation Best Practices, Google Style Guides · https://google.github.io/styleguide/docguide/best_practices.html · principles 3, 8, 9
- S8 · INVEST in Good Stories, Bill Wake · https://xp123.com/invest-in-good-stories-and-smart-tasks/ · principle 4
- S9 · The Scrum Guide, scrumguides.org · https://scrumguides.org/scrum-guide.html · principles 4, 5 (Definition of Done, refinement)
- S10 · Given When Then, Martin Fowler · https://martinfowler.com/bliki/GivenWhenThen.html · principle 5
- S11 · Writing better Gherkin, Cucumber · https://cucumber.io/docs/bdd/better-gherkin/ · principle 5 (declarative style, real examples)
- S12 · Documenting Architecture Decisions, Michael Nygard · https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions · principles 6, 9
- S13 · Architecture decision record, Microsoft Azure Well-Architected · https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record · principle 6
- S14 · ADR process, AWS Prescriptive Guidance · https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html · principle 6
- S15 · Keep a Changelog 1.1.0 · https://keepachangelog.com/en/1.1.0/ · principle 7
- S16 · Semantic Versioning 2.0.0 · https://semver.org/ · principle 7 (MAJOR.MINOR.PATCH)
- S17 · Google developer documentation style guide: highlights · https://developers.google.com/style/highlights · principle 7 (clear language, consistent terms)
- S18 · About READMEs, GitHub Docs · https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes · principle 8
- S19 · Make a README · https://www.makeareadme.com/ · principle 8
- S20 · Docs as Code, Write the Docs · https://www.writethedocs.org/guide/docs-as-code/ · principle 9
