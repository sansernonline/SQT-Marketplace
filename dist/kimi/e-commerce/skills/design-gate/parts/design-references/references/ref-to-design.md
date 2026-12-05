# Turning chosen references into the piece · design-references

Open after the owner picks references and before drawing anything (gate item 4 in `SKILL.md`). Fill the **borrow sheet** (section 0), then follow the rules while drawing, then run the checks in section H before the eye gate.

- Contents: [0 Borrow sheet](#0--borrow-sheet-write-it-before-the-first-shape) · [A Analyse](#a--analyse-the-reference) · [B Borrow](#b--borrow-the-thinking-not-the-shape) · [C Map](#c--map-to-the-client) · [D Mark craft](#d--mark-craft) · [E Combine](#e--combine-references) · [F Colour and type](#f--colour-and-type) · [G Depth](#g--depth-material-light) · [H Checks](#h--mockups-and-checks) · [I Presenting](#i--presenting-to-the-owner)

Why this file exists: on 2026-11-23 three logo rounds borrowed only the concept of each reference (an H made of stone bars, a chiselled corner) and lost the craft that made the reference beautiful: proportion, letter construction, real material and photographed light. The results read as generic icons and scored 5–7 of 10. Labels: `จากแหล่ง` = 2+ independent sources opened agree · `อนุมาน` = one source or our own inference. Sources: [`sources.md`](sources.md) section "Reference to design".

## 0 · Borrow sheet (write it before the first shape)

One row per picked reference, in the job's working notes:

| Column | Fill with |
|---|---|
| Reference | name · studio · year · link |
| Works for its client because | one mechanism, not an adjective (rule 4) |
| Craft to borrow | measured: proportion ratios · negative space · stroke contrast · corner radius · colour ratio by area · material and finish · light direction and softness · letter construction (rules 1–6) |
| Role in our piece | exactly one of: form · type · colour · finish · scene (rule 30) |
| What we change, because | each change tied to a fact about our client (rule 15) |
| Must not copy | its outline · its distinctive element · its whole layout (rule 7) |

Then write the **one idea** sentence (rule 14) and which references feed it. No sheet = do not draw.

## A · Analyse the reference

1. **Split each reference into named craft properties** before drawing: proportion, construction, negative space, stroke contrast, colour ratio, finish, type pairing. `จากแหล่ง`
2. **Measure, do not eyeball**: stroke to gap, counter to stroke, symbol to wordmark height, gap to cap height. Record the numbers. `อนุมาน`
3. **Record the negative space**: invert or fill the gaps and note which gaps carry meaning. `อนุมาน`
4. **One sentence per reference: "it works because ___"**, naming a mechanism (coin and vault), never "clean" or "modern". `จากแหล่ง`
5. **Study letters at letter level**: stroke contrast, terminals, joins, tracking, baseline, not just the typeface name. `อนุมาน`
6. **Record photography and material**: light direction, softness, shadow density, surface (matte stone · brushed metal · paper), palette of the scene. `อนุมาน`

## B · Borrow the thinking, not the shape

7. **Never reproduce an outline, a letter shape or the distinctive element.** Overlay ours on each reference at the same size; no shared dominant shape. `จากแหล่ง`
8. **Test similarity 4 ways**: looks alike · sounds alike · means alike · same overall impression. A "yes" on the dominant element means redesign (USPTO test; not legal advice; flag a trademark search for a real client). `จากแหล่ง`
9. **At most one reference per element; never a whole composition from one reference.** The borrow sheet shows one source per element. `อนุมาน`
10. **Drop category clichés** even if a reference uses them: list the 5 most common symbols in the category (house roof for builders, arrows for delivery, coins for payment); use none unless twisted with a reason. `จากแหล่ง`
11. **Swap test against 5 real competitors**: put ours among them in grey at equal size; it must be found at a glance. Competitors stay off the owner's board. `จากแหล่ง`
12. **Keep credit** of every reference in the notes; never trace or auto-vectorise one. `อนุมาน`

## C · Map to the client

13. **Start from the name.** Use a wordmark or lettermark unless the business has one everyday object people recognise instantly (a wallet for payment, a parcel for delivery); then the object may lead. Write the reason for any symbol. `จากแหล่ง` · object exception from owner scores 2026-11-23 (wallet 10 · parcel 8 · pin 8)
    **When the name itself names an object** (ตะกร้า = basket, กระเป๋า = wallet), at least 2 of the 3 directions show that object or its closest everyday cousin (basket → shopping cart), so a viewer gets what the shop sells without the name. Keep it drawn with the same craft as the letters, not as clip art. Owner 2026-11-24 on TakraDee: "อยากให้สื่อถึงตะกร้า หรือรถเข็นด้วย" after letter-only directions.
    **When the name names no object, use the industry's own symbol** that customers already read as the promise: security → shield, CCTV camera, lock; clinic → cross; logistics → box, truck. At least 2 of the 3 directions carry it. What the owner scored on FaoDee (2026-11-25/26, 11 rounds), in the order to apply it:
    - **One object per mark.** Shield, or camera, or lock, never two symbols together: shield + camera, camera on a letter, a lens inside a lock all read as "messy" or "too complex" ("จะเอากล้องก็กล้อง จะโล่ก็โล่"; lock with a lens keyhole 6/10, "ไม่ควรมีกล้องอยู่ข้างใน มันสื่อความหมายซับซ้อนไป").
    - **Draw the real professional product**, measured from a photo of it: a ceiling dome camera, not a bullet camera on a bracket ("ไม่มืออาชีพเลย"); keep the base only a little wider than the dome ("ไม่สมส่วน").
    - **The owner's winning recipe from the start:** two saturated hues (vivid blue + amber/orange), 3-stop gradient, soft shadow, thin extrusion, film grain (layers in [`scripts/depth_mark.py`](../scripts/depth_mark.py), distilled from the marks scored 7–10). Flat single-navy marks scored 5 even after a reviewer gave them 9.
    - **One twist that comes from the brand meaning, not a second symbol**: a tick breaking out of the shield for "ดี" scored 7; a camera hidden in a lock scored 6.
    - Flat, abstract or primitive-shape marks (lens ring, name disc, faceted letters) scored 3–6.
    - **Craft rules, researched and voted 2026-11-26** (3 independent voters; sources linked on each rule):
      1. Build depth from overlapping filled shapes, a lighter shape resting on a darker one, not from outlines (3/3 votes; [Apple HIG app icons](https://developer.apple.com/design/human-interface-guidelines/app-icons); matches the 10/10 wallet + card).
      2. Each gradient stays within one hue, 2–3 stops, shifting hue slightly toward the light and the shadow (not for a colour the owner praised, which keeps its hex: `feedback-to-change.md` step 2); never blend the two brand hues into each other, the middle turns muddy (3/3; [Josh Comeau, gradients](https://joshwcomeau.com/css/make-beautiful-gradients)).
      3. Put the twist in the negative space or the object's own parts (FedEx arrow, the tape that is an arrow), never as a second symbol (3/3; [FedEx, Lindon Leader](https://www.logohistories.com/p/fedex-logo-design-1994-landor-lindon-leader)).
      4. One light source, top left; every gradient, highlight, rim and shadow follows it (3/3; [Sketch Big Sur icon](https://sketch.com/blog/how-we-redesigned-the-sketch-icon-for-big-sur)).
      5. Show the owner only the refined best, always on real mockups; a mark rejected on a plain sheet was approved on ads and shops (2/3; [Sagi Haviv interview](https://www.logodesignlove.com/sagi-haviv-interview)).
      6. Before any colour or gradient, the black silhouette alone must read as the object at a squint, and the mark has at most 3 main shapes (added by 2 voters, against the "too complex" 6).
      - Shadows as 3–5 stacked layers tinted with the colour beneath, y offset about twice x (1 vote; [Josh Comeau, shadows](https://www.joshwcomeau.com/css/designing-shadows/)) is optional polish.
      - Rejected by all 3: tracing raster images to SVG, and keyline grids (only for icon sets). AI generation tools (Recraft, Ideogram) were rejected for now: they need paid plans for commercial use and owner approval to send anything out.
      7. **Start from the owner's winners, not a blank file.** Build on [`scripts/depth_mark.py`](../scripts/depth_mark.py) (the gradient, shadow, extrusion, light and grain layers of the marks the owner scored 7–10, plus the matching flat-design layers) and only draw the new object and twist. The choice log in `~/.claude/superuser-style.md` says which colour pairs and twists won. Drawing each brand from scratch is what produced eleven FaoDee rounds at 5–7.
      8. **When a striking first look is still out of reach after the loop**, offer the owner one route, once: an AI tool that outputs native SVG (Recraft or Ideogram, commercial use only on paid plans, checked 2026-11-26) for the first concepts, then redraw by hand in this recipe. Send nothing out before the owner says yes.
14. **Write the one idea in one sentence** ("the crossbar is a gold ingot between two stones"). The mark expresses that sentence and no second idea. `จากแหล่ง`
15. **Tie every change from a reference to a client fact** (initial, meaning of the name, product, place). `จากแหล่ง`
16. **Appropriate in tone, not a literal picture of the product.** Literal pictograms drift to clip art. `จากแหล่ง` The exception is the named object in rule 13: show it, but build it from the brand's own letters, material or construction so it is not a stock icon.
17. **A second reading only if planned** (H that is also a house); never claim one that is not drawn. `อนุมาน`

## D · Mark craft

18. **Black on white first**; colour and depth come after the form passes. `จากแหล่ง`
19. **Reads at 16 px and at about 1 inch.** Export 16 · 32 · 64 px and check the key shape and gap at 100 %. `จากแหล่ง`
20. **Minimum feature**: no stroke, gap or counter thinner than 1/16 of the mark height; at 16 px drop what does not survive, or make a small-size master. `อนุมาน`
21. **Squint / blur test**: after blur a distinct silhouette and main gap remain, unlike the competitor set. `จากแหล่ง`
22. **2–3 basic shapes with deliberate, unusual proportions**; more than about 4 primitives → simplify. `จากแหล่ง` · the number `อนุมาน`
23. **One stroke weight, one corner radius, one terminal style** across the mark and its companions (at most 2 values each). `อนุมาน`
24. **Optical corrections**: round shapes overshoot flat ones by about 1–3 % of the height; fix by eye what the grid gets wrong. `จากแหล่ง`
25. **Reversed version a touch lighter**: white on dark looks heavier. `อนุมาน`
26. **Grids and ratios guide construction; never add golden-ratio overlays afterwards** to justify a mark. `อนุมาน`
27. **Customise at least one letter with a reason** (cut, join, reshape), then re-space by eye. `จากแหล่ง`
28. **Space letters by area, not equal gaps**; blur the word and the texture looks even. `อนุมาน`

## E · Combine references

29. **One dominant idea; at most 2 borrowed principles + 1 client twist.** The idea sentence has no "and also". `จากแหล่ง` · the numeric cap `อนุมาน`
30. **Give each picked reference one role** (form · type · colour · finish · scene) and do not average them; averaging gives the generic middle. `อนุมาน`
31. **Many rough silhouettes, few finished directions**: at least 12 quick silhouette variants (an SVG agent's sketch sheet) before refining 3. Keep the sheet in the job folder; it is a working file, not something to show the owner. `จากแหล่ง` that practitioners sketch 30+ before refining · the SVG silhouette form and the floor of 12 `อนุมาน`
32. **Silhouettes before detail**: first round is flat shapes only, no gradients or shadows (the agent's form of "pencil first"). `จากแหล่ง` for rough-first · the flat-SVG form `อนุมาน`
33. **Stay with a promising idea** for 3+ rounds before switching; switch references only when it stalls, and log why. `อนุมาน`

## F · Colour and type

34. **1–3 colours; make full-colour, one-colour and reversed versions.** `อนุมาน`
35. **Keep the reference's colour ratio by area** (dominant · accent · neutral within about 10 points); change hue only for a client reason, and never copy a reference's brand hex (rule in `search-steps.md` step 6). `อนุมาน`
36. **Contrast 3:1 or more** for mark colours on light and dark backgrounds (WCAG 1.4.11). `อนุมาน`
37. **Type pairs are concord or contrast, never conflict**: one family in clearly different weights, or clearly different faces. `จากแหล่ง`
38. **At most 2 typefaces; one carries the personality.** Thai and Latin faces are chosen as a pair (matching weight and x-height feel). `อนุมาน`

## G · Depth, material, light

39. **The flat master passes rules 18–21 first; the dimensional version is the hero.** Depth never rescues a weak form. `จากแหล่ง` for "flat master first" · the dimensional hero comes from the owner's taste ("มีมิติ แสงเงา" 2026-11-17, OnNing wallet 10/10 2026-11-23), not from the sources, which keep the master flat and render material only on mockups
40. **Copy material from a real photo**, not from a generic gradient: highlight shape, bevel width, roughness, shadow softness, side by side with the photo. Prefer compositing a real licensed texture or photo over code gradients for stone, metal, paper; how to fetch, recolour and composite: [`photo-texture.md`](photo-texture.md). `อนุมาน` (2026-11-24: photo stone and gold leaf on HinThong C, owner accepted all 3 directions)
41. **One light for the whole scene**: same direction, warmth and softness on mark, object and background ([`depth-and-light.md`](depth-and-light.md)). `อนุมาน`
42. **Set depth numbers**: extrusion depth, mounting distance, cast-shadow offset; check at the final size. `อนุมาน`

## H · Mockups and checks

43. **Real touchpoints at believable scale** (sign, card, cup, app icon, favicon); note the real size. `จากแหล่ง`
44. **Straight-on or flat-lay mockups**, not dramatic angles. `จากแหล่ง`
45. **The scene light and palette match the lead reference's photography** (rule 6); composited signs get a contact shadow, the wall's texture and the photo's light direction. `อนุมาน`
46. **Craft check against each reference**: a row per rule-1 property, ours versus the reference, pass or fail. A fail on proportion, letter construction or material sends the piece back before the eye gate. `อนุมาน`
47. **Performance before taste**: one idea · 16 px · one colour · squint · swap · similarity, scored per candidate before anyone's opinion. `จากแหล่ง`
48. **Memory test**: a fresh reviewer sees the mark once, then sketches its main shape from memory; the main shape must match. `อนุมาน`

## I · Presenting to the owner

49. **3 directions spanning risk** (safe · adventurous · bold), each fully crafted: mono mark, reversed mark, 16 px view, 2+ mockups. `อนุมาน`
50. **Lead with the strongest; one paragraph of story per direction**, naming which reference fed it and what was borrowed. `จากแหล่ง`
51. **Evidence line**: add `ประกอบชิ้นงาน: ตารางยืม <มี · ไม่มี> · แนวคิดหนึ่งประโยค <n/3> · ร่างเงา <n> แบบ · ตรวจฝีมือเทียบต้นแบบ <ผ่าน n/3> · swap <ผ่าน n/3>` (composition: borrow sheet yes/no · idea sentence n of 3 · silhouettes n · craft check passed n of 3 · swap passed n of 3) to the `ด่านก่อนลงมือ:` line. No line = gate item 4 not passed.
