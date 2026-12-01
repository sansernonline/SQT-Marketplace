<!-- merged from skill `live-selling-script` on 2026-11-27 · description was: Use when preparing a live selling session -->
# Live Selling Script

## Contents
- [0 · Look for an existing format first](#0--look-for-an-existing-format-first-every-time)
- [Workflow](#workflow)
- [Run sheet — 60 minutes](#run-sheet--60-minutes-two-products--one-flash-deal)
- [Pick flash-deal items by expected profit](#pick-flash-deal-items-by-expected-profit-ตัดสินด้วยตัวเลข)
- [Host lines (Thai)](#host-lines-thai)
- [Backstage checklist](#backstage-checklist)
- [Compliance](#compliance)
- [Run as a command](#run-as-a-command)

## 0 · Look for an existing format first (every time)

Before using the structure or templates in this file, check whether the user, the client or the project already has its own format:

- **What to look at:** the shop's earlier lives: sales per segment, when the viewer count peaked, which products sold well (from the platform's live statistics page) · the live length the shop can really sustain · 2–3 lives from shops in the same category, to see how they open and close deals
- **Result:** if found, use it (headings, order, field names, running numbers) and say in the reply which file the format came from. If not found, use the template in this file as the fallback and say that no existing format was found
- **Every format still needs:** the 60-minute run sheet below is the fallback · adjust the round length and deal rhythm to the shop's numbers · the legal rules in Compliance apply to every format

## Workflow

1. **Collect**: platform, length, host, backstage person, product list (normal price, live price, stock allocated to the live), shipping offer, vouchers already set
2. **Allocate stock** for the live in `shop-operations` and set the live prices and vouchers in Seller Centre **before** going live
3. **Pick the hero product** (best seller or best deal) and 1–2 add-ons that pair with it; choose flash-deal items with the knapsack rule below
4. **Build the run sheet** (template below): 10–15 minute loops
5. **Write host lines** from "Host lines (Thai)" below — hook, proof, price, call to action per product
6. **Compliance pass** — every claim against `product-listing.md` prohibited claims; every price on air = price in the system
7. **Rehearse 5 minutes** with the backstage person: who pins products, who answers comments, who watches stock
8. **After the live**: record viewers, peak viewers, orders, sales, top question; 3 lessons for next time

## Run sheet — 60 minutes, two products + one flash deal

| Time | Segment | Host does | Backstage does |
|---|---|---|---|
| 0:00–0:03 | Hook | Hero product in hand, the deal in one line, no greetings first | Pin hero product |
| 0:03–0:10 | Hero rundown | Show, demo, size/texture close-up, price, call to action (CTA) | Answer size/stock comments by name |
| 0:10–0:12 | Social proof | Read 2 real reviews, show sales count | Post voucher code in comments |
| 0:12–0:20 | Add-on product | Pair with hero ("ใช้คู่กับ..."), bundle price, CTA | Switch pinned product |
| 0:20–0:25 | **Flash deal #1** | Countdown 5 min, fixed units ("20 ชิ้นเท่านั้น") | Activate flash price, call out units left honestly |
| 0:25–0:27 | Re-hook | Restate the deal for new viewers | Re-pin hero |
| 0:27–0:45 | Loop 2 | Repeat hero + add-on with new angles (another colour, Q&A) | Note top questions |
| 0:45–0:50 | **Flash deal #2** (smaller, different SKU) | Same pattern | Same |
| 0:50–0:57 | Q&A + recap | Answer saved questions, recap all prices | Pin best seller |
| 0:57–1:00 | Close | Last call, next live date and time | Screenshot results |

Flash-deal rules of thumb: first deal after viewers have built up (around minute 15–25), not at minute 0; 3–10 minute window; quantity small enough to sell out (10–20% of the live allocation) so "หมดแล้ว" is true; never a fake countdown.

## Pick flash-deal items by expected profit (ตัดสินด้วยตัวเลข)

Use `decision-desk/decision-scoring` command `knapsack` (`node decide.mjs knapsack <file.json>`; up to 20 items it finds the true best set).

| Part | Rule |
|---|---|
| Hard rules first | live price above the campaign floor (`pricing-and-costs`) · live stock covers the units you will announce · no item with a banned claim (`product-listing.md`) |
| Budget | minutes of flash-deal slots in the run sheet (e.g. 2 deals x 5 min = 10), or units of live stock when stock is the limit. One budget per run |
| Cost of an item | minutes it takes on air (demo + countdown + CTA) |
| Value of an item | expected profit in baht = margin per unit x expected units sold. Expected units come from this shop's last live; no past live → write `(รอยืนยัน)` and use the lowest number you would accept |
| Must-keep | the hero product: `"must": true`, so it stays in the set whatever the numbers say |

Read the line "ชุดรองลงมา" in the result (items, total value, gap from the best set in %; shown only when there are 20 items or fewer). If the gap is under 10% (starting value, not yet measured), the host picks by what fits the story of the live.

## Host lines (Thai)

Fill `<...>`; say them word for word until the host is comfortable.

### Opening hook (first 3 seconds — no greeting first)
- "กระเป๋าใบนี้ใส่โน้ตบุ๊ก 14 นิ้วได้ แถมมีซิป วันนี้ในไลฟ์เหลือ <ราคา> บาทเท่านั้นค่ะ"
- "ใครผิวแห้งลอกตอนเปิดแอร์ทั้งวัน ดูตัวนี้ค่ะ เนื้อเจลซึมไว ไม่เหนอะ"
- "<20> ชิ้นสุดท้ายของล็อตนี้ ราคานี้มีแค่ในไลฟ์ค่ะ"

### Re-hook for new viewers (every 10–15 minutes)
- "ใครเพิ่งเข้ามา ตอนนี้ <สินค้า> ราคาไลฟ์ <ราคา> จากปกติ <ราคา> กดตะกร้าสีเหลือง/ปักหมุดด้านล่างได้เลยค่ะ"

### Show and prove
- Size: "ดูนะคะ วางเทียบกับมือ กว้าง <xx> ซม. สูง <xx> ซม."
- Material: "ซูมให้ดูตะเข็บค่ะ เย็บสองชั้น ดึงแรง ๆ ก็ไม่ขาด"
- Proof: "รีวิวจากคุณ <ชื่อเล่น/ยูสเซอร์> บอกว่า '<ข้อความรีวิวจริง>' ค่ะ"
- Cosmetic texture: "ทาให้ดูบนหลังมือ เนื้อบางเบา ซึมไว" — describe texture and feel, never an effect the label does not state

### Price and call to action
- "ราคาปกติ <ราคา> วันนี้ในไลฟ์ <ราคา> กดสั่งตอนนี้ ส่งพรุ่งนี้เช้าค่ะ"
- "ซื้อคู่กับ <add-on> รวม <ราคา> ประหยัดกว่าซื้อแยก <x> บาทค่ะ"
- "ใครสั่งแล้ว พิมพ์ 'สั่งแล้ว' ในคอมเมนต์ แอดมินจะเช็กให้ค่ะ"

### Flash deal
- Start: "Flash Sale เริ่มแล้ว <x> นาที <จำนวน> ชิ้นเท่านั้น ราคา <ราคา> กดเลยค่ะ"
- Midway: "เหลือ <จำนวนจริง> ชิ้น อีก <นาทีจริง> นาทีค่ะ"
- End: "หมดแล้วค่ะ ขอบคุณทุกคนนะคะ ใครไม่ทัน รอบหน้า <วัน เวลา> มีอีกค่ะ"

### Answering comments
- Use the username: "คุณ <ยูสเซอร์> ถามว่ามีสีกรมไหม มีค่ะ เหลือ <x> ใบ"
- Out of stock: "สีนี้หมดในไลฟ์แล้วค่ะ กดติดตามร้านไว้ ของเข้า <วันที่> ค่ะ"
- Off-topic or abuse: ignore on air; moderator hides it

### Close
- "ขอบคุณทุกคนที่มาดูวันนี้นะคะ ไลฟ์หน้า <วัน> <เวลา> มี <สินค้า/ดีล> ค่ะ กดติดตามไว้ จะได้แจ้งเตือนค่ะ"

### Never say
- "รักษา", "หายขาด", "เห็นผลใน 7 วัน", "ขาวถาวร", "ลดน้ำหนักได้ <x> โล"
- "หมดแล้ว" when stock remains, or a countdown that resets
- A competitor's name or "ของร้านอื่นปลอม"

## Backstage checklist

- [ ] Live prices, vouchers and flash deal set and tested in a test order view
- [ ] Stock allocation entered; other channels reduced (`shop-operations`)
- [ ] Phone on charger, stable Wi-Fi or 5G, ring light, clean background with the shop name
- [ ] Products in run-sheet order on the table, price cards written large
- [ ] Comment moderator ready; banned-word list set (competitor names, abuse)
- [ ] Thumbnail and teaser posted 1–3 hours before (`graphic-design` `campaign-set` (if installed))

## Compliance

- Claims: the same อย. (สำนักงานคณะกรรมการอาหารและยา) / สคบ. (สำนักงานคณะกรรมการคุ้มครองผู้บริโภค) rules as listings — no treat/cure, no "เห็นผลใน 7 วัน", no before/after body shots (`product-listing.md` [prohibited claims](../../sales-copy/references/prohibited-claims.md))
- Price: "ลดจาก X" only if X was a real recent selling price; spoken price must equal the system price
- Scarcity: units left and time left must be true — false urgency is misleading advertising
- Giveaways by draw (จับรางวัล/ชิงโชค) may need a permit under the gambling law; a giveaway to everyone who buys (ของแถมทุกออเดอร์) usually does not — check with the local district office before a draw (รอยืนยัน)
- Alcohol: selling alcoholic drinks through electronic channels has been banned since Dec 2020 (รอยืนยัน current status); tobacco and e-cigarettes cannot be sold
- Never show a buyer's full name, phone or address on screen when reading orders aloud — first name or username only

## Run as a command

`/e-commerce:sales-copy <platform> <length in minutes> <products with price and stock>`

Run `sales-copy` with the `live-seller` agent for: **the user's request**

Output the minute-by-minute run sheet and the host lines in Thai. Flag any product claim that fails the prohibited-claims check.
