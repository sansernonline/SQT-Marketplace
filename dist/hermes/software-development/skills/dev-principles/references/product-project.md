# Principle · Product and project planning: roadmaps, sprints, retrospectives, naming, and learning from reference apps
> The team knows what it is building and for which result, tests risks before investing effort, ships on a time cycle without lowering quality, and gets better every cycle.

## What good work looks like
1. **A roadmap is a list of outcomes or problems to solve, with reasons, not a list of features with ship dates.** A feature list says what to build but not why. The team gets locked into one solution, and success becomes "shipped" instead of "something got better". · Check by eye: every roadmap item states its effect on customers or the business, and most have a metric. An item with only a feature name fails (S2, S3, S4)
2. **Shape the work before committing build time.** Understand the problem and users, test the 4 big risks (will anyone want it, can they use it, can we build it, does the business work) early, and set clear boundaries. Building on untested assumptions often solves an unimportant problem, and sometimes the right answer is "do not build it". · Check by eye: every item accepted into a cycle has a problem statement, evidence about users, the riskiest assumption with the way it will be tested, and a "not doing" list (S5, S6, S7)
3. **Fix the time box, give each cycle one goal, let scope flex, and never lower quality.** Scope grows by itself as details appear. A single goal lets the team cut items without moving the date and without lowering the Definition of Done. · Check by eye: each sprint or cycle has one goal sentence that states the value, a list split into "must have" and "nice to have", planned work within what the team has shown it can do, and no item counted done by skipping the Definition of Done (S1, S8, S9, S10)
4. **Write requirements as user value with testable acceptance criteria, in as much detail as is needed by the time they are used.** The "so that..." part moves the team from what the customer asked for to what the customer needs. Screens or specs made too early lock the design, while a few broad words leave nothing anyone can weigh. · Check by eye: every item names the user and the benefit they care about, has acceptance criteria a tester can follow, and does not lock the UI look before it must (S11, S12, S7)
5. **A retrospective blames no one and ends with the few changes that help most. Each has an owner and goes into the next sprint plan.** If people are blamed, they hide problems. A long fix list usually gets no action, and what is not in the plan never happens. · Check by eye: the notes name no one as at fault, list 1–3 changes each with an owner and a due date, tie them to the next sprint backlog, and follow them up in the next retrospective (S1, S13, S14)
6. **Choose a distinctive name (a coined word, an unrelated word, or a merely suggestive word) over a name that describes the product or is a common word, and search for conflicts before spending money.** A descriptive name gets little protection and is hard to register, and a common word cannot be protected at all. Without a prior search, you may meet an existing rights holder after launch. · Check by eye: the name does more than state the product type, and there is a record of trademark-register and market searches in every country you will sell in (in Thailand, search at the กรมทรัพย์สินทางปัญญา, Department of Intellectual Property) (S15, S16, S17) · General principle, not legal advice
7. **Study reference apps and competitors to learn what works for users and why, then adapt it to your case. Do not copy.** Competitors may be wrong themselves, and what most top sites do may be a common mistake. The goal is to do better, not to look the same. · Check by eye: every pattern taken from a reference app has a reason or evidence (user test results, research), there is a note on how it was adapted to our users, and there is a list of gaps competitors have not filled (S18, S19, S20)

## Common mistakes
- Roadmap is a feature list with ship dates → nobody knows why each item exists and the team is locked into one solution (S2, S3, S4)
- Jump to detailed mockups, or start building on assumptions → designs are hard to change and the team builds the wrong thing (S5, S6, S7)
- Sprint with no goal, or lowering quality to hit the date → work cannot be cut safely and defects pile up (S1, S9, S10)
- Retrospective produces a long fix list with no owners → nothing changes and the same problems return (S13, S14)
- Pick a descriptive name without searching first → weak protection, and a possible rename after launch (S15, S17)
- Copy a competitor's whole set of screens → you inherit their mistakes and are no better than they are (S18, S19, S20)

## Use with
skills: `product-planning` · `product-planning` part `product-naming` · `product-planning` part `reference-app-research` · `requirements-writing` · `project-docs` · playbook: `new-project` · `prototype` · `project-docs`

## Sources (checked 2026-11-27)
- S1 · The Scrum Guide, Schwaber & Sutherland · https://scrumguides.org/scrum-guide.html · Principle 3, 5
- S2 · Product vs. Feature Teams, SVPG (Marty Cagan) · https://www.svpg.com/product-vs-feature-teams/ · Principle 1
- S3 · Outcome-Driven Roadmaps, ProductPlan · https://www.productplan.com/outcome-driven-roadmaps/ · Principle 1
- S4 · Increase Transparency with Outcome-Focused Product Roadmaps, Scrum.org · https://www.scrum.org/resources/blog/increase-transparency-outcome-focused-product-roadmaps · Principle 1
- S5 · The Four Big Risks, SVPG · https://www.svpg.com/four-big-risks/ · Principle 2
- S6 · Discovery Phase, Nielsen Norman Group · https://www.nngroup.com/articles/discovery-phase/ · Principle 2
- S7 · Shape Up ch. 2 Principles of Shaping, Basecamp · https://basecamp.com/shapeup/1.1-chapter-02 · Principle 2, 4
- S8 · What is Sprint Planning, Scrum.org · https://www.scrum.org/resources/what-is-sprint-planning · Principle 3
- S9 · Shape Up ch. 3 Set Boundaries, Basecamp · https://basecamp.com/shapeup/1.2-chapter-03 · Principle 3
- S10 · Shape Up ch. 14 Decide When to Stop, Basecamp · https://basecamp.com/shapeup/3.5-chapter-14 · Principle 3
- S11 · User Stories, Mountain Goat Software (Mike Cohn) · https://www.mountaingoatsoftware.com/agile/user-stories · Principle 4
- S12 · UserStory, Martin Fowler · https://martinfowler.com/bliki/UserStory.html · Principle 4
- S13 · What is a Sprint Retrospective, Scrum.org · https://www.scrum.org/resources/what-is-a-sprint-retrospective · Principle 5
- S14 · Retrospective play, Atlassian Team Playbook · https://www.atlassian.com/team-playbook/plays/retrospective · Principle 5
- S15 · Fact Sheet: Selecting and Registering a Trademark, INTA · https://www.inta.org/?p=909 · Principle 6
- S16 · 4.6 The Spectrum of Distinctiveness, OpenStax Introduction to Intellectual Property · https://openstax.org/books/introduction-intellectual-property/pages/4-6-the-spectrum-of-distinctiveness · Principle 6
- S17 · Selecting Good Trademarks, FindLaw · https://corporate.findlaw.com/intellectual-property/selecting-good-trademarks.html · Principle 6
- S18 · Competitive Usability Evaluations, Nielsen Norman Group · https://www.nngroup.com/articles/competitive-usability-evaluations/ · Principle 7
- S19 · Research Methodology, Baymard Institute · https://baymard.com/research/methodology · Principle 7
- S20 · Guide to Competitive Analysis in UX Design, Adobe XD Ideas · https://xd.adobe.com/ideas/process/user-research/guide-to-competitive-analysis-ux-design · Principle 7
