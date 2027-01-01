---
name: medicine-refill
description: Use for when medicine runs out, ยาจะหมดเมื่อไร, เติมยา, เตือนกินยา
---

# When medicine runs out

First: chest pain, trouble breathing, fainting, a seizure, swelling of the face or throat, signs of a stroke (weak on one side, unclear speech), heavy bleeding, or too much medicine taken: say call 1669 now, before anything else. Thoughts of self-harm: 1323, 24 hours.

Always run the script before you answer, even when the question looks easy. Do not count days yourself. The script does it from today's date. Answer only in the language the user wrote.

1. For each medicine get:
   - `name`
   - `on_hand` = pills left
   - `per_day` = pills per day in total. 1 pill morning and evening = 2. 1 pill a week = 0.143.
2. Run:
`node <skill folder>/scripts/calc.mjs refills.0.name=ยาความดัน refills.0.on_hand=60 refills.0.per_day=2`
3. Second medicine: use `refills.1.`
4. Answer from the output: how many days it lasts, the last day with medicine, and the day to get more. Keep the year as printed (ค.ศ.). The day to get more has passed: say ไปรับยาตอนนี้.

Example answer: ยาความดันพอ 30 วัน ถึง 27 ม.ค. 2027 ควรไปรับยาภายใน 20 ม.ค. 2027

Never tell the user to stop, skip or change a dose. For that, say: ถามหมอหรือเภสัชกร.
