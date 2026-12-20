# COD Parcels Refused and Returned (พัสดุเก็บเงินปลายทางตีกลับ)

A refused cash-on-delivery (COD) parcel costs the seller twice: shipping out and shipping back, plus the stock locked in transit for days. Most of the loss is prevented before the parcel leaves; after a refusal, the job is to get the stock back, book the loss and decide whether to sell COD to that buyer again.

Platform rules below were checked 2026-12-02. Sources and labels: [sources.md](sources.md) section "cod-refused-parcels".

## Why buyers refuse

| Cause | Sign before shipping | Fix |
|---|---|---|
| Impulse order, buyer changed mind or forgot | ordered during a live or flash sale, no chat, late-night order | confirm-order chat (T-COD1) before packing |
| Bought the same item elsewhere, or ordered from 2–3 shops to see which arrives first | several COD orders on one account in a short time; asks "ส่งวันไหน" and goes quiet | confirm chat; ship fast (`chat-reply-templates.md` T7) |
| No cash or not home on delivery day | remote address, work address with no one named to receive | ask a delivery time and a receiver name in the confirm chat |
| Price at the door looks higher than expected (shipping, COD fee added) | buyer never saw the total | state the full amount to pay at the door in the confirm chat |
| Goods do not match the listing, or arrive damaged | earlier complaints on the same SKU | fix the listing and packing (`returns-and-bad-reviews.md`, monthly review) |
| Order the buyer never placed (prank, someone else used the phone number or name) | name and phone do not match earlier orders; buyer denies ordering in chat | do not ship until the phone owner confirms |
| Wrong or incomplete address, courier cannot find it | no house number, no landmark, phone unreachable | address check before label printing |

Thai law since 3 Oct 2024 (สคบ. "ส่งดี" / Dee-Delivery measure) lets a COD buyer inspect the outer parcel with the courier and refuse it, or claim the money back within 5 days, when goods are damaged, do not match the order, or were never ordered; the courier holds the COD money 5 days before paying the seller (รอยืนยัน · agent: read the Royal Gazette text of ประกาศคณะกรรมการว่าด้วยสัญญา on COD). Plan cash for the 5-day hold (`shop-books`, `references/cash-flow.md`).

## Prevention

1. **Confirm-order chat** for every COD order on your own channels, and on marketplaces for orders above your risk line (starting value ฿1,000, not yet measured; lower it if refusals stay above 5% of COD orders, also a starting value). Send T-COD1. No answer within 24 hours → send T-COD2 once; still no answer → hold the order and, on a marketplace, cancel only by the platform's cancel rules (missed cancel rules hurt shop metrics, `shop-operations` `account-health.md`).
2. **Deposit for risky orders** on own channels (LINE, Facebook, website): made-to-order, high value, oversized, or a buyer on your refuser list. Ask for the shipping fee or a set share (start at 30%) by PromptPay before shipping (`shop-books` `promptpay-qr.md`); check the money in the bank app, not the slip. On Shopee, Lazada and TikTok Shop never ask for a deposit or any payment outside the platform: it breaks platform rules (`SKILL.md` "Check before done").
3. **Address check** before printing the label: house number, sub-district (ตำบล), district, province and postcode agree; phone has 10 digits and answers; landmark for villages and condos.
4. **Offer prepaid with a reason** on own channels: a small prepaid discount or free shipping often costs less than your refusal rate x two-way shipping (`pricing-and-costs` `shipping-compare.md`, COD fee rows).
5. **Turn off COD** on own channels for SKUs that are made-to-order or perishable. On marketplaces the seller usually cannot switch COD off per buyer; ask the platform's seller support (ยังไม่ได้ตรวจ).

## What the platforms do when a COD delivery fails

| Platform | Buyer penalty | Who pays shipping out and back | Seller claim or appeal |
|---|---|---|---|
| Shopee | COD paused 30 days when the buyer's failed-COD rate is 15% or more over 365 days and at least 3 failed in 90 days; buyers with 5+ COD orders but under 2 paid are limited to 3 COD orders a week; COD only on orders up to ฿30,000 · official help page, checked 2026-12-02 | (ยังไม่ได้ตรวจ) · a third-party blog reports a cross-border return fee from 11 Mar 2026; read Seller Centre announcements | (ยังไม่ได้ตรวจ) · ask in Seller Centre chat support |
| Lazada | (ยังไม่ได้ตรวจ) · no Thai official page found | (ยังไม่ได้ตรวจ) · third-party blogs on Lazada Malaysia say the seller pays only when the return is the seller's fault; not confirmed for Thailand | (ยังไม่ได้ตรวจ) · Lazada Help Center / Seller Center |
| TikTok Shop | (ยังไม่ได้ตรวจ) · a third-party blog says COD is paused 60 days after 3 failed COD orders in 60 days | (ยังไม่ได้ตรวจ) · official shipping guideline says COD orders cannot use seller delivery and failed status needs 24 hours after "shipped", checked 2026-12-02; it does not say who pays the return | (ยังไม่ได้ตรวจ) · Seller Center help centre |

Every (ยังไม่ได้ตรวจ) cell: open the platform's Seller Centre help page, write the rule and the date, and move the link into `sources.md`. Do not tell a buyer a penalty that is not in this table with a date.

On a marketplace, the seller does not report a buyer for one refusal: the platform counts failed COD itself. Report through the platform only when one account refuses again and again or the chat shows abuse.

## Own-channel COD through a courier

You hold the contract with the courier, so the platform protects nobody:

