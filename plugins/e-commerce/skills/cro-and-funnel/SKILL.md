---
name: cro-and-funnel
description: Use when auditing conversion drop-off, landing pages, checkout or A/B
---

# cro-and-funnel — find where buyers drop off and fix the biggest leak first

> **One rule:** diagnose the funnel by real stage numbers before changing copy or layout, and change one hypothesis per test so you know what moved conversion.

## Use when
- A product page, landing page, cart, checkout, or signup flow gets traffic but low orders or leads.
- Planning an A/B test, prioritizing conversion fixes, or auditing why visitors bounce.

Not for: monthly campaign calendars, paid ad setup, or LINE CRM → `shop-marketing` · page speed, WCAG, or technical SEO → `software-development:web-audit` · visual polish or mockup creation → `software-development:ui-craft`.

## Steps

1. **Read shared context** (`docs/MARKETING-CONTEXT.md` via `marketing-context` if present) and collect funnel numbers per stage: impressions/clicks → page views → add-to-cart or form start → checkout/submit → paid order. Missing numbers are marked `(รอยืนยัน)` and the audit proceeds qualitatively on the visible page.
2. **Locate the largest drop-off stage** before suggesting edits:
   - Low click-to-view or high immediate bounce → message match between ad/search and hero headline, unclear value proposition, or slow load (`web-audit`).
   - High view, low add-to-cart / CTA click → weak proof, unclear price/shipping, unanswered buyer objections, or buried CTA.
   - High cart/form start, low completion → surprise shipping/fees, forced account creation, too many fields, or missing trusted payment methods (PromptPay, COD, card).
3. **Score candidate fixes** using ICE (Impact · Confidence · Ease, 1–5 each) and pick the top 3 highest-leverage changes. Never recommend dark patterns (fake countdowns, fake stock, hidden fees).
4. **Write a testable A/B hypothesis** for each major change: `If we change [X] for [segment], then [primary metric] will improve because [evidence/objection], checked against [guardrail metric, e.g. refund rate or margin]`.
5. **Check sample size before running an A/B test:** low-traffic Thai shops (< 1,000 sessions/week per variant) cannot reach statistical significance on tiny tweaks; ship high-confidence clarity fixes directly and compare 14-day before/after cohorts instead.

## Check before done
- Funnel stages are listed with real numbers or `(รอยืนยัน)`.
- Every recommended fix ties to a specific drop-off stage and buyer objection.
- No dark patterns (fake timers, fake scarcity, misleading claims per `copy-claims-check`).
- A/B test plan states primary metric, guardrail metric, and whether traffic volume supports splitting.
