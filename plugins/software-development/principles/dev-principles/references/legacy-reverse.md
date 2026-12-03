# Principle · Understanding systems with no docs or no source: recovering specs from legacy systems, reverse engineering, and safe framework upgrades
> What you conclude about what a system does must point to evidence for every claim. Fixes and migrations go one piece at a time, the old system keeps working in between, and you only do work you are allowed to do.

## What good work looks like
1. **Capture current behavior with tests before changing anything.** A characterization test records what the code does now, not what it should do. When behavior changes, the test fails at once. This matters most when upgrading a framework or ORM (object-relational mapper), which often changes behavior in ways that are hard to see. · Check by eye: before the first refactor or upgrade commit, tests confirm the real results seen today, including results that look like bugs, and those results carry a note (S1, S2, S3)
2. **Every recovered rule must point back to code or data. Old docs and AI summaries are only leads.** Old docs are often out of date and AI explanations are often off, so always compare with the code. · Check by eye: every rule in the as-is spec cites a file and line, a query, a table, or a recorded result. Rules with no evidence yet are labelled "ยังไม่ยืนยัน" (not confirmed) (S4, S5, S6)
3. **Recover only what users still need. Do not copy every feature of the old system.** The old system carries features nobody uses and outdated steps. Keeping every function is a huge job and often ends in replacing the whole system in one go. · Check by eye: the feature list of the old system says, for each item, whether it is still used or needed and which business result it supports (S7, S8, S9)
4. **Replace piece by piece through a seam or facade, and keep the old system as a fallback until the new part passes checks.** Rewriting the whole system at once often fails. Piece-by-piece change lowers risk, and you can roll back only while the old part still exists. · Check by eye: there is a switch point between old and new routes, every piece has a check that results match before the real switch, and the old part is deleted only after the check passes (S8, S9, S10)
5. **Upgrade one major version at a time, clear every deprecation warning, and read the breaking-change list of every version you cross.** A deprecated API is removed in the next major version. Small steps let you handle each version's changes fully before moving on. · Check by eye: the plan lists every version to pass through (for example, go to the latest 2.7.x before 3.0), deprecation warnings are at zero before a major bump, and every step links to that version's changelog (S3, S11, S12)
6. **Reverse engineer only when you obtained the copy lawfully, for a stated goal (interoperability or good-faith security research), and use what you learn only for that goal.** The legal exceptions in both the EU and the US are narrow. Do not use the information for other goals, do not pass it on, and do not use it to build a program that is substantially similar. The US security-research exception also does not protect you from other laws. · Check by eye: there is a record of who authorized it, how the copy or device was obtained, the purpose, and a scope limited to what is needed. Tests run in an environment that harms no one (S13, S14, S15) · General principle, not legal advice

## Common mistakes
- Refactor or upgrade without tests that capture the old behavior → behavior changes unnoticed and every spot must be checked by hand (S1, S3)
- Treat old docs or AI summaries as the spec → rules that do not exist and wrong file locations get into the new system (S5, S6)
- Promise "everything exactly as it works now" → the effort to capture the old system balloons, the whole system must change at once, and unused features get rebuilt (S7, S9)
- Rewrite the whole system instead of replacing it piece by piece (strangler fig) → it often fails, and users wait long for any benefit (S8, S10)
- Jump several major versions at once, or skip deprecation warnings → removed APIs and conflicting dependencies break the build (S11, S3)
- Delete old tables or code before the new part passes checks → rolling back means restoring objects and replaying data, which costs far more effort and risk (S10)
- Dig deeper than interoperability needs, pass on what you find, or rely on a single exception → risk of copyright violation or breaking other laws (S14, S15)

## Use with
skills: `legacy-spec-recovery` · `reverse-engineering` · `code-craft` · `test-automation` · `requirements-writing` · playbook: `investigation` · `refactor` · `project-docs`

## Sources (checked 2026-11-27)
- S1 · The regression tests nobody writes: capturing how software actually behaves, Stack Overflow Blog (2026-10-22) · https://stackoverflow.blog/2026/10/22/the-regression-tests-nobody-writes-capturing-how-software-actually-behaves/ · Principle 1
- S2 · Legacy Seam, Martin Fowler · https://martinfowler.com/bliki/LegacySeam.html · Principle 1, 4
- S3 · Upgrading Ruby on Rails, Rails Guides · https://guides.rubyonrails.org/upgrading_ruby_on_rails.html · Principle 1, 5
- S4 · Legacy Modernization meets GenAI, martinfowler.com (Thoughtworks) · https://martinfowler.com/articles/legacy-modernization-gen-ai.html · Principle 2
- S5 · Onboarding to a "legacy" codebase with the help of AI, martinfowler.com · https://martinfowler.com/articles/exploring-gen-ai/09-ai-help-onboarding-codebase.html · Principle 2
- S6 · Using GenAI to understand legacy codebases, Thoughtworks Technology Radar · https://www.thoughtworks.com/radar/techniques/using-genai-to-understand-legacy-codebases · Principle 2
- S7 · Legacy migration feature parity (Hold), Thoughtworks Technology Radar · https://www.thoughtworks.com/radar/techniques/legacy-migration-feature-parity · Principle 3
- S8 · Strangler Fig Application, Martin Fowler · https://martinfowler.com/bliki/StranglerFigApplication.html · Principle 3, 4
- S9 · Patterns of Legacy Displacement, martinfowler.com · https://martinfowler.com/articles/patterns-legacy-displacement/ · Principle 3, 4
- S10 · Strangler Fig pattern, Microsoft Learn (Azure Architecture Center) · https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig · Principle 4
- S11 · Spring Boot 3.0 Migration Guide, spring-projects (GitHub wiki) · https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide · Principle 5
- S12 · Upgrade .NET apps overview, Microsoft Learn · https://learn.microsoft.com/en-us/dotnet/core/porting/ · Principle 5
- S13 · 17 U.S.C. § 1201(f) reverse engineering, Cornell LII · https://www.law.cornell.edu/uscode/text/17/1201 · Principle 6
- S14 · Directive 2009/24/EC Article 6 (decompilation), legislation.gov.uk · https://www.legislation.gov.uk/eudr/2009/24/article/6 · Principle 6
- S15 · 37 CFR 201.40(b)(18) good-faith security research, Cornell LII · https://www.law.cornell.edu/cfr/text/37/201.40 · Principle 6
