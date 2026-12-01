# Findings with limits, and delivery · data-analysis sections 6 and 7

Open this when you write the findings or choose the output format. Moved from `SKILL.md` without changes.

## 6 · Write findings with their limits

1 finding = 1 sentence of conclusion + the number + the line code + the limits of that finding. An interpretation that does not come straight from the numbers gets the label `อนุมาน` (inferred).

| Limit to state | Example |
|---|---|
| Sample size | 24 months from one shop · a group with fewer than 30 rows can swing a lot, say so |
| Missing data | LINE is blank for 3 months and was not filled in, so online sales for 2025 (B.E. 2568) are lower than the real figure |
| Correlation is not cause | Online rose while the shop fell, but the data has no customer ID, so it cannot say that the same customers moved channels |
| Season and special events | 11.11 · 12.12 · Songkran · months when the shop was closed |
| Rounding | Rounded percentages may not add up to 100 |

## 7 · Deliver

| Format | Use when | How |
|---|---|---|
| Markdown (`report.md`) | The team reads it in the repo or will convert it to .docx next | `document-design` |
| .xlsx | The recipient wants to filter or calculate further | `df.to_excel()` (needs openpyxl) · format with `anthropic-skills:xlsx` · for export-file rules (escape formulas · file name · a header stating the filter conditions) see `data-import-export` sections 4–5 |
| Slides | A presentation to executives | `slide-deck` · 1 slide, 1 finding |

Attach `analyse.py` and `output.txt` to the report every time, so anyone who doubts a number can re-run it.
