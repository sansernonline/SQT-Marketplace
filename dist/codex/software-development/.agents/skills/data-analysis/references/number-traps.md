# Number traps and sanity check · data-analysis section 10

Open this before you put a number into a finding. Moved from `SKILL.md` without changes.

**8 traps where numbers go wrong without an error**

| Trap | Symptom | How to check | How to prevent |
|---|---|---|---|
| A join duplicates rows | The total after the join is higher than before | Count rows before and after the join · `df.merge(..., validate="m:1")` | Check that the keys on the side that should be 1 are unique before the join |
| Average of averages | The overall average does not match one computed from raw rows | Recompute from the raw rows | Weight by the real counts. Do not average per-shop or per-month averages |
| The denominator changed | The rate rose because the base shrank, not because the numerator grew | Compare the numerator and denominator separately over 2 periods | State the denominator every time you give a % |
| Counting rows instead of people | "Customers" is larger than the real number of people | `nunique` of the customer ID against `len` | Name the unit exactly (orders · customers · products) |
| Survivorship | Analysing only those still present makes results look too good | Ask who the missing rows are | Keep customers who quit, closed or returned goods in the base |
| Simpson's paradox | The overall trend runs against the trend of every subgroup | Break down by the main group (channel · branch) and compare | Look at both the total and the groups before concluding |
| Time zone | The last day of the month's sales vanish or shift a day | Check whether the time column is UTC or Asia/Bangkok (+7) and convert before cutting by day | Convert the time zone before `groupby` day |
| Unequal calendars | A month-to-month comparison is high or low because of the number of working days | Count working days and public holidays in each period | Compare per working day, or compare the same period of the previous year |

A date column that mixes B.E. and C.E. years is trap 9, specific to Thai files: a year above 2400 is B.E. (convert per `i18n-and-locale` section 3). The government fiscal year starts on 1 October, not 1 January.

**Sanity-check box.** Do it before putting a number into a finding.

1. **Scale:** is the number in a range you already know? (One day's sales larger than last year's total = wrong.)
2. **Recompute another way:** use plain `csv`, or a different SQL formula. Do you get the same number?
3. **The parts add up to the total:** do the sub-totals (channel · branch · month) equal the grand total? If not, find the rows that slipped out before you report.
