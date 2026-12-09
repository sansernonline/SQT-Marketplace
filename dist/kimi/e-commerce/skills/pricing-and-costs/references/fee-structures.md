# Fee structures — Shopee, Lazada, TikTok Shop (Thailand)

This file lists which fees each platform charges and how they combine. It holds no rates. Every platform sets its own rates, they differ by category and shop type, and they change several times a year. Read the current rate in the shop's own Seller Centre on the day you price, and write it in the rate-check log below.

Where to open (the platform's own pages):

| Platform | Open | Read |
|---|---|---|
| Shopee | https://shopee.co.th → Seller Centre (ศูนย์ผู้ขาย) | the fee policy page and Finance (การเงิน) for the shop's own rates |
| Lazada | https://www.lazada.co.th → Seller Center | the fee policy (นโยบายค่าธรรมเนียม) page for the shop's category |
| TikTok Shop | https://seller-th.tiktok.com/university/essay?knowledge_id=10012745 → Seller Center | the fee page and Finance for the shop's category |

If you cannot open the page (login needed, blocked, or the page changed), tell the user so plainly and mark the rate `(รอยืนยัน · ภายนอก: <platform>)`. Do not fill the gap from a blog or from memory.

Regulator note: the Trade Competition Commission of Thailand (สำนักงานคณะกรรมการการแข่งขันทางการค้า, กขค.) was reported in 2026 to have ordered large platforms to freeze rises in commission and fees for a set period while it reviews fee calculation. A freeze stops rises but sets no cap. News reports give 6 platforms frozen from 27 Aug 2026 to 27 Feb 2027 ([Nation Thailand](https://www.nationthailand.com/business/economy/40072839), news, checked 2026-12-09 via research notes · แหล่งเดียว). The regulator's own page was not opened (รอยืนยัน · ภายนอก: กขค. · ลองเปิดทั้งจาก cloud และ built-in browser https://www.otcc.or.th 2026-12-09 ไม่ได้). Status: in force per news. Check https://www.otcc.or.th before telling a seller that rates cannot change.

## 2026 changes and the GP-cut programme (1 Dec 2026 – 31 May 2027)

General information from news reports, not the platforms' own fee pages. Use it to know what to look for in Seller Centre, never as the shop's rate. GP (Gross Profit fee) is the Thai market's name for the total of the percentage fees the platform keeps.

**Rises earlier in 2026** (status: in force; source [The Standard Wealth, 9 Jun 2026](https://thestandard.co/e-commerce-selling-costs/), news, from research notes, page not reopened 2026-12-09 · แหล่งเดียว):

| Platform | Change reported | From |
|---|---|---|
| Shopee ทั่วไป | maximum commission line 13.38% → 14.98% | 1 Jun 2026 |
| Shopee Mall | maximum commission line 15.52% → 17.12% | 1 Jun 2026 |
| Lazada | marketplace and programme fees up about 1–2 points | 1 May 2026 |
| TikTok Shop ทั่วไป | maximum commission line raised to 9.63%, plus a growth-support fee up to 8.03% for every shop type | 6 May 2026 |
| Shopee small shops | shops with sales up to ฿10,000 in the 30 days before each monthly cut-off may get a 0.50–1.50% fee discount | 4 Aug 2026 (in force; Shopee fee policy, revised 3 Jul 2026, [help.shopee.co.th article 77254](https://help.shopee.co.th/portal/4/article/77254), official, checked 2026-12-09) |

These are single fee lines. The programme table below is the total GP range, so the two tables cannot be compared line by line.

**GP-cut programme** (status: in force from 1 Dec 2026, a voluntary deal between the Ministry of Commerce and 3 platforms, not a law; source [PPTV, 2 Nov 2026](https://www.pptvhd36.com/news/Wealth/286360), news, opened 2026-12-09; ranges also in [Nation Thailand](https://www.nationthailand.com/business/economy/40072839)). Rates go back to the 1 Jan 2026 level for 6 months:

| Platform | Total GP before | Total GP in the programme | Largest cut reported |
|---|---|---|---|
| Shopee | 8.03–19.26% | 8.03–13.91% | 33.30% |
| TikTok Shop | 13.38–21.94% | 11.24–17.66% | 35.00% |
| Lazada | 9.00–17.50% | 7.50–11.60% | 42.90% |

Who qualifies (same source):

- Sales on **that one platform** in a year: up to ฿1.8 million for a person (บุคคลธรรมดา), up to ฿3.5 million for a company (นิติบุคคล). Count each platform separately. VAT registration does not matter.
- Thai seller with an e-commerce commercial registration (ทะเบียนพาณิชย์อิเล็กทรอนิกส์). A person registers at the local administrative office or district office (อปท. / สำนักงานเขต); a company at the Department of Business Development (DBD, กรมพัฒนาธุรกิจการค้า) or the provincial commerce office.
- Electronics are excluded. Foreign sellers are excluded.
- The platform sends an invitation from November 2026, then checks the registration with DBD in about 10 working days. Late applicants are considered after that, so the 6 months are not guaranteed in full. Hotline: Department of Internal Trade (กรมการค้าภายใน) 1569.

Steps for the shop:

1. Check this year's sales per platform in Seller Centre (Finance). Over the line on one platform does not block the others.
2. If there is no e-commerce registration yet, register first (official page: https://www.dbd.go.th · รอยืนยัน the exact service page and fee · ลองเปิดทั้งจาก cloud และ built-in browser 2026-12-09 ไม่ได้: the site answers 403 with no text; DBD's e-commerce guide https://www.dbd.go.th/data-storage/attachment/54da48c8471e7fa220c10894f.pdf is from 2018 and gives no fee). For Shopee, a person needs a DBD commercial registration, and a company uses its 13-digit juristic number with no second e-commerce registration ([Shopee Seller Education article 28717](https://seller.shopee.co.th/edu/article/28717), 17 Nov 2026, ตรวจ 2026-12-09, platform policy in force).
3. Accept the platform's invitation in Seller Centre, then read the new rate on the fee page after DBD confirms.
4. Re-run `price-calc.mjs` with the new rate and `rates_checked` set to that day. Write a second run for 1 Jun 2027, when the programme ends and rates go back up (Shopee: the programme cuts the sales commission by up to 33.3% of the normal rate, depending on category, round 1 from 1 Dec 2026 and round 2 from 1 Jan 2027, both to 31 May 2027, so the end-date rate is the shop's normal rate on its fee page ([article 28717](https://seller.shopee.co.th/edu/article/28717), ตรวจ 2026-12-09, in force); Lazada and TikTok Shop: รอยืนยัน · ภายนอก: each platform · pages not found).
5. The ฿1.8 million line is also the direct-marketing licence line for a person; see `thai-business-docs` [`consumer-and-platform-law.md`](../../thai-business-docs/references/consumer-and-platform-law.md). The VAT line is a separate rule: `thai-tax`.

## Shopee

| Fee | Applies to | Basis | Read in Seller Centre |
|---|---|---|---|
| Commission (ค่าธรรมเนียมการขาย) | Non-Mall (ทั่วไป) and Mall, rate by category | % of price, including VAT | the category rate for the shop type |
| Transaction fee (ค่าธรรมเนียมธุรกรรมการชำระเงิน) | all orders paid through the platform | % of order | the current percentage and whether VAT is included |
| Credit-card instalment / SPayLater | orders paid that way | rate depends on the term; replaces the transaction fee on those orders | the rate per term |
| Service / programme fee (free-shipping, cashback programmes) | only shops enrolled in the programme | % of price | the programme's terms |
| Platform infrastructure fee | each completed order | fixed baht amount per order, plus VAT | the current amount |

Structure to keep: commission and transaction fee are both percentages, so add them. The infrastructure fee is a fixed amount per order. Programme fees apply only if the shop joined.

## Lazada

| Fee | Applies to | Basis | Read in Seller Center |
|---|---|---|---|
| Marketplace Service Fee (MSF, commission) | non-Mall and LazMall, rate by category | % of price, including VAT | the category rate for the shop type |
| Payment fee | all orders | % of order | the current percentage |
| Premium package / free-shipping programme | only shops enrolled | extra % of price | the programme's terms |
| Fixed per-order fee | check whether one exists now | baht per order | the fee policy page |

## TikTok Shop

| Fee | Applies to | Basis | Read in Seller Center |
|---|---|---|---|
| Commission | non-Mall and Mall, rate by category | % of price, including VAT | the category table (revised from time to time) |
| Transaction fee | all orders | % of order | the current percentage and whether VAT is included |
| Commerce Growth Fee | programme fee; check who is charged and whether a per-item cap applies | % of price | the fee page |
| Infrastructure / platform fee | per order; check any volume condition | fixed baht amount per order | the fee page |
| Affiliate commission | set by the seller per product | % paid to creators | the product's affiliate setting |

## LINE / Facebook

No platform commission. Costs are the payment channel (a card gateway charges a percentage: ask the provider, (รอยืนยัน · ภายนอก: payment provider · no single official page; read the provider's own price page, checked 2026-12-09); a PromptPay transfer to a personal account is usually free) and the seller's own shipping and COD fees (`shipping-compare.md`).

## Rate-check log (fill per shop)

| Date | Platform | Category | Commission | Transaction | Other | Fixed | GP-cut programme (Y/N) | Checked by |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
