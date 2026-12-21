---
name: home-upkeep
description: Use for home upkeep, bills, subscriptions, floods, moves or vehicles
argument-hint: '<schedule|flood|move|vehicle> [house type or vehicle]'
---

# home-upkeep — house maintenance, flood prep, moving and vehicles

> **One rule:** People before property. If someone is trapped, hurt or in moving water, call **1669** (medical) or **1784** (ปภ.) first.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Make a yearly maintenance schedule for the house, or check a contractor's quote" | [`references/home-maintenance.md`](references/home-maintenance.md) |
| "Flood warning, what do I do before the water comes?" | [`references/flood-prep.md`](references/flood-prep.md) |
| "We are moving house or changing the address" | [`references/moving-house.md`](references/moving-house.md) |
| "Car or motorbike: tax, inspection, insurance, service or buying one" | [`references/vehicle-care.md`](references/vehicle-care.md) |
| "Land and building tax, home insurance, common fees, or buying a home" | [`references/home-owner-paperwork.md`](references/home-owner-paperwork.md) |
| "Buying a used car, moving it into my name, a traffic ticket, or my licence points" | [`references/buy-car.md`](references/buy-car.md) |
| "Loan pre-approval, inspecting the house before transfer, or what the land office will charge" | [`references/buy-home.md`](references/buy-home.md) |
| "Checking a Thai rental lease, deposit refund rules, or comparing buying vs renting" | [`references/residential-lease-and-buy-vs-rent.md`](references/residential-lease-and-buy-vs-rent.md) |
| "PM2.5 is red, a heat wave, or getting the home ready for an earthquake" | [`references/dust-heat-quake.md`](references/dust-heat-quake.md) |

The maintenance calendar is in `references/maintenance-calendar.md`. The notify list for a move is in `references/notify-list.md`.

## Check before done

- Before water reaches the sockets, the main breaker is switched off. Never touch switches, plugs or a meter while wet or standing in water.
- Electrical, gas, structural and roof work goes to a licensed or insured technician.
- Do not act on a forwarded LINE message alone. Check one official source first.
- Never invent a price or a loan rate. Every figure comes from the user's quote. A value that cannot be checked is marked `(รอยืนยัน)`.
- A late registry fine is not quoted as certain. Tell the user to ask the registry office, and to notify within 15 days.
- Say once that this is general information, not engineering, legal or insurance advice.
- A whole maintenance or vehicle job with several steps → playbooks `playbooks/playbook-maintenance.md` or `playbook-vehicle.md`; a move → `playbook-moving-house.md`; buying a home or car → `playbook-buy-home-or-car.md`.

## Parts
| When | Open |
|---|---|
| Tracking power and water bills or cutting subscriptions | [parts/household-money/guide.md](parts/household-money/guide.md) |
