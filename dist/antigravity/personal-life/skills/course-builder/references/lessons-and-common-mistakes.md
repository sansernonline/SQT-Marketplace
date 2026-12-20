# course-builder · lessons from the Git example and common mistakes

Section 10 lessons (from testing the example in [git-one-day-example.md](git-one-day-example.md)) and section 12 common mistakes, moved out of SKILL.md · open it when you build exercises on a pre-built repo or review a finished course.

## 10 · Lessons from testing the Git example

2 lessons from testing this example apply to every exercise that uses a pre-built repo:

- **A repo where learners undo a change with `git revert`**: make sure no later commit edits a line next to the line being undone. Otherwise `revert` hits a conflict and becomes the conflict lesson too early (seen in testing, 2026-10-23).
- **Warnings that are not errors**, such as `LF will be replaced by CRLF` on Windows: tell learners before they see it. Add `--no-edit` to commands that would open a message editor that beginners cannot close.

## 12 · Common mistakes

- **So many slides that no time is left for hands-on work.** Count time from the schedule, not from the number of slides.
- **An outcome written as "understand Git."** It cannot be checked, so exercises and assessment cannot be designed either.
- **Exercises with only the follow-along stage.** Learners can do it in the room but cannot do it alone back at their desk.
- **A rubric that says "good" and "very good."** Two assessors score the same work differently.
- **A feedback form that asks only about satisfaction.** Next round you do not know what to fix.
- **Installing software on the teaching day.** The first part of the session is lost to fixing machines. Send the install guide and schedule a machine check ahead.
- **Using pictures from search results without checking the license.** See section 9 in references/materials-feedback-online-copyright.md.
