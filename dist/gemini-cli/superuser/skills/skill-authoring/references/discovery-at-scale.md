# Measuring discovery as the library grows

Open when the skill library is growing and you must know whether people still find the right skill. Trigger cases for one skill are in [`eval-format`](eval-format.md) ("Making trigger measurement tighter"). This file covers the whole library.

Why: a description tuned on queries its author has seen looks good and fails on new ones. More skills also means more near-twins that steal each other's queries.

## 1 · Build a query set from people who never saw the descriptions

- Each person writes 10 queries as a real user would type them. They must not open any `description` while writing.
- Each query records `q` (the text) · `expect` (`plugin:skill`, or `none`) · `lang` (`th` `en` `mix`) · `style` (`short` `story` `vague`).
- Put about 2 of 10 as `none` (work no skill does). Without them a search that always returns something looks perfect.
- Use only queries written by people other than the author of the skill under test. Keep a separate dev split for choosing thresholds, and never tune on the test split.

## 2 · Metrics

| Metric | Meaning | Answers |
|---|---|---|
| hit@1 | share of queries where rank 1 is `expect` | does Claude pick the right one by itself |
| hit@5 | share where `expect` is in the top 5 | would a short list work |
| MRR (mean reciprocal rank) | mean of 1 ÷ rank found, 0 if not found | overall order quality |
| none-accuracy | share of `none` queries answered `none` | does it avoid forcing a wrong skill |

Split the results by `lang` and `style`. Mixed Thai and English queries are where a Thai-only index usually fails.

## 3 · Compare search methods, same query set

- Keyword search (BM25, a word-frequency ranking) is the baseline. Hybrid adds embeddings (vector similarity) and merges ranks. Rerank lets a small model reorder the top 20.
- Report each method at each library size (for example 25 · 75 · 150 skills), plus latency and cost per 1,000 queries. A method that gains 2 points but costs money on every query may not pay.
- Cheap fix first: add the English words people really type to the `description` ([`description-and-frontmatter`](description-and-frontmatter.md)), then re-measure. Do this before paying for embeddings.
- Add a similarity check that warns when a new description is close to an existing one, and ask both owners to review. Warn, do not block.

## 4 · Report honestly

- Give `n` for every figure, and say which split it came from.
- Example values: a keyword (BM25) simulation on a library of 23 skills got hit@1 98.3% on queries it had seen and 80% on new ones (n=60, 2026-11-04, see [`skill-evaluation-evidence`](skill-evaluation-evidence.md)). The course homework grows a library from 23 to 150+ skills (`CWN2026 course 00_week01/06_homework/04_skill-discovery-at-scale/README.md`, viewed 2026-12-14).
- Rerun when the library, the model or the query set changes.
