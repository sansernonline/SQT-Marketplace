---
name: course-builder
description: Use when designing a course or workshop you will teach
---

# course-builder · designing a course from the teacher's side

> **The one rule of this skill:** every session in the teaching schedule must point back to one learning outcome, and every outcome must have an exercise and an assessment that show results. If a session cannot point back, cut it.

Use this skill when you are the teacher. When you are the learner, use `learning-path`. The product is 1 `course/` folder: the organizer's brief · learning outcomes · a timed schedule · exercises · rubric · slides and handouts · a post-training feedback form · a post-teaching log.

Numbers labeled `แนวของเรา` (our rule of thumb) are defaults the team chose itself and has not checked against research. Use them as a starting point, then adjust from the post-teaching log (section 7 in references/materials-feedback-online-copyright.md).

## When to use

| Situation | Use |
|---|---|
| Teaching a workshop · in-company training · online course · tutoring a teammate | this skill |
| Wanting to learn something well yourself | `learning-path` |
| Content is ready and you only need slides | `slide-deck` (software-development) |
| Preparing for a certification exam | `learning-path` |
| Teaching ordinary people to use AI in multi-step chat (Loop · Graph · Dynamic) | this skill plans the course, then uses the prompt templates from `superuser:handoff` as exercises |
| Teaching a subject at an institution that has its own course form | fill in the institution's form first, then use sections 2 to 5 of this skill to fill in the content |

## 1 · Know the learners before writing content

Ask the organizer (HR or the team lead) 6 questions in one go, then write the answers to `course/brief.md`.

1. Who is learning, how many, and in what roles?
2. After the course, what can they do at work? The answer is the goal of the whole course.
3. What are they stuck on now? Ask for 1–2 real incidents.
4. How many hours in total, and what are the start and end times?
5. In the room or online? Whose machines? Can they install software themselves?
6. How is it measured? Do you need to submit scores or issue certificates?

Open [references/learners-and-links.md](references/learners-and-links.md) for how to write prerequisites and the learner's goal.

## 2–5 · Outcomes, schedule, exercises, assessment

Open [references/outcomes-schedule-exercises-rubric.md](references/outcomes-schedule-exercises-rubric.md) when you reach each step.

1. **Section 2 · Outcomes**: write each as learner + visible verb + what they do + condition + criterion. Never use "understand," "know," "be aware of," or "be familiar with" as the verb.
2. **Section 3 · Schedule**: timed sessions, each with the outcome it serves written out as `ผลลัพธ์ข้อ N` (not a bare code such as O1, which readers skip), teaching minutes and hands-on minutes. Ask the organizer for the real times.
3. **Section 4 · Exercises**: 4 stages (watch · follow along · do it with help · do it alone); each exercise has all 7 parts, including a checkable **เสร็จเมื่อ**. Try every exercise yourself first.
4. **Section 5 · Assessment**: a rubric with 3–4 levels, judged one criterion at a time, handed out before the task.

## 6–9 · Materials, feedback form, online, copyright

The details are in [references/materials-feedback-online-copyright.md](references/materials-feedback-online-copyright.md) · open it when you reach that step.

| Section | Open when | Core point to remember |
|---|---|---|
| 6 · Teaching materials | Making slides and handouts | Slides are not handouts · details and commands go in the handout · run `thai_tells.py` before printing |
| 7 · Post-training feedback form | Designing the form · reviewing after teaching | At most 7 items, 3 minutes, no name · review within 48 hours · fix at most 3 things per round |
| 8 · Online versus in the room | Teaching online | At most 60 minutes per session · send the install guide 3 days ahead · announce before recording video (numbers are แนวของเรา) |
| 9 · Copyright | Using other people's pictures, text or code · selling or teaching clients | Credit other people's work · paid training should not rely on the teaching exception · no stated license means unusable · not legal advice |


## 10 · Example: a 1-day "Git สำหรับมือใหม่" (Git for beginners) course

The full example is at [references/git-one-day-example.md](references/git-one-day-example.md): 3 outcomes · a table of 4 sessions (95 minutes of teaching, 235 minutes hands-on, about 29% to 71%) · 2 exercise sets · a 4-level rubric · an alignment table · every Git command line really run with Git 2.54 on Windows (2026-10-23).

## 11 · Check before sending

- [ ] Every outcome uses a visible verb, with no "understand," "know" or "be aware of."
- [ ] Every session points to an outcome, and every outcome has an exercise and an assessment in the alignment table.
- [ ] The times in the table add up to the real teaching time the organizer confirmed. If not yet confirmed, write that it is an assumption.
- [ ] Exercises cover all 4 stages, each has a checkable "เสร็จเมื่อ," and every command line has really been run on the same machine type as the learners.
- [ ] The rubric has 3–4 levels, cells describe what is visible in the work, pass or fail is judged one criterion at a time, and it is handed out before the task.
- [ ] Handouts pass `human-writing` and `thai_tells.py` · slides and handouts use the same terms.
- [ ] Other people's pictures, text and code have a source and a license · paid training has no NC work · exercises hold no real personal data.
- [ ] The feedback form has at most 7 items, and the post-teaching review is booked in the calendar.

## Link to other skills

The table of related skills (slides · Word handouts · learners' data · contracts) is in [references/learners-and-links.md](references/learners-and-links.md).

## References

| When | Open |
|---|---|
| Outcomes, schedule, exercises, rubric (sections 2–5) | [`references/outcomes-schedule-exercises-rubric.md`](references/outcomes-schedule-exercises-rubric.md) |
| Materials, feedback form, online, copyright (sections 6–9) | [`references/materials-feedback-online-copyright.md`](references/materials-feedback-online-copyright.md) |
| Prerequisites, learner's goal (section 1) · related skills | [`references/learners-and-links.md`](references/learners-and-links.md) |
| Git example; its 2 lessons for pre-built repos (section 10) · common mistakes (section 12) | [`references/git-one-day-example.md`](references/git-one-day-example.md) · [`references/lessons-and-common-mistakes.md`](references/lessons-and-common-mistakes.md) |
| Re-check dated figures, prices, rules and sources | [`references/sources.md`](references/sources.md) |

- A whole course with several steps → playbook `playbooks/playbook-teach-a-course.md` · what good teaching is → `life-principles` → `references/teaching.md`.
