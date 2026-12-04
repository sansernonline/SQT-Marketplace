# skill: travel-prep

Use when a trip is near or a passport expires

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


## reference: checklist-template.md

# Travel checklist and itinerary template

## Trip card

```
Trip: ______  Dates: ______ to ______  Travellers: ______
Purpose: tourism / business / study      Transit: ______
Entry rule (per traveller): ______  Source + date checked: ______
```

## Checklist

**T − 4 months**
- [ ] Passport valid long enough for each destination's rule (Schengen ≥ 3 months after leaving the area · others often ≥ 6 months from arrival), 2+ blank pages — every traveller
- [ ] Entry rule checked on the official site; visa appointment booked if needed

**T − 2 weeks**
- [ ] Visa / e-visa / K-ETA approved — printed and saved offline
- [ ] Travel insurance bought; policy no. and 24-hour hotline in the itinerary file
- [ ] Card overseas use on; card-freeze hotline saved; some cash in local currency
- [ ] Roaming / eSIM chosen; offline maps downloaded
- [ ] Plug adapter for the destination; chargers say 100–240 V
- [ ] Medicine for trip + 3 days, in labelled packs; English medicine list
- [ ] Home: bills paid or on auto-debit, mail held, plants/pets covered

**T − 1 day**
- [ ] Passport · money/cards · phone + charger + adapter · medicine — physically checked
- [ ] Online check-in done; boarding passes offline
- [ ] Arrival card / registration filled (destination's official app or site)

## Itinerary file (`YYYY-MM-DD-destination-itinerary.md`)

| Date | Time | What | Confirmation no. | Address (local script) | Contact | Notes |
|---|---|---|---|---|---|---|
| | | Flight TG___ BKK→___ | | | | check-in closes ___ |
| | | Hotel | | | | check-in from ___ |

Emergency block: insurer hotline · Thai embassy/consulate address and phone at the destination · card-freeze numbers · a contact at home.


## reference: travel-facts.md

# Travel facts for Thai passport holders

## Contents

- Visa-free destinations (Thai ordinary passport)
- Passport validity rules
- Pre-registration and arrival cards
- Thai passport fees
- Travel insurance minimums
- Plugs and voltage

## Visa-free destinations (Thai ordinary passport)

Department of Consular Affairs list, July 2026 — 35 destinations. Recheck before every trip: the destination decides and temporary measures end.

| Stay | Destinations |
|---|---|
| 365 days | Georgia |
| 90 days | Republic of Korea (K-ETA see below), Argentina, Brazil, Chile, Ecuador, Haiti, Panama, Peru |
| 60 days | Cambodia (รอยืนยัน: some reports say 14 days under the bilateral deal, checked 2026-10-22), Samoa |
| 30 days | China (mutual agreement since 1 Mar 2024; max 90 days in 180), Hong Kong, Macau, Indonesia, Malaysia, Singapore, Vietnam, Laos, Philippines, Maldives, Mongolia, Kazakhstan, Kyrgyz Republic, Tajikistan, Russia, Türkiye, Seychelles, South Africa, Timor-Leste |
| 15 days | Japan — temporary, extended to 30 June 2027 |
| 14 days | Brunei, Oman, Myanmar (airport entry only); Taiwan — trial extended 1 Aug 2026 to 31 Jul 2027, no extension of stay (announced by the Taipei Economic and Cultural Office in Thailand 17 Jul 2026; Last checked 2026-10-14 · Sources: https://www.nationthailand.com/news/general/40068763 · https://www.dailynews.co.th/news/6035608/ — official page not found, รอยืนยัน) |

Last checked 2026-10-06 · Sources: https://www.nationthailand.com/news/40068149 · https://www.nationthailand.com/news/40068390 · https://english.beijing.gov.cn/latest/lawsandpolicies/202403/t20240301_3578010.html

If the country is not on the list, a visa is needed (Schengen countries, UK, US, Canada, Australia, New Zealand, India e-visa, etc.). Use the embassy or official e-visa site.

## Passport validity rules

Each country counts from its own day. Write the needed date down, then compare it with the expiry date.

| Destination | Passport must be valid until | Worked date |
|---|---|---|
| Schengen area (Germany, France, Italy, …) | At least 3 months after the day you leave the Schengen area, and issued within the previous 10 years (Regulation (EU) 2016/399 Art. 6(1)(a)) | Leave 2027-02-20 → valid to at least 2027-05-20 |
| Other countries | Often 6 months from arrival, sometimes only the length of stay — check the embassy page and ask the airline, which checks at check-in | (รอยืนยัน per country) |

A Thai passport is issued for 5 or 10 years at most, so a Thai book that is still valid always meets the 10-year issue rule (อนุมาน).

Last checked 2026-12-04 · Sources: https://www.legislation.gov.uk/eur/2016/399/article/6/data.xht · https://uk.diplo.de/uk-en/02/visa-faq-2442852 · https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_en.htm

## Pre-registration and arrival cards

| Item | Who | Notes |
|---|---|---|
| K-ETA (Korea) | Thai passport holders — Thailand was not on the K-ETA exemption list (รอยืนยัน for travel after 31 Dec 2026) | Official site k-eta.go.kr or the K-ETA app only, fee 10,000 KRW; fake sites charge many times more |
| TDAC — Thailand Digital Arrival Card | Non-Thai nationals entering Thailand (since 1 May 2025); Thai citizens exempt | tdac.immigration.go.th — free; fill before arrival |
| Arrival cards abroad | Varies (Japan Visit Japan Web, Singapore SG Arrival Card, etc.) | Fill on the official site/app 1–3 days before |

Last checked 2026-10-06 · Sources: https://www.universalweather.com/blog/thailand-introduces-mandatory-digital-arrival-card-for-all-foreign-nationals-effective-may-1-2025/ · https://loyaltylobby.com/2026/01/02/south-korea-extends-k-eta-waiver-through-december-2026-for-select-nationals-of-22-countries/

## Thai passport fees

| Book | Standard | Express (same day) |
|---|---|---|
| 5 years | 1,000 บาท | 3,000 บาท |
| 10 years (age 20+) | 1,500 บาท | 3,500 บาท |

Queue: qpassport.in.th. Adults: ID card + old passport. Standard delivery by post 2–5 working days; postage fee (รอยืนยัน).

Last checked 2026-10-06 · Sources: https://www.thaipbs.or.th/news/content/302339 · https://www.thairath.co.th/lifestyle/life/2859846

## Travel insurance minimums

| Destination | Requirement |
|---|---|
| Schengen visa | Medical incl. emergency treatment, hospitalisation and repatriation, minimum €30,000, valid in all Schengen states for the whole stay |
| Others | Usually not required for entry but strongly advised — check medical limit, repatriation, pre-existing conditions, flight delay, baggage, adventure-sport exclusions |

Last checked 2026-10-06 · Sources: https://www.axa-schengen.com/en/schengen-travel-insurance/30000-euro-coverage (EU Regulation 810/2009)

## Plugs and voltage

Thailand: A, B, C, O · 230 V · 50 Hz. Most phone/laptop chargers are 100–240 V — check the label; hair dryers and kettles often are not.

| Destination | Plug | Voltage |
|---|---|---|
| Japan | A, B | 100 V |
| Taiwan | A, B | 110 V |
| United States | A, B | 120 V |
| South Korea | C, F | 220–230 V (รอยืนยัน) |
| China | A, C, I | 220–230 V (รอยืนยัน) |
| Hong Kong, Singapore, Malaysia, United Kingdom | G | 230 V |
| Vietnam | A, B, C | 220–230 V (รอยืนยัน) |
| Germany | C, F | 230 V |
| France | C, E | 230 V |
| Italy | C, F, L | 230 V |
| Switzerland | C, J | 230 V |
| Australia | I | 230 V |

Last checked 2026-10-06 · Sources: https://www.worldstandards.eu/electricity/plug-voltage-by-country/


## reference: worked-example.md

# Worked example · travel-prep

Nok (Thai, 34) and her German husband, Tokyo 10–17 January 2027. Check on 2026-10-06:
- Nok's passport expires 2027-03-14 — Japan wants it valid for the stay, but the airline and future trips make 6 months the safe rule → book a 10-year passport now (1,500 บาท).
- Japan visa exemption for Thai ordinary passports: 15 days, temporary measure to 30 June 2027 → covers 7 days; recheck in December.
- Husband: German passport, Japan visa-free; returning to Bangkok he fills TDAC online before arrival.
- Insurance: annual Asia plan; Japan 100 V, plug A/B — Thai two-flat-pin chargers fit, check the device says 100–240 V.
