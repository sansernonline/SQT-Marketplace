# Conversion rate optimization (CRO) & funnel audit · shop-marketing

Open when a product page, landing page, cart, checkout, or signup flow gets traffic but low orders/leads, or when designing an A/B test.

## Steps
1. **Read `docs/MARKETING-CONTEXT.md`** (if present) and list funnel numbers per stage: impressions/clicks → page views → add-to-cart or form start → checkout/submit → paid order. Missing numbers → `(รอยืนยัน)` and audit visible friction qualitatively.
2. **Locate the largest drop-off stage first:**
   - High bounce / low scroll → ad-to-headline message mismatch, unclear offer above the fold, or slow load (`software-development:web-audit`).
   - High views, low add-to-cart → weak social proof, hidden shipping/price, unanswered buyer objections, or buried CTA.
   - High cart start, low paid order → surprise shipping/fees, forced registration, long forms, or missing trusted Thai payment rails (PromptPay, COD, card).
3. **Prioritize fixes with ICE** (Impact · Confidence · Ease, 1–5 each) and pick the top 3. Reject dark patterns (fake countdowns, fake low stock, hidden charges).
4. **Write a testable hypothesis:** `If we change [X] for [segment], [primary metric] improves because [objection/evidence], guarded by [refund rate / net margin]`.
5. **Sample-size reality check:** shops with under ~1,000 sessions/week per variant cannot reach 95% statistical significance on minor tweaks (e.g. button colour); ship high-confidence clarity fixes directly and compare 14-day before/after cohorts instead.

## Sources
- CRO funnel & hypothesis framework adapted from `coreyhaines31/marketingskills` (MIT, `https://github.com/coreyhaines31/marketingskills`, checked 2026-12-18).
