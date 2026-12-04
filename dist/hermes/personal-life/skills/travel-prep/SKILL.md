---
name: travel-prep
description: Use when a trip is near or a passport expires
argument-hint: <destination> <dates> [travelers]
---

# Travel Prep (เตรียมเดินทาง)

Entry rules, passport facts, plug table and the fill-in checklist: [references/travel-facts.md](references/travel-facts.md) · [references/checklist-template.md](references/checklist-template.md).

General information — entry rules are set by the destination and change often; confirm on the embassy or official e-visa site before booking.

## Workflow

1. **Trip card** — destination(s) incl. transit countries, dates, travellers (ages; children travelling with one parent?), purpose (tourism / business / study).
2. **Passport check (T − 4 months or earlier)** — compare the expiry date with each destination's own rule, written as a date: Schengen counts 3 months after the day you leave the Schengen area and the book must be issued within 10 years; other countries often count 6 months from arrival (table in [travel-facts](references/travel-facts.md)). Blank pages 2+. Short → renew now (below). Long enough for this trip but under 6 months left → say it passes, and suggest renewing for the next trip as an option, not a must.
3. **Entry rule lookup** — per destination, decide which row of the decision table applies; record the source URL and the date checked.
4. **Book in the right order** — visa-required trip: refundable flights/hotel first, then visa appointment, then pay the rest after approval.
5. **Insurance** — buy before departure; match the destination's minimum if any (Schengen €30,000 medical incl. repatriation).
6. **Money** — card with low foreign-exchange (FX) fee or a travel card, some cash in local currency, tell the bank / enable overseas use in the app, note the card-freeze hotline.
7. **Connectivity and power** — roaming pack or eSIM, offline maps, plug adapter from the plug table.
8. **Health** — enough prescription medicine for the trip + 3 days, in original packaging with the label; English medicine list (`health-admin` in the same plugin).
9. **Itinerary file** — every booking with confirmation number, address in local script, check-in time, contact.
10. **Day-before pass** — passport, money/cards, phone + charger + adapter, medicine: four things, physically checked.

## Entry decision table

| Situation | What to do | Lead time |
|---|---|---|
| Visa-exempt (e.g. China 30 days, Korea 90 days, Japan 15 days) | Check stay limit and whether the exemption is temporary; check any pre-registration (Korea K-ETA) | 1–3 weeks |
| Electronic authorisation / e-visa | Apply only on the official government site — look-alike sites charge many times the fee | 1–4 weeks |
| Visa on arrival | Bring photo, cash in the required currency, return ticket, hotel proof | Day of travel |
| Embassy / Visa Facilitation Services (VFS) visa (Schengen, UK, US, Australia, etc.) | Appointment, bank statements, employer letter, insurance (Schengen), bookings | 4–12 weeks; US interviews can be longer |
| Transit through a third country | Check airside transit rules — some countries need a transit visa even airside | With booking |

Current visa-free list for Thai passports: [references/travel-facts.md](references/travel-facts.md).

## Thai passport renewal (summary)

- There is no "renewal" — a new book is issued; the old one is cancelled. Book a queue at **qpassport.in.th**.
- Age 20+: choose 10-year or 5-year book; fees and same-day express rates are in [travel-facts](references/travel-facts.md).
- Adult brings ID card + old passport. Under 20 brings birth certificate, ID card, parents' ID cards; parents' consent required.
- Standard delivery by post in about 2–5 working days — still allow 2+ weeks before a visa appointment that needs the new book.

## Rules

- Confirm **validity windows**, not just possession — each country counts from its own day (Schengen 3 months after leaving · others often 6 months from arrival); using one rule for every country is the classic failure
- Every fee figure (visa · passport · e-visa) carries its source and date checked on the same line, or `(รอยืนยัน)`; one disclaimer for the whole answer is not enough
- Never pay for an e-visa or K-ETA through an agent site you found by search ads; type the official address
- Everything with a confirmation number lives in the itinerary file, nowhere else
- Before the plan goes to the user, a fresh `reviewer` checks the whole set (visa · expiry dates · confirmation numbers) against official sources
- Passport photo page and visa page scanned into the important-docs folder (`family-legal`) and available offline
- Travelling with a foreign spouse or friend into Thailand: they fill the **TDAC** (Thailand Digital Arrival Card) online before arrival; Thai citizens do not

## Output

Trip card · entry decision per traveller with source and date · checklist from the template · itinerary file `YYYY-MM-DD-destination-itinerary.md`.

Related: `family-legal` (passport expiry) · `human-writing/polite-message-th-en` (hotel or airline requests) · `digital-hygiene` (public Wi-Fi, SIM swap).

## Run as a command

`/personal-life:travel-prep <destination> <dates> [travelers]`

Run the `travel-prep` skill for: **$ARGUMENTS**

## References

- [`references/worked-example.md`](references/worked-example.md) — open when you want a filled-in trip (Tokyo, Thai and German travellers)
