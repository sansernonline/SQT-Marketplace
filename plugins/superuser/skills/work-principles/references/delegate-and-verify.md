# Principle · hand off work, then check the result
> The receiver sees only the brief, and the one who did the work tends to judge it as passing. So a handed-off job needs a complete brief, effort sized to the job, and a different person checking the result.

## What good work looks like
1. **The brief is the receiver's whole context.** The receiver starts from an empty context window and sends back only a summary. If the order is short and vague, the receiver will misread it or repeat what someone else does. Eyeball check: the brief has the goal, the result format wanted, the sources or tools to use, and the boundary of what is not their job (A1, A3).
2. **Split the work so pieces do not overlap.** Anthropic found that without clear boundaries, 3 receivers searched the same topic, 2 of them duplicated each other, and another topic was missed. Eyeball check: read all briefs side by side and confirm no two would produce the same kind of result (A1).
3. **Effort must fit the size of the job.** Agents judge poorly how much effort a job needs, so they over-invest in easy jobs. Anthropic's examples: a simple fact search uses 1 agent with 3–10 tool calls; a comparison uses 2–4 agents; a large job uses more than 10. Eyeball check: the brief states an effort cap (number of receivers, number of rounds) and does not leave it to the receiver (A1).
4. **The receiver gives evidence, not just "done".** A bare "all passed" says nothing. We need to see the command that ran and its output, or a screenshot. Eyeball check: the report contains a command or a file that can be reopened (C1).
5. **The checker must not be the doer.** A checker who never saw the doer's reasoning is not swayed by it. Claude Code has a command that reviews a diff with a fresh subagent that cannot see the conversation. Anthropic uses an LLM judge against set criteria, and uses human testers to catch what automation misses. Eyeball check: the checker's name differs from the doer's, and the checker gets the pass criteria before seeing the work (C1, A1, A2).
6. **Check the final outcome, not each step.** An agent may reach the goal by different valid paths. Forcing a step order leads to wrong verdicts. Eyeball check: the pass criteria are written as the state of the work at the end (A1).

## Common mistakes
- Ordering only "go find out about X" → the receiver reads it too broadly or too narrowly, and overlaps with others (A1).
- No effort cap → the receiver starts many agents for an easy job, or searches without end (A1).
- Letting the doer check their own work → it looks like a pass because they know what they meant to do (C1).
- Passing long results through several hands until they drift → have the receiver save the work to a file and return only the file location (A1).

## Use together with
skills: `handoff` (briefs and hand-offs) · `ground-rules` parts `principle-small-verifiable-steps` (split work into checkable pieces) and `principle-prove-it-works` · how to write a brief: `superuser/references/brief-template.md` · playbooks: `team-project` · `review`

## Sources (checked 2026-11-29)
- A1 · How we built our multi-agent research system, Anthropic · https://www.anthropic.com/engineering/multi-agent-research-system · principles 1, 2, 3, 5, 6 (the agent-count numbers come from this article only)
- A2 · Building effective agents, Anthropic · https://www.anthropic.com/engineering/building-effective-agents · principle 5 (evaluator-optimizer pattern: one builds, another evaluates) · recommends testing in a sandbox and using guardrails
- C1 · Best practices for Claude Code · https://code.claude.com/docs/en/best-practices · principles 4, 5 (ask for evidence as a command and its result · review with a fresh subagent that cannot see the conversation)
- C2 · Create custom subagents, Claude Code docs · https://code.claude.com/docs/en/sub-agents · principle 1 (a subagent works in its own context window and returns only a summary)

Note: "the receiver sees only the brief" rests on A1 and C2 together. Cognition's "Don't Build Multi-Agents", cited in `handoff/references/sources.md`, was not opened this round (รอยืนยัน)
