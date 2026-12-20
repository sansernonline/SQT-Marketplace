<!-- merged from skill `shipping-compare` on 2026-11-27 · description was: Use when a Thai seller compares couriers -->
# Shipping Compare

Compare on your own last month of orders: real weights, real sizes, real destinations, real cash on delivery (COD) share.

## Where the choice actually exists

| Channel | Who picks the courier | What the seller controls |
|---|---|---|
| Shopee | Platform's supported list (SPX Express and partners) per shop settings | Which supported couriers to enable; parcel size and weight; drop-off vs pick-up |
| Lazada | Lazada Logistics / assigned partner | Parcel size; drop-off point |
| TikTok Shop | Platform-assigned partners | Parcel size; pick-up booking |
| LINE / Facebook / own website | **The seller** | Courier, COD, insurance, rate deal |

On marketplaces the platform's shipping rate and subsidies apply; the comparison below matters most for LINE and Facebook orders and for choosing among enabled couriers.

## Workflow

1. **Export last month's orders** — weight, box size, destination province, COD yes/no, COD amount
2. **Group** into 3–5 typical parcels (e.g. 0.5 kg envelope, 1 kg box 20x15x10, 3 kg box 30x25x20) with their share of orders
3. **Get quotes** for each typical parcel from each courier's app or website, **as a business account** (volume rates are lower than walk-in), Bangkok and upcountry
4. **Compute chargeable weight** for each (rule below)
5. **Add COD cost** = COD fee % × COD amount (+ VAT if charged) for the COD share
6. **Score** with the comparison table, then the weighted score below (`decision-desk/decision-scoring` command `score`): cost per average order, delivery days, damage rate, COD payout days
7. **Trial** the winner for two weeks on real orders before switching everything; keep a second courier for remote areas and outages

## Chargeable weight

```
Volumetric weight (kg) = width × length × height (cm) ÷ divisor
Chargeable weight      = the higher of actual weight and volumetric weight, rounded up to the courier's step
```

Divisor is usually 5,000 or 6,000 depending on the courier and service — confirm on each courier's rate page (รอยืนยัน per courier). Example: pillow box 40 x 30 x 20 cm, actual 1.2 kg → 24,000 ÷ 5,000 = 4.8 kg volumetric → charged as 5 kg. Repacking into 35 x 25 x 15 cm → 2.6 kg → charged as 3 kg. A smaller box is the cheapest shipping discount.

## Comparison table (fill with your quotes)

| | Flash Express | Kerry (KEX) | J&T Express | ไปรษณีย์ไทย (EMS/ลงทะเบียน) | SPX Express |
|---|---|---|---|---|---|
| Price 0.5 kg BKK / upcountry | | | | | |
| Price 1 kg box | | | | | |
| Price 3 kg box | | | | | |
| COD fee | read in the courier's app or rate page (รอยืนยัน · ภายนอก: Flash) | (รอยืนยัน · ภายนอก: Kerry) | (รอยืนยัน · ภายนอก: J&T) | (รอยืนยัน · ภายนอก: ไปรษณีย์ไทย) | (รอยืนยัน · ภายนอก: SPX) |
| COD payout | (รอยืนยัน · ภายนอก: Flash) days | | | Wallet@Post or bank transfer | |
| Max weight | (รอยืนยัน · ภายนอก: Flash) | (รอยืนยัน · ภายนอก: Kerry) | (รอยืนยัน · ภายนอก: J&T) | (รอยืนยัน · ภายนอก: ไปรษณีย์ไทย) | (รอยืนยัน · ภายนอก: SPX) |
| Free pick-up minimum | | | | | |
| Remote-area surcharge | | | | | |
| Claim limit without insurance | | | | | |
| **Cost per average order** | | | | | |

Context: couriers revise base prices, fuel surcharges and the COD maximum per parcel from time to time. Read the current figures in each courier's own app or rate page; if you cannot open it, tell the user and mark the figure (รอยืนยัน · ภายนอก: courier).

Sources and check date (2026-10-06): [references/sources.md](shipping-compare/sources.md) · every rate stays (รอยืนยัน) until read in the courier's own app

## Worked example (ตัวอย่าง) — LINE shop, 300 orders a month

ตัวอย่าง: every rate below is made up for the calculation, not a real courier rate. Mix: 60% 0.5 kg envelopes, 40% 1 kg boxes; 30% COD, average COD ฿450.
Courier A: envelope ฿28, box ฿35, COD 2.5% → (0.6 × 28 + 0.4 × 35) + 0.3 × 450 × 2.5% = 16.8 + 14 + 3.38 = **฿34.18 per order**.
Courier B: envelope ฿25, box ฿38, COD 3% → 15 + 15.2 + 4.05 = **฿34.25 per order** (illustrative quotes).
Near tie — decide on pick-up reliability and COD payout speed, not the rate card.

## Score the couriers

Ranking by cost alone hides a courier that breaks 3% of parcels. Use `decision-desk/decision-scoring` command `score` (`node decide.mjs score <file.json>`): one option per courier, numbers from your own last month.

| Step | Rule |
|---|---|
| Hard rules first (`must`, the courier is dropped before scoring) | max weight below your heaviest parcel · does not serve your top provinces · no COD service when COD is over 20% of orders |
| Criteria (`better`) | cost per average order, from the formula in the worked example (`low`) · delivery days, median (`low`) · damage and loss rate, % of parcels from your own claims (`low`) · COD payout days (`low`) |
| Default weights (starting value, not yet measured · change to fit the shop) | cost 0.40 · damage rate 0.25 · delivery days 0.20 · COD payout days 0.15 |
| Read the result line | `ยังไม่นิ่ง` or `สูสี` (a near tie, like the worked example below) → show the top 2 and the criterion that flips them; you choose, the score does not |

Cost per order must already include chargeable weight, COD fee and remote-area surcharge. With only 2 couriers, min-max scoring gives 0 and 100 on every criterion, so read the raw numbers in brackets too. Input file: [references/score-example.json](score-example.json) (illustrative; copy it, replace the values with your own, run `decide.mjs score <file>`).

No damage data yet → use the claim count from the courier's app, or leave that criterion out and say so.

## Packaging

- Box or mailer just big enough; fill gaps (paper, air pillows) so nothing moves when shaken
- Liquids: tape the cap, bag it in a zip bag, upright arrow; glass: 5 cm cushioning on all sides + "ระวังแตก" sticker (stickers do not replace padding)
- Waterproof outer layer for paper goods — rainy season May–October
- Label flat on the largest face; old labels removed; phone number readable
- **Record a packing video** of every order with the order number visible — it decides "ได้ของไม่ครบ" disputes (`customer-care`)
- Packaging cost (box, tape, filler, label) goes into `C` in `marketplace-fees-pricing.md`

## Claims for lost or damaged parcels

1. Buyer reports → collect photos of box and item, tracking number, packing video
2. File with the courier (marketplace orders: through the platform's shipping dispute) within the courier's claim window (รอยืนยัน per courier)
3. Compensation is capped by declared value or insurance — insure parcels above the uninsured cap
4. Resend or refund the buyer first if the platform requires it; recover from the courier afterwards

## Related

- `marketplace-fees-pricing.md` (shipping `S`), `customer-care` T3 late parcel
- `shop-books` — prepaid transfer instead of COD for LINE/Facebook orders cuts COD fees and refused parcels
