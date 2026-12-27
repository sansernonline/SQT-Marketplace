# playbook · animation — make a character or animal move naturally

Use when: an animal, mascot or character must walk, breathe, blink or react in a clip · a moving character looks floaty, stiff, jerky or fake
Result: a looping MP4 at 60 frames a second (H.264, the size of the platform) · one still of the character · the settings that made it
Main principles: [`design-principles`](../principles/design-principles/SKILL.md) · [`character-animation.md`](../principles/design-principles/references/character-animation.md) first · [`video.md`](../principles/design-principles/references/video.md) for the clip around it
Main skills: `creature-animation` (`references/tuning.md` · `scripts/make_clip.py`) · `image-generation` (`references/furry-animal.md`) · `video-editing` · `brand-kit` when the character is a mascot
Main patterns: Planning · Reflection (`handoff/agent-patterns`)

## ขั้นตอน — Steps (copy into the todo exactly)

1. Understand: who the character is, what it does in the clip, where the clip will be posted and at what size, and any picture the owner already likes · ใคร: หัวหน้าทีม
2. Lock the look on one still: proportions, markings, face, a background that stands out from the coat; friendly at first sight and every shape readable at 200 px wide · ใคร: `image-artist` ตัวใหม่
3. Pick the method from the `creature-animation` table (stays in place, or carries weight) and write the actions with their seconds · ใคร: `art-director` ตัวใหม่
4. Set the motion and run the check: planted paws slide 0, neck holds, loop closes, jolt near the calm walk · ใคร: `video-editor` ตัวใหม่
5. Make the small preview and one sheet of frames covering a full step; fix and repeat until the sheet is right, before any full render · ใคร: `video-editor` ตัวเดิม (ถือค่าการเคลื่อนไหว)
6. Render in full, then add sound, text and the product picture per `video-editing` when the brief asks for them · ใคร: `video-editor` ตัวเดิม (ถือค่าการเคลื่อนไหว)
7. Check (ตรวจ) the finished file against every item of `character-animation.md`, from a frame sheet and full-size frames, and compare the character with the approved still · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only)
8. Report: the clip, its size, length and frame rate, what was checked and how, whether it has sound, and the settings to make it again · ใคร: หัวหน้าทีม

## Done when

The motion check passes · the critic finds no floating head, sliding foot or jerk on the frame sheet · the character matches the approved still · the settings are saved beside the clip

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report.
