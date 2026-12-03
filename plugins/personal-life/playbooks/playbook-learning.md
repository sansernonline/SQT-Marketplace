# playbook · learning — learn, prepare, read or follow tech news

Use when: one of five variants. **learning-path** (learn a language, framework or concept well enough to use it for real) · **cert-prep** (AWS · Azure · Google Cloud · Kubernetes · Scrum or another certification) · **paper-to-practice** (understand a paper · RFC · long article well enough to use it) · **side-project** (a practice or portfolio project · too many ideas or none) · **tech-radar** (news of the libraries and tools in use · "what changed this week")
Main principles: [`life-principles`](../principles/life-principles/SKILL.md) · [`references/learning.md`](../principles/life-principles/references/learning.md) for learning-path · cert-prep · paper-to-practice · [`references/tech-growth.md`](../principles/life-principles/references/tech-growth.md) for side-project · tech-radar
Main skills: `learning-path` (`references/path-template.md` · `references/cert-prep.md` · `references/paper-to-practice.md`) · `learning-path` part `tech-growth` (`references/side-project-picker.md` · `references/idea-bank.md` · `references/tech-radar.md` · `references/radar-templates.md`) · `thesis-writing` (`references/literature-matrix.md`) when the paper is for a thesis

## ขั้นตอน (Steps — copy into the todo as written; pick the bullet of the variant in use, skip the rest)

1. Open the principle file of the variant first, then gather the input · ใคร: หัวหน้าทีม for learning-path and tech-radar · `tech-mentor` ตัวใหม่ for cert-prep, paper-to-practice and side-project
   - learning-path: find from the information at hand what the user already knows · which real project it can tie to · how much time per week. Put `(รอยืนยัน)` (pending confirmation) on anything unknown. Do not guess values.
   - cert-prep: pull the current official exam guide — topics, weights, format, time — then check that the exam code is still in use.
   - paper-to-practice: read the abstract · main proposal · experiment results, then write the main idea in plain language in 3 sentences.
   - side-project: collect ideas from the user or the idea bank, then score them under `learning-path` part `tech-growth` — learning value · can be finished in 2 weekends · really usable.
   - tech-radar: read the tracked items from the user's radar file. If there is no file yet, build it from the dependencies of the user's project.
2. Narrow it down to what the work needs · ใคร: หัวหน้าทีม for cert-prep and side-project · `tech-mentor` ตัวใหม่ for the rest
   - learning-path: break it into small milestones under `learning-path`. Each step must produce something that runs and ties to the real project.
   - cert-prep: build a gap map — topics the user already knows, does not know yet, and needs a lab for.
   - paper-to-practice: if there is a hard term or sentence, use `learning-path`. When reading an RFC, watch the difference between MUST · SHOULD · MAY.
   - side-project: pick the one the user named at the start. If none, pick the highest score and mark it `(รอยืนยัน)`. Cut the scope down to the part that can be finished.
   - tech-radar: read the official release notes and changelog of each item, from the last round to today. Keep only what affects the user's work — breaking changes · vulnerabilities · features that directly help the work.
3. Make the plan or the material · ใคร: `tech-mentor` ตัวใหม่
   - learning-path: give every milestone an official learning source (the maker's documentation) and a checkpoint for whether to go on or stop.
   - cert-prep: make a weekly plan up to the exam date, based on the time the user has.
   - paper-to-practice: write the smallest sample code that shows the main idea, using the standard library first.
   - side-project: write a "done" definition with 3–5 checkable points.
   - tech-radar: write the radar report from the template — what changed · why it matters · what to do next · what can be skipped.
4. Build and run the first piece · ใคร: `tech-mentor` ตัวใหม่
   - learning-path: build the first milestone as a worked example — code that really runs, with its output.
   - cert-prep: set up practice-exam rounds — take it → review wrong answers → go back and revise that topic, and record the score every round.
   - paper-to-practice: run it for real, and try 1 case where the idea does not work, to see its limits.
   - side-project: set up the minimum project skeleton that runs. Pass any larger code work on to `/software-development:superuser`.
   - tech-radar: no build step. Go straight to step 6.
5. Write the closing note (paper-to-practice only; other variants skip this step) · ใคร: `tech-mentor` ตัวใหม่
   - paper-to-practice: write a short note using the `learning-path` paper-to-practice template — when to use it, when not to.
6. Check the result against the principle file of the variant · ใคร: `reviewer` ตัวใหม่
   - learning-path: every milestone has a verifiable outcome and the total time does not exceed what the user has.
   - cert-prep: every topic in the exam guide is in the plan and study time is split by exam weight.
   - paper-to-practice: rerun the sample code and its failing case, and check the note against the real run.
   - side-project: run the real skeleton and check that every point of the "done" definition can be measured.
   - tech-radar: every item has an official link and a version number.

## Done when

| variant | done when |
|---|---|
| learning-path | The plan is in steps that fit the time, and the first milestone really runs. |
| cert-prep | The plan covers every topic in the official exam guide, and a practice-exam score table is ready to use. |
| paper-to-practice | The sample code runs and passes with its output, and there is a 1-page note. |
| side-project | There is 1 project with a clear "done" definition, and the minimum skeleton runs. |
| tech-radar | A radar report where every item has an official link, and the radar file is updated with this round's date. |
