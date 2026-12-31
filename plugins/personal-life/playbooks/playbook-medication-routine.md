# playbook · medication-routine — medicine schedule and refill reminders

Use when: the user or someone at home takes several prescribed medicines · forgets doses · runs out of medicine often
Main principles: [`life-principles`](../principles/life-principles/SKILL.md) · [`references/health-care.md`](../principles/life-principles/references/health-care.md)
Main skills: `health-admin` (`references/medication-schedule.md`)

## ขั้นตอน · Steps (copy into the todo as written)

1. Open the principle file [`references/health-care.md`](../principles/life-principles/references/health-care.md) first. Copy the drug name, dose, time, and before or after meals from the label exactly, one drug at a time. If anything is missing, write `[ถามเภสัชกร]` (ask the pharmacist) · ใคร: `health-organizer` ตัวใหม่
2. Arrange them in a daily table by meal · ใคร: `health-organizer` ตัวใหม่
3. Run `due-dates.mjs --refill` (see "Refill reminders" in `medication-schedule.md`) for the date each medicine runs out and the reminder date 7 days before; never count days by hand. Put both dates in the table and list the reminders for the user to set on their phone · ใคร: หัวหน้าทีม (setting the reminders: ผู้ใช้)
4. Make a drug allergy list and a medicine list to carry to the doctor, each with a "last updated" date and what each medicine is for; give a copy to every carer · ใคร: `health-organizer` ตัวใหม่
5. Check that every row matches the label, the lists carry a last-updated date and reached every carer, that there is no dosing advice, and flag only duplicates with the same name and dose (do not judge drug interactions) (judge the result by [`references/health-care.md`](../principles/life-principles/references/health-care.md)) · ใคร: `reviewer` ตัวใหม่
6. Confirm what was found yourself, then put the whole medicine list in as 1 question for the pharmacist to check whether any drugs interact, and include the duplicates in the report · ใคร: หัวหน้าทีม

## Done when

A table where every row matches the label, with a run-out date and a reminder date for every medicine, and the list of reminders handed to the user to set
