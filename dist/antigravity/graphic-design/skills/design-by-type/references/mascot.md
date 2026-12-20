# Mascot from scratch

Open when a brand needs a character: a mascot for a shop, product, app, event or school. A logo that merely includes a drawn animal is `logo.md`. Keeping a finished character consistent across AI images is `brand-kit` `references/style-lock-sheet.md`; this file covers making the character before that lock. Rights: who owns the drawing and whether an AI-made character can be protected is in `brand-kit` `references/rights-and-trademark.md`; read it before you promise exclusivity.

## 1 · Brief (answer in writing before sketching)

| Question | Why |
|---|---|
| Who sees it and where (packaging, LINE stickers, app, costume, signs)? | Decides detail level and whether it must work as a 3D costume |
| 2 to 3 personality words (cheerful · wise · cheeky) | One personality per character; a list of 8 draws a blur |
| What does it do for the brand (guide, proof of quality, comic relief)? | Gives it a job and a pose set |
| What object, animal or idea comes from the business world? | Seed from the work, not from a random cute animal (see `meaning-first.md`) |
| Never-do list (culture, religion, a real person, another brand's mascot) | Avoids a likeness or offence problem |
| Name and one-line backstory | Helps copy and consistency; keep it short |

## 2 · Concept and silhouette test

1. Sketch 10 thumbnails in solid black shapes only, 3 cm wide. Keep the 3 whose silhouettes differ most.
2. **Silhouette test:** fill the shape solid black. A stranger should name the kind of creature or object in 3 seconds, and 2 different mascots must not look alike. Fail → change the outline (ears, tail, hat, proportion), not the colours.
3. Use few, simple base shapes (circle, rounded square, triangle). Round and soft reads friendly; angular reads fast or tough.
4. Head about 1/2 to 1/3 of body height for a friendly look; large eyes set low in the face read younger (อนุมาน, a common character-design habit).
5. Limit the palette to 3 to 5 colours taken from the brand kit, one dominant. Colour comes after the silhouette passes.
6. Run the first-look score in `first-look-score.md` on the 3 survivors, then follow the blend and owner pick of `SKILL.md`.

## 3 · Build the model sheet

The model sheet is the file every later drawing is checked against. Build one page with:

1. **Turnaround:** front, three-quarter, side and back, at the same height with guide lines at the eyes, shoulders, waist and feet so the proportions stay fixed.
2. **Expression set:** at least 6 (happy, sad, surprised, angry or cheeky, thinking, sleepy), same head shape each time; only eyes, brows and mouth change.
3. **Pose set:** 4 to 6 poses that match the brand job (wave, point, hold the product, celebrate, run, sit).
4. **Colour chart:** hex per part, plus the outline weight and the shadow rule.
5. **Size rules:** smallest size it must hold (a 64 px sticker thumbnail, a favicon crop of the head); a simplified head-only version for small use.
6. **Do and do not:** 3 wrong examples (stretched, wrong colour, wrong outline).
7. **Clear space and lockup** with the wordmark if it appears beside the logo.

## 4 · Check before sending

- Silhouette test passed by someone who did not draw it.
- Model sheet has all 7 parts; the head-only version still reads at 64 px (`scripts/small_size_sheet.py --type logo`).
- No resemblance to a known mascot: reverse image search the final front view, record the result and date.
- For AI help: keep the prompts, the tool and its terms of use, and the human edits; ownership limits are in the rights file above. Label rule for published AI images in `campaign-set` `references/ai-disclosure.md`.
- Hand the sheet to `brand-kit` (style lock) so later AI images repeat the same character.
