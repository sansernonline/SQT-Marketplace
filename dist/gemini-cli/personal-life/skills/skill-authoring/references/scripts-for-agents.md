# Scripts for agents · design the output for a model reader

Use when you write a script that a skill or an agent runs, and its output goes back into the model's context. Facts below are from the pages in Sources, viewed 2026-11-29.

## Rules

| Rule | Why |
|---|---|
| Print only what the next step needs. Give a default limit, with paging, a range, a filter or truncation | A tool that returns everything makes the agent read it token by token. Claude Code itself caps tool output at 25,000 tokens by default (Anthropic) |
| When you truncate, say so and say what to do next ("showing 20 of 340; add `--filter` or `--page 2`") | The message steers the agent toward small, targeted calls instead of one broad call |
| Make an error name the cause and the fix. Example: `Field 'signature_date' not found. Available fields: customer_name, order_total, signature_date_signed` | A traceback or a bare code gives the agent nothing to act on. The skill best-practices page asks for verbose, specific validation messages |
| Solve the failure inside the script when the answer is clear (create the default file, use the fallback) and print what you did. Do not just crash and leave it to the model | The best-practices page calls this "solve, don't defer" |
| Name parameters so they cannot be misread: `--user-id`, not `--user` | Anthropic's tool guide asks for unambiguous names and strict input shapes |
| Offer a short and a detailed mode (`--concise` by default, `--detailed` when ids are needed) | In Anthropic's example the concise reply used about a third of the tokens (72 against 206) |
| Say what you did in one line each for changed, skipped and failed, then the count | The agent can tell the run worked without opening a file |
| Choose the output format by testing. JSON, Markdown and plain lines each score differently per task | Anthropic reports the effect varies and tells you to measure on your own cases |
| Justify every constant in a comment. Do not leave magic numbers | If you cannot say why a value is right, the model cannot choose it either |

## Exit code and the last line

- Exit 0 for success, non-zero for failure. A hook is stricter: exit 2 blocks and its stderr goes to the model (see [`hooks-and-commands`](hooks-and-commands.md)). The exit codes of an ordinary script are your own convention, so document them in the skill.
- Put the answer on the last line, such as `OK` or the count of problems. Long output is easy to skim past, and the end is where the agent looks for the verdict. (Our habit, not from a source.)
- On failure print a next step: the command to re-run or the file to open.
- Keep the same output shape on every run so the agent does not relearn it.

## Wiring it into a skill

- Say in the skill whether the agent should run the script or read it ("Run `validate.py`" or "See `validate.py` for the algorithm").
- Use the loop run validator, fix, re-run, and say "continue only when it prints OK".
- For batch or destructive work, have the script write a plan file and validate it before it applies the change.
- Use forward slashes in paths, even on Windows.

## Test on a sample

1. Run the script on a real small input and on one that fails on purpose.
2. Read the output as if you knew nothing else. Can you tell what to do next?
3. Give it to a fresh agent with the skill and watch whether it recovers from the failure without help ([`before-after-testing`](before-after-testing.md)).
4. Count the tokens of the largest realistic output. If it is over a few thousand, add a limit.

## Sources
- [Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) · viewed 2026-11-29 (concise and detailed responses, 72 vs 206 tokens, pagination and truncation with steering text, actionable errors, parameter names, 25,000-token default in Claude Code)
- [Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) · viewed 2026-11-29 (solve don't defer, feedback loops, plan-validate-execute, verbose validation errors, voodoo constants, forward slashes)
