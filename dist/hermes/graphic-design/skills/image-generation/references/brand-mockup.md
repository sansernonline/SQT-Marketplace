# Brand mock-ups: a logo shown on real things

Use for business cards, signs, shirts, packaging, a car or a shopfront that show the client's brand.

## 1 · Logo first

Supply the real logo file and place it by image editing (see `edit-brief.md`). Do not let the model draw the logo from a description: it bends the shape. "With logo (RECOMMENDED - uses image editing)"; "Without logo (AI generates interpretation)" is for a rough idea only (uipro cip-design).

## 2 · Scene recipe: one row per mock-up

Fill these columns for each scene: scene description · lighting · environment · props · camera angle · background · style notes · best for (uipro `mockup-contexts.csv`). Example row, quoted:

> "Marble Desk,Stationery,marble luxury desk surface premium,Business cards on white marble desk surface,Soft natural daylight,Minimalist desk setup,Pen plant small decor,45 degree overhead,White grey marble veins,Clean shadows soft edges,Business cards letterhead,photorealistic soft shadows luxury" (uipro cip)

Turn the row into a prompt with the lines of `prompt-anatomy.md`: subject, setting, light, camera, negatives.

## 3 · Material by brand mood

Match the finish to the brand's mood so the mock-up fits it (uipro cip-style-guide): a premium look, "Heavy cotton paper, leather, metal" with "Gold foil, emboss, deboss, soft-touch"; an eco or craft look, "Kraft paper, recycled materials". Do not copy the colours in that source; its contrast was not checked.

## 4 · Check

Open the render and point at the logo: its shape, colours and spacing match the file. One light, one grade across all mock-ups of the set (`brand-kit` `references/style-lock.md`).
