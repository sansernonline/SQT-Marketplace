# Certificate · invitation card · AR invite

Open for a certificate or award, a printed or digital invitation (wedding, event, launch), or an invite that opens an AR (augmented reality) view. Print sizes, bleed and PDF follow `print-ready-files`; the type sequence and blend follow `SKILL.md`. Poster-style key visuals are `poster.md`.

## 1 · Certificate

1. **Content, in reading order:** issuer (logo) → title ("ใบประกาศนียบัตร" or "Certificate of ...") → "this is to certify that" line → recipient name (the largest text after the title) → what for (course, hours, result) → date and place → signature lines with printed name and role → certificate number or verification code.
2. **Facts the owner must supply** (never invent): recipient names, hours, dates, signer names and roles, any accreditation wording. Unknown → `(รอยืนยัน · ผู้ใช้: ...)`.
3. **Layout:** A4 landscape is the usual size (297 x 210 mm; a US shop may use Letter, ask). Centre axis, generous margins, a border or frame that does not touch text. Recipient name sits where a long Thai name still fits on one line at its size; test the longest name in the list.
4. **Bulk names:** keep the name as one text layer and merge from a spreadsheet; export one PDF per person, file names `certificate-<id>-<name>.pdf`. Test 3 edge cases: the longest name, a name with tone marks stacked (e.g. "ณัฏฐ์"), and a single-word name.
5. **Trust cues:** signature images with owner's permission, a serial number, and a QR code linking to a verify page the issuer controls. Do not copy another body's seal or accreditation mark without its permission.
6. **Print:** 300 ppi, text as outlines or embedded fonts, matt or textured paper, leave the signature area free of pattern so ink shows.

## 2 · Invitation card

1. **Facts first:** who invites · what · date and day · time · place with map link or QR · dress code · RSVP method and deadline · contact. Any not supplied → `(รอยืนยัน · ผู้ใช้: ...)`; never place a guessed date or venue in a card.
2. **Hierarchy:** the occasion and the host names first, then date and time, then place. RSVP last but findable.
3. **Thai conventions:** wedding wording, titles and the order of names follow the family's wish; ask for the exact text and keep it unchanged. Buddhist-era years if the family uses them (พ.ศ.), state which calendar is shown.
4. **Sizes:** printed card often A6 (105 x 148 mm) or 5 x 7 in; a digital card 1080 x 1920 px for stories or 1080 x 1350 px for a feed. Check the platform page for current sizes (`campaign-set` `references/platform-sizes.md`).
5. **QR:** at least 2 cm square on print, quiet zone around it, tested by scanning a printed proof. Link to a short page that works on a phone.
6. **Print finish:** foil or emboss as its own layer per the printer (`print-ready-files`); ask for a proof, since cost per change is high.

## 3 · AR invitation card

An AR invite is a printed or digital card that, scanned, opens a 3D or animated view in the phone camera.

1. **Decide whether AR earns its place.** It suits younger audiences and launches; for formal or elder-heavy guests, keep a plain card with all facts, and treat AR as a bonus.
2. **Facts live on the card, never only inside the AR view.** Date, place and RSVP print on the card; AR adds a greeting, a model or an animation.
3. **Pick a route that needs no app download:** a web-based AR page opened by QR (WebXR or an AR-link service), or an Instagram or Snapchat effect. App-based routes lose guests. `(รอยืนยัน · ภายนอก: open the chosen platform's current AR docs and effect-publishing limits before promising a route; not checked this round)`.
4. **Image-target cards** (the camera recognises the card art) need a detailed, high-contrast, non-repeating picture; flat colour fields and symmetric patterns fail tracking. Keep one marked tracking area, test under dim light and at a slant.
5. **Fallback:** a visible short URL and a QR that opens a plain page for phones without AR support.
6. **Size and speed:** 3D model small enough to load on mobile data in a few seconds (set a budget with the developer; a number is `(รอยืนยัน)`), a one-line instruction on the card ("สแกนแล้วยกกล้องขึ้น").
7. **Privacy:** camera access prompts must come from the page; do not collect guest data beyond RSVP, and if names or phones are stored in Thailand, follow `e-commerce:pdpa-workflow` or `software-development:pdpa-compliance`.
8. **Check:** test on one iPhone and one Android phone, on mobile data, in a dim room; print a proof at real size and scan that, not the screen.

## 4 · Check before done

- Every fact either given by the owner or marked `(รอยืนยัน)`.
- Longest name, longest venue line and Thai tone marks tested at the final size.
- QR scanned from a printed proof; AR tested on 2 phones; fallback link works.
- Stiffness check from `design-gate/no-ai-look`; `ด่านก่อนลงมือ:` line complete.
