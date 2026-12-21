# Product mockups & App Store / Play Store screenshots · design-by-type

Open when compositing a product into a realistic mockup scene or designing App Store / Google Play screenshot sets. (For physical box/pouch dielines and Thai food/cosmetic label law, open `print-ready-files` `references/label-packaging.md` and `references/packaging-dieline-ppwr.md`.)

## 1 · Realistic product mockups
- Match **key light direction**, **shadow softness**, **ambient bounce tint**, and **perspective vanishing lines** to the background plate.
- Always draw a tight **contact shadow** directly where the product meets the surface (separate from the softer cast shadow); without a contact shadow, objects float and read as pasted-on AI art.
- Wrap labels cleanly onto cylindrical/curved surfaces (cylindrical warp + subtle edge highlight/falloff) rather than flat perspective skew.

## 2 · App Store & Google Play screenshots
- **Check exact pixel dimensions live** on Apple App Store Connect Help (`https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications`) and Google Play Console Help (`https://support.google.com/googleplay/android-developer/answer/9866151`) before setting canvas sizes — store specs change with new devices (checked 2026-12-21; never rely on memorized pixel tables).
- **1 benefit headline per frame** (≤ 6 words, legible at search-thumbnail width — verify at 180 px wide via `scripts/small_size_sheet.py`).
- **Visual rhythm across 5–6 frames:** Frame 1 = single clearest outcome + real hero UI · Frames 2–4 = top 3 workflows with focused callouts (no cluttered micro-text) · Frame 5 = social proof / trust / Thai-language support.
- **Export:** sRGB PNG (no alpha transparency where Apple/Google disallow it); real UI screenshots only (never invented fake screens).
