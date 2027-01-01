# skill: medicine-refill

Use for when medicine runs out, ยาจะหมดเมื่อไร, เติมยา, เตือนกินยา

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


---

# skill: meeting-summary

Use to turn notes into meeting minutes, สรุปประชุม, รายงานการประชุม, ใครทำอะไร

# Summarise a meeting

1. Read all the notes once.
2. Write these parts, in this order, in the language of the notes:
   - **ประชุม:** name · date · who came
   - **ตัดสินใจ:** one line each, with the reason
   - **งานที่ต้องทำ:** a table: งาน · ใครทำ · ภายในวันไหน
   - **ยังไม่สรุป:** open questions
3. One person for each task. No person in the notes: write `[ใคร?]`. No date: write `[เมื่อไร?]`. A weekday such as วันจันทร์ is a date: copy it.
4. Check every number, name and date against the notes.
5. Nothing decided: write `ยังไม่มีข้อสรุป`.

Use only what is in the notes. Do not add ideas. Do not write who said what. Do not send it: the user sends it.

Example:
**ตัดสินใจ:** จ้างร้าน B ราคา 120,000 บาท เพราะส่งเร็วกว่า 2 สัปดาห์

| งาน | ใครทำ | ภายใน |
|---|---|---|
| ส่งสัญญาให้ร้าน B | สมชาย | 5 ม.ค. |
| จองห้องอบรม | [ใคร?] | 10 ม.ค. |

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
