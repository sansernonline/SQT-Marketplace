---
name: creature-animation
description: Use when an animal or character must walk or move in a clip, แมวเดิน
---

# Creature animation: a body with weight, not cut-out pieces

Moving flat pieces of a drawing makes the head float and the feet look stuck on, however well each piece is drawn. For a body that turns, walks or carries weight, build one 3D body on a skeleton and let physics move it.

Not for: animated text, logos and slides, cutting, subtitles, sound → `video-editing` · a still of a furry animal → `image-generation` (`soft-real`) · an animated LINE sticker → `line-design`.

What good looks like: [`design-principles/references/character-animation.md`](../../principles/design-principles/references/character-animation.md). The order of a whole job: playbook [`animation`](../../playbooks/playbook-animation.md).

## Pick the method first

| The clip needs | Use |
|---|---|
| The animal stays in one pose: breathing, blinking, a head tilt, a tail swing | Move the layers of the still picture |
| Walking, turning, anything where feet carry weight | `scripts/cat3d.c` through `scripts/make_clip.py` |
| A person's real footage, or photo realism | Neither: say so and suggest filming or a video model |

## Make a walking cat

```bash
python <skill>/scripts/make_clip.py --check
python <skill>/scripts/make_clip.py --preview --out _to_delete/<date>-<job>/preview.mp4
python <skill>/scripts/make_clip.py --out cat-walk.mp4
```

1. **Check.** Prints how far a planted paw slides (must be 0), how much the neck stretches, whether the loop closes, and the jolt of every body part. The script stops when a paw slides or the head leaves the neck, and warns when the legs jolt.
2. **Preview.** Small and quick. Pull about 12 frames that cover one full step into one sheet and look at them: `ffmpeg -i preview.mp4 -vf "select='lt(n,26)*not(mod(n,2))',tile=7x2" -frames:v 1 sheet.png`. The preview runs at 30 frames a second, so judge the poses there, not the smoothness.
3. **Full render.** 60 frames a second, about 40 minutes on 2 cores, so tell the person first and wait for it before replying. Stopped renders go on from the last finished part.
4. Look at 4 frames of the finished file at full size: eyes, feet on the floor, ears, and the last frame against the first.

Coat, pace and stride are options (`--coat`, `--step`, `--stride`). For the look, the pose or another animal, read [`references/tuning.md`](references/tuning.md).

## Rules that make it look alive

- **Feet lead.** Fix each paw to one spot on the floor for as long as it stands there. The body moves over it. Never slide a foot to match a background.
- **Weight falls and is caught.** Hips and shoulders are masses under gravity; standing legs push back like springs. The bounce comes out of that, so do not add a sine wave on top.
- **Legs bend by themselves.** Give the paw and the hip a place and solve the joints between them (inverse kinematics). Elbows point back, knees point forward.
- **Paws roll.** Heel up before lifting, fold in the air, open before landing. A flat paw that goes up and down looks like a stamp.
- **The head is carried.** It hangs on the neck through a soft spring, steadier than the body, and its base sits inside the neck so no gap can open.
- **Loose parts follow late.** Ears, tail and belly are springs: they trail the body and settle after it.
- **Hips and shoulders disagree a little.** They rise at different moments, sway to the standing leg and turn opposite ways.
- **Fur and markings belong to the skin.** Look them up on the standing pose, or they swim while the body bends.

## Rules that make it smooth

The first version walked correctly but looked jerky (owner, 2026-12-25). The jolt numbers showed why, and each fix brought them down:

- **No sudden start or stop.** A foot must leave and land with zero speed, so ease its path at both ends (`easef`). Mixing in any straight-line motion puts a kick at lift-off.
- **No snapping knees.** As a leg gets close to full length, slow it down before it is straight (`ik` does this from 88 % on).
- **Calm rhythm.** About one step cycle a second, short steps, and one tail sway over two cycles. Fast small movements read as shaking.
- **60 frames a second,** 2 samples per pixel on the cat, so fur edges do not flicker.
- **Measure, then render.** Jolt is the sharpest change of speed of a part. Calm walk: legs worst about 550, tail 150, head 45. A single high value for an ear is the planned ear flick. When a number jumps after a change, fix the motion; do not hide it with blur or more frames.

## References
- [`references/tuning.md`](references/tuning.md): open to change the look, the pace, the markings or the animal, and for measured speed

## Check before sending

- [ ] The check shows slip 0, a closed loop, and jolt numbers near the calm walk
- [ ] The file is 60 frames a second
- [ ] Neck, shoulders and hips read as one body in every frame of the sheet
- [ ] Each standing paw touches its own shadow
- [ ] Markings stay in place from frame to frame
- [ ] The person knows if the clip has no sound, and that this is a 3D look, not the drawn still
