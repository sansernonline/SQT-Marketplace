# Menu · price tag · shelf label

Covers restaurant and café menus (printed, wall board, table tent, QR or LINE menu) and shop price tags and shelf labels. Bleed, CMYK, ppi and fonts for print live in `print-ready-files`; LINE rich menu sizes live in `line-design`. This file adds reading order, price layout, size for reading distance, and the Thai price-display duty. Sources are in [`sources.md`](sources.md), section "Menu and price tag". Evidence labels follow `superuser` `references/evidence.md`.

## Thai price-display duty (checked 2026-12-02)

| Point | What it means for the layout | Label |
|---|---|---|
| Legal base: พ.ร.บ.ว่าด้วยราคาสินค้าและบริการ พ.ศ. 2542, มาตรา 28 (the committee may order prices shown) and มาตรา 40 (penalty) | Every item sold must carry a visible price; a menu with "ราคาตามวัน" or no price on some lines likely breaks it (the sources state the duty, not this case) | จากแหล่ง · the "ราคาตามวัน" case is อนุมาน |
| Current notice: ประกาศคณะกรรมการกลางว่าด้วยราคาสินค้าและบริการ ฉบับที่ 68 พ.ศ. 2568 เรื่อง การแสดงราคาสินค้าและค่าบริการ, dated 1 July 2568 | Named on Ministry of Commerce provincial pages (Phetchaburi https://phetchaburi.moc.go.th/th/content/category/detail/id/161/iid/122926 opened 2026-12-07, Ranong, Nakhon Pathom) · covers shops and menus; online listings fall under notice No. 70/2563 | จากแหล่ง |
| Price per unit (plate, glass, piece, 100 g), written with Arabic numerals; other numerals may appear beside them | A Thai-numeral-only price (๑๒๐) is not enough; show 120 | จากแหล่ง · PostToday 19 Aug 2568 https://www.posttoday.com/smart-sme/728941 (opened 2026-12-07); Royal Gazette full text not yet opened |
| Item names in Thai; other languages may be added | An English-only menu or label is not enough; put Thai first or beside | จากแหล่ง · same PostToday article |
| Any extra charge (service charge, VAT on top, corkage, sharing fee) shown next to the prices, clearly and in full | Print it at the top of every price page or beside each price, not only on the last page or the bill | รอยืนยัน · agent: same |
| Charged price must equal the shown price; charging less is allowed | Reprint or sticker over old prices the day prices change; a QR menu must update the same day as the printed one | รอยืนยัน · agent: same |
| No price, an unreadable price, or a higher charge: fine up to 10,000 baht; customers may refuse an undisclosed service charge (OCPB) | Make price and charges readable at the distance the customer stands | จากแหล่ง |
| Service charge "not over 10%" | DIT guidance quoted by OCPB and news, not a clause found in the act; do not print it as law | อนุมาน |
| Whether a menu must state "VAT included" | Not found as a separate rule. Safe default: either all prices include VAT and say so once ("ราคารวมภาษีมูลค่าเพิ่มแล้ว"), or show "+ service charge 10% + VAT 7%" by the prices | ยังไม่ได้ตรวจ |

Official pages: [OCPB on service charge](https://www.ocpb.go.th/news_view.php?nid=6954) · [Phetchaburi Commerce Office on notice 68](https://phetchaburi.moc.go.th/th/content/category/detail/id/161/iid/122926). The full text of notice 68 was not found on ratchakitcha.soc.go.th or dit.go.th on 2026-12-02; before a client prints, open the Royal Gazette copy or call the DIT hotline 1569 (ยังไม่ได้ตรวจ) and fix any line above that differs.

Sample lines that satisfy the duty:
```
ข้าวผัดกุ้ง  Shrimp fried rice        120
ชาเย็น (แก้ว)  Thai iced tea (glass)    45
ราคารวมภาษีมูลค่าเพิ่มแล้ว · ค่าบริการ 10% คิดจากราคาอาหาร
```

## Reading order and layout

1. **Sections in the order people eat:** starters → mains → rice and noodles → drinks → desserts. Café: coffee → non-coffee → tea → bakery. People read a menu like a page, top-left first, then scan section heads (อนุมาน).
2. **Section heads are the largest text after the shop name;** item names next; descriptions smallest and lighter.
3. **Price column:** right-aligned, tabular (fixed-width) digits so the units line up. Keep the price on the same line as the name, a short gap away. Long dotted leaders from name to price push the eye to compare prices; use them only on cheap street-food boards where the price is the point (อนุมาน).
4. **฿ placement:** notice 68 is reported to ask for Arabic numerals, not a currency sign (รอยืนยัน, see the table above). Either drop ฿ on each line and print "ราคาเป็นบาท" once in the header, or put ฿ before or after the number the same way on every line. Never mix "฿120", "120.-" and "120 บาท" on one menu.
5. **No .00 on whole baht.** Write 120, not 120.00; decimals only for priced-by-weight items.
6. **One highlight per section** (box, colour or photo) for the dish the shop wants sold; more than one per section and nothing stands out.
7. **Options and add-ons** (size, extra egg +10) sit right under the item, indented, with their own price.
8. **Allergens and spicy level** as a small fixed icon set with a key at the bottom; do not invent new icons per page.

## Photo or no photo

| Case | Choice |
|---|---|
| Tourist area, many foreign guests, or dishes people do not know by name | Photo for each signature item, one per section at most for the rest |
| Café or bistro sold on mood | 1 hero photo per page or none; type does the work |
| Street food, made-to-order, many items | No photos on the board; a photo strip of 3–5 best sellers above it |
| Price tag or shelf label | No photo; the product is in front of the customer |

Every photo must be the real dish from this shop, plated the way it is served. A photo that shows more than the guest gets invites complaints. Do not put generated food images on a menu: the guest orders what the picture shows (อนุมาน).

## Size for reading distance

Letter height = Thai consonant body (measure ก in your font) or Latin capital height, at real size. Rule used: about 1 cm of letter height per 1–1.2 m for easy reading; road-sign research allows 1 cm per 3.6 m as the far limit (อนุมาน from sign guides, see sources). Thai fonts run small: set Thai 1–2 steps above the Latin size (`design-principles` typography).

| Piece | Reading distance | Item name | Price | Notes |
|---|---|---|---|---|
| Hand-held menu | 30–45 cm | 14–16 pt Thai | same size, bold | Description 11–12 pt, never below 10 pt |
| Table tent | 0.6–1 m | 20–28 pt | 24–32 pt | Both faces the same, or front = promo, back = list |
| Counter board | 2–3 m | letter height 25–30 mm | 30–35 mm | 8–15 items per board |
| Wall board behind counter | 4–6 m | 40–60 mm | 50–70 mm | Order of the queue: what people choose first is on the left |
| Shelf label | 1–1.5 m | 4–5 mm minimum; 8–15 mm by the rule above | 10–15 mm, the largest thing | Unit and size (500 ml, ต่อ กก.) next to the price |
| Price tag on the item | 30–60 cm | 3–4 mm | 6–10 mm | Thai name may be short; price must be complete |

Check: print one line at real size, stand at the distance, read it. Bold weights beat thin weights at every distance.

## Common sizes

| Piece | Size | Note |
|---|---|---|
| Single menu | A4 210 × 297 mm · A3 folded to A4 (4 pages) | Laminate or use a wipe-clean cover; laminating adds a margin, ask the shop |
| Long café menu | DL 99 × 210 mm · 1/3 A4 | Fits beside a cup on a small table |
| Table tent | A5 or A6 face, folded to a triangle or in an acrylic stand | Acrylic stand sizes vary; measure the stand slot |
| Wall or counter board | A1 594 × 841 mm · A0 · vinyl per shop | Vinyl ppi per `print-ready-files` |
| Shelf label | Measure the shelf channel height first (often around 39 mm, ยังไม่ได้ตรวจ for Thai shelves) | Paper strip or sticker; test one before a full run |
| Price tag | Small sticker or hang tag, e.g. 30 × 20 mm to 50 × 30 mm | Price printer label sizes vary by model |

## QR or LINE menu

- Phone width first: one column, item name and price on one line, photo optional on the right.
- Same prices, names and charges as the printed menu on the same day.
- QR on the table: at least 2 × 2 cm (starting value, ยังไม่ได้ตรวจ), with a white margin of 4 modules around it; test-scan the printed copy from the seat. Never print a QR that points to a made-up or not-yet-live link.
- A LINE OA rich menu tile that opens the menu: sizes and limits in `line-design`.
- Print the service charge and VAT line on the first screen, not only at checkout.

## Check before sending
- [ ] Every item has a price in Arabic numerals per unit; item names in Thai
- [ ] Service charge and VAT line beside the prices on every price page and the first QR screen
- [ ] One ฿ style on the whole piece; prices right-aligned and tabular
- [ ] Read at real size from the real distance
- [ ] Photos are real dishes from this shop
- [ ] Print specs per `print-ready-files` before it goes to a print shop
