# course-builder · sections 2–5 (outcomes, schedule, exercises, assessment)

The detail of sections 2 to 5 of `course-builder`, moved out of SKILL.md · open it when you write outcomes, the schedule, exercises or the rubric.

## 2 · Learning outcomes use visible verbs

A learning outcome says what the learner can do that others can see or check, under which conditions, and how well.

Sentence form: **At the end of the course, the learner + visible verb + what they do + condition + criterion.** Example: "Branch, edit a file, and merge back into main alone without opening notes, with no work from the other side lost."

Pick verbs from the revised Bloom's taxonomy, cognitive process dimension, 6 levels (Krathwohl 2002). The level names are not verbs to write into an outcome. Use the verbs in column 3.

| Level | Meaning | Visible verbs | Example in a Git course |
|---|---|---|---|
| 1 Remember | Retrieve relevant knowledge from memory | name · identify · write the command | Name the command that shows file status |
| 2 Understand | Work out the meaning of what was taught, in speech, text and pictures | explain in own words · give an example · compare | Explain how `add` differs from `commit` |
| 3 Apply | Carry out a method in a given situation | use · run · follow the steps · solve a task | Commit 3 changes, with messages saying what changed |
| 4 Analyze | Break into parts and find how the parts relate | distinguish · find the cause · group | Walk through `git log` to find the commit that made the price wrong |
| 5 Evaluate | Judge against a criterion or standard | check against criteria · choose with reasons · critique | Choose between undoing a whole commit and editing one file, with reasons |
| 6 Create | Put parts together into a new whole that works | design · plan · build | Design the team's branch naming rules |

- **Never use "understand," "know," "be aware of," or "be familiar with" as the verb of an outcome**, because they cannot be checked. Ask "If they truly understood, what would they do differently?" and write that instead (Eberly Center, Carnegie Mellon).
- A 1-day course has 3–5 outcomes, mostly at levels 3–4, and at most 1 at level 6, because creating something new takes long hands-on time (แนวของเรา).
- Map every outcome to its teaching session, exercise and assessment in one table. An outcome with no exercise means you taught it but never let learners try it (the alignment table is in section 10).

## 3 · A schedule split into timed sessions

**Assumptions for the training day** (used in the example, not facts): 1 in-company training day in Thailand, 09:00–16:00, with a 15-minute morning break, a 15-minute afternoon break and a 60-minute lunch, leaving 5 hours 30 minutes of real teaching time. For every job, ask the organizer for the real times, because each place differs. Some have an opening ceremony or a group photo that takes extra time.

| Time | Session | Outcome no. | Teach (min) | Hands-on (min) | What happens · what to prepare |
|---|---|---|---:|---:|---|
| 09:00–10:30 | 1 · Session name | 1 | 25 | 65 | Activity · files to hand out |

Rules for arranging sessions (แนวของเรา):

- Talk for at most 20 minutes at a stretch, then let learners do something or answer questions.
- A skills course uses about 30% talking and about 70% hands-on.
- The session after lunch is hands-on work, not lecture.
- Keep a 10% buffer in every session for machine problems and questions.
- Open every session with 3 review questions from the previous session, answered without notes (retrieval practice). Near the end of the day, loop back to use the first session's skill once more (spaced review, or spacing).
- Use the last 20 minutes of the day to review, fill in the feedback form (section 7) and say where to keep practicing.

## 4 · Exercises, from guided to alone

Every skill goes through 4 stages. Do not jump from watching the teacher straight to doing it alone.

| Stage | Teacher does | Learner does | Support given |
|---|---|---|---|
| 1 Watch | Demonstrates on screen, saying thoughts aloud | Watches and takes notes | Every step is on the slides |
| 2 Follow along | Works together one command at a time, pausing at checkpoints | Follows on their own machine | An instruction sheet with every step |
| 3 Do it with help | Walks around, answers when learners ask | Does a new task similar to the earlier one | Starter files · a 3-step hint |
| 4 Do it alone | Gives no help, notes who is stuck where | Does a task on a new topic | None · scored with a rubric |

**Each exercise has all 7 parts:** which outcome · starter files · steps or task · **เสร็จเมื่อ** (done when: a checkable result, such as which command must show what) · a 3-step hint (point the direction, then name the command, then say almost all of it) · an answer key in a separate file · an extension task for those who finish early.

- **Use topics the learners meet at work.** The accounting team uses a financial statement file, the testing team uses test cases. Do not use bare names like `foo` and `bar` (same principle as the real-project rule of `learning-path`).
- **Exercise folders**: number the prefix by session order. Each exercise splits into `problem/` (a task with gaps to fill) · `solution/` (the answer) · `explainer/` (the explanation), with a short README in every folder. Move or renumber with `git mv` so file history is not lost.
- **Multiple-choice questions**: make all options similar in length and shuffle the position of the correct one, so learners cannot guess from how the options look.
- **Try every exercise yourself before teaching**, on the same machine type as the learners, and note the time it takes. Multiply by 3 for a beginner's time (แนวของเรา).

## 5 · Assessment: a rubric with 3–4 levels and sample work

A rubric is a set of criteria for a task that describes what work at each quality level looks like (Brookhart · ASCD).

1. 3–5 criteria, each tied to 1 outcome.
2. 3–4 levels. 4 levels have no middle, so the assessor must decide pass or not yet. 3 levels are faster and suit short tasks (แนวของเรา).
3. Each cell in the table describes what is visible in the work. Do not use bare verdicts like "good," "very good" or "complete."
4. **Sample work for each level (anchor)**: keep 1 real piece per level from the pilot run, remove names, and ask the owner's permission first. Then have 2 assessors score the same set. If they differ by more than 1 level, rewrite the wording in that cell.
5. **Judge pass or fail one criterion at a time, not by total score.** Every criterion must reach the level "can do alone," because a total score lets a strong item cancel out an item the learner cannot do (แนวของเรา).
6. Give the rubric to learners before they start the task, not after scoring.

A pre-test and post-test (the same 5 items) show whether knowledge grew. The rubric shows whether they can really do it. Use both.
