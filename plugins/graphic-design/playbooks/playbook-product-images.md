# playbook · product-images — listing photos for Shopee, Lazada, TikTok Shop

Use when: a product goes on a marketplace and needs a cover and detail images · "ทำรูปสินค้า" · several products need one look
Result: per product a cover plus detail images per platform (JPG, named per `brand-kit`) · one untouched original set · a banned-items check table
Main principles: [`design-principles`](../principles/design-principles/SKILL.md) · [`product-images.md`](../principles/design-principles/references/product-images.md) first
Main skills: `marketplace-product-images` (`references/shoot-brief.md` · `references/worked-example.md`) · `image-generation` (edits and backgrounds) · `brand-kit` (style lock sheet · naming) · `copy-claims-check` for any text on the images · `sales-copy` (plugin `e-commerce`, if installed) for the listing text · agents `art-director` · `design-critic` · `brand-keeper` · team rules in [`team-roles`](../skills/superuser/references/team-roles.md)
Main patterns: Planning · Reflection (`handoff/agent-patterns`)

## ขั้นตอน — Steps (copy into the todo exactly)

1. Understand: which products and platforms, what photos exist, and the size, count and file-size limits read live from each platform's official page (`marketplace-product-images` size table; anything not opened is `(รอยืนยัน · ภายนอก: <platform page>)`); open `product-images.md` · ใคร: หัวหน้าทีม
2. Plan: one row per product in a table `สินค้า | ภาพปก | ภาพรอง | สีหรือรุ่น | ตรวจด้วยอะไร`; no usable photo → write the shoot brief per `shoot-brief.md` · ใคร: หัวหน้าทีม
3. Lock one look for the whole shop (background, light, angle) per `brand-kit` style lock sheet, then run the medium's pre-work gate (live references · 3 directions · one picked) · ใคร: `art-director` ตัวใหม่
4. Make the cover and detail images per `marketplace-product-images` steps 1–3: product fills the cover, no frame, each colour image matches what ships; AI may change only the background, never the product · ใคร: `art-director` ตัวใหม่ per product
5. Check (ตรวจ) every image, not only the cover, against the banned-items table, the platform limits from step 1, and `product-images.md`; text on images goes through the `copy-claims-check` 8 items · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
6. Fix the findings the lead has confirmed · ใคร: `art-director` ตัวใหม่
7. Check (ตรวจ) again every earlier finding, and compare the whole shop's set with the lock sheet and the brand kit · ใคร: `brand-keeper` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
8. Report: files per platform with names, the original set, the banned-items table, open `(รอยืนยัน)` limits; uploading to the shop is `รออนุมัติ` · ใคร: หัวหน้าทีม

## Done when

Every image passes the banned-items table and the platform limits checked live · the product in every image is the real product · one original set without text is kept

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report.
