# Principle · write a skill, agent or playbook
> A good skill is used when it should be, can be followed as written, and is proven to make the work better, not just to look complete.

## What good work looks like
1. **The description says when to use it, not the steps.** The model picks a skill from the description alone. If the description summarises the steps, the model follows the summary instead of opening the body. Eyeball check: the description starts with "Use when" or "ใช้เมื่อ", has words users really type, and has no sequence of steps (S1, S3, S4, S5).
2. **Keep it distinct from neighbouring skills.** With hundreds of skills the model must pick the right one. If two skills cover the same topic, the model swaps them or picks neither. Eyeball check: the description says which job goes to which skill, and the test set has sentences where this skill competes with a neighbour and must win (S1, S2, S3).
3. **Keep the main file short, with only what the model does not already know; put detail in files opened when needed.** Every line in the main file costs space each time the skill opens, while sub-files cost nothing until opened. Eyeball check: the main file is at most 500 lines, every sub-file is linked from the main file with when to open it, and no paragraph explains what the model already knows (S1, S2, S3, S5).
4. **See it fail before you write, then see it pass after.** If you never saw the agent fail without the skill, you do not know the skill teaches something missing. Eyeball check: there are results from a run without the skill and a run with it, on the same sample jobs, done by a fresh agent that did not see the conversation where the skill was written (S1, S3, S4).
5. **Match instruction strength to how fragile the job is, and give reasons instead of shouting.** A job where a mistake does damage needs a direct order. A job that needs judgement needs reasons so the model can think further. A loud order with no reason fixes one problem and worsens another. Eyeball check: every hard rule has a 1-line reason and covers a job that is hard to undo, and there are no all-caps words used only for emphasis (S1, S3, S4).
6. **If a machine can check it, make it a script, not a paragraph.** A script gives the same result every time and uses no context space, while a paragraph hopes the model follows it fully. Eyeball check: a rule that can be written as a regex or a condition lives in `scripts/` or a checker, and the text keeps only what needs judgement (S1, S3, S4).

## Common mistakes
- A description that summarises the steps → the agent follows the summary and skips steps that are in the body (S4).
- Writing a skill from what you think the model lacks, without letting it try first → it teaches what the model could already do, and the real failure is not fixed (S1, S4).
- Testing in the same session where you wrote it → leftover context covers the gaps in the instructions you wrote (S1, S4).
- Putting everything in the main file → it costs context on every call, and the important parts get buried (S1, S5).
- Adding MUST or NEVER each time a problem appears → hard rules contradict each other and the model follows the letter too far (S3, S4).

## Use together with
skills: `skill-authoring` (how to write · checker · eval) · `learn-loop` (lessons from work → skill) · `ground-rules` part `principle-prove-it-works` · playbook: `skill-authoring` (software-development)

## Sources (checked 2026-11-28)
- S1 · Skill authoring best practices, Anthropic · https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices · principles 1, 2, 3, 4, 5, 6
- S2 · Extend Claude with skills, Claude Code docs · https://code.claude.com/docs/en/skills · principles 2, 3 (read about 40,000 of 121,000 characters; the rest is unchecked)
- S3 · skill-creator SKILL.md, anthropics/skills (Apache-2.0) · https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md · principles 1, 2, 3, 4, 5, 6
- S4 · writing-skills SKILL.md, obra/superpowers (MIT) · https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md · principles 1, 4, 5, 6
- S5 · Specification, Agent Skills · https://agentskills.io/specification · principles 1, 3

Note: the 5 sources write mainly about skills. All 6 principles apply to agents and playbooks where the file is an instruction file the model reads. The playbook-specific rules (a check step done by a different person · `ใคร:`) are in `skill-authoring/references/agents-and-playbooks.md` · Principle 2: all 3 sources discuss picking the right skill among others, and none states "one skill does one job" in those words · Principle 5 on giving reasons: S3 says it directly, while S1 and S4 still use hard commands in places, so the principle is worded as "hard commands are fine when the job is fragile"