1. **Return fee** — most couriers charge a fee to send a refused parcel back; it differs per courier and per weight. Put it in the courier comparison (`pricing-and-costs` `shipping-compare.md`, COD rows) before you choose a courier; rates there are (รอยืนยัน).
2. **Track and chase** — a refused parcel can sit 3–7 days at the branch (varies by courier, ยังไม่ได้ตรวจ). Check tracking daily; when the status says refused or failed, call the buyer once (T-COD3), then tell the courier to return it.
3. **Inspect on return** — open on camera, check count and damage; sellable → stock, damaged → claim the courier with the parcel photos if the courier caused it (`returns-and-bad-reviews.md`, decision table).
4. **Book the loss** — outbound shipping + return fee + COD fee (if charged) + damaged stock, one row each with the courier statement as the document (`shop-books` `sme-bookkeeping.md`). Monthly: refusal rate = refused COD parcels / COD parcels shipped.
5. **Unpaid shipping from the buyer** — you can ask once (T-COD4); a refusal is usually a civil matter, not a crime, so no police threats. Amounts under ฿100–200 are rarely worth chasing (a rule of thumb, not measured).

## Thai chat templates

Swap ค่ะ for ครับ to match the shop. Fill every `<...>`. No emoji in these.

**T-COD1 Confirm order (before packing)**
> สวัสดีค่ะ ร้าน <ชื่อร้าน> ขอยืนยันคำสั่งซื้อ <รายการสินค้า> แบบเก็บเงินปลายทางนะคะ ยอดที่ต้องชำระกับพนักงานส่งของรวม <ยอดรวม> บาท (รวมค่าส่ง <x> บาทแล้ว) ส่งไปที่ <ชื่อผู้รับ> <ที่อยู่ย่อ> เบอร์ <เบอร์ 4 ตัวท้าย> ค่ะ ถ้าถูกต้อง พิมพ์ "ยืนยัน" ได้เลย ร้านจะส่งของภายใน <วันที่> ค่ะ

**T-COD2 Reminder (no reply in 24 hours)**
> ร้าน <ชื่อร้าน> ยังรอคำยืนยันคำสั่งซื้อ <รายการสินค้า> อยู่นะคะ ถ้าไม่สะดวกรับแล้ว แจ้งร้านได้เลย ร้านยกเลิกให้โดยไม่มีค่าใช้จ่ายค่ะ ถ้ายังไม่ได้รับคำตอบภายใน <เวลา> ร้านขอพักคำสั่งซื้อไว้ก่อนนะคะ

**T-COD-deposit Deposit request (own channels only)**
> สินค้านี้ <สั่งทำพิเศษ / ราคาสูง> ร้านขอมัดจำ <จำนวน> บาทก่อนจัดส่งนะคะ ส่วนที่เหลือ <จำนวน> บาทชำระปลายทางค่ะ โอนผ่าน QR พร้อมเพย์นี้ได้เลย ร้านส่งของภายใน <วันที่> หลังเงินเข้าค่ะ

**T-COD3 Parcel refused or failed (call or chat once)**
> สวัสดีค่ะ ร้าน <ชื่อร้าน> เห็นว่าพัสดุเลขที่ <เลขพัสดุ> ส่งไม่สำเร็จเมื่อ <วันที่> ค่ะ ถ้ายังต้องการสินค้าอยู่ ร้านนัดให้ขนส่งส่งใหม่ได้ภายใน <วันที่> ค่ะ ถ้าไม่ต้องการแล้ว แจ้งร้านได้เลยนะคะ ร้านจะให้ขนส่งนำกลับค่ะ

**T-COD4 After refusal, own channel (ask once, no threat)**
> ร้าน <ชื่อร้าน> ได้รับพัสดุคืนแล้วค่ะ ร้านเสียค่าส่งไปกลับรวม <จำนวน> บาท ถ้าคุณลูกค้าสะดวกช่วยค่าส่งส่วนนี้ ร้านขอบคุณมากค่ะ ครั้งหน้าถ้าสั่งอีก ร้านขอรับเป็นแบบโอนก่อนส่งนะคะ

After a refusal on a marketplace, send nothing that asks for money; the platform handles it.

## Refuser list without breaking PDPA

A list of buyers who refused before helps you ask for prepaid or a deposit next time. Keep it lawful under the Personal Data Protection Act (PDPA):

- **Basis** — legitimate interest (ประโยชน์โดยชอบด้วยกฎหมาย) in avoiding repeat shipping loss; write that in the shop's record of processing (ROPA) and privacy notice (`pdpa-workflow`).
- **Least data** — phone number (to match new orders), order number, date, reason code (refused / unreachable / wrong address). No ID card number, no photos, no comments about the person.
- **Own use only** — never post the list, names or phone numbers in seller groups or on social media, and never buy or share a "blacklist" between shops: that is disclosure without a basis and can also be defamation.
- **Action is mild** — a match means "ask for prepaid or a deposit", not a ban message or a public call-out.
- **Delete** — remove a row after 12 months without a new refusal (starting value; write your own period in the ROPA).
- **Buyer asks** — what you hold, or to delete it: answer within 30 days (`pdpa-workflow` `data-subject-requests.md`).
- Marketplace orders: buyer data comes from the platform under its terms; keep only what the platform lets you keep, and do not export it to use outside the platform (ยังไม่ได้ตรวจ · read each platform's seller data rules).

## Related

`chat-reply-templates.md` (T3 late parcel, T7) · `returns-and-bad-reviews.md` (claims, inspection) · `pricing-and-costs` `shipping-compare.md` (COD fee, return fee per courier) · `shop-books` (booking the loss, cash hold) · `pdpa-workflow` (ROPA, requests) · `shop-operations` `account-health.md` (cancel penalties)
