# Furry animal — soft, round and lifelike, drawn hair by hair

Open when route 2 (no image tool in the session) must show an animal with fur and the look is not flat, line, mascot or paper cut. The animal keeps cute, round proportions; the fur, eyes and light are what make it look real. It is a lifelike illustration, not a photo: if the user needs a real photo, use route 1 or 3.

Checked 2026-12-25: the sample cat in `assets/furry-cat/` rendered at 1200 × 1320 px in about 7 seconds.

## Steps

1. Copy `assets/furry-cat/` to the job's temp folder and start from it. For another cat, change only the patch shapes and colours. For another animal, redraw the shapes and keep the layer order.
2. Paint colour, markings, light and shadow in the layer SVGs, with blurred shapes. The hairs take their colour from there, so a flat layer gives flat fur.
3. Set the direction and length of the fur in `job.json`. Each `flow` point is `[x, y, angle, length]`: 0 right, 90 down, 180 left, 270 up.
4. Render, then open the PNG with `Read` at full size and at 400 px wide.

```bash
python <skill>/scripts/fur_render.py <job>/job.json --out _to_delete/<date>-<job>/animal.png
```

## Layer order (back to front)

| Layer | Fur | What it holds |
|---|---|---|
| `back` | no | Blurred room, floor, one wide soft shadow and one small dark shadow where the body touches the floor |
| `tail`, `body`, `hind`, `legs`, `fpaw` | yes | Narrow shoulders, wider hips, two front legs with a soft gap between them, hind paws at the sides, front paws as their own rounded shape |
| `toes` | no | Short, soft toe lines |
| `earback`, `earin`, `tuft` | back and tuft | Ears behind the head, blurred pink inside, loose pale hairs (`"loose": true` draws hairs with no shape under them) |
| `head` | yes | Round head, coat patches that run from the ears down past the eyes |
| `muzzle`, `face` | muzzle only | Two small puffs, then eyes, nose, mouth and whiskers on top |

## Proportions: use a young animal's

The first version (2026-12-25) kept cartoon proportions and put real eyes and spiky fur on them. The owner called it scary and out of proportion. What fixed it:

- **Head** round, nearly as tall as wide (190 x 160 on the sample) and about as wide as the hips, not a flat wide oval.
- **Body** with anatomy: neck, shoulders, two front legs, haunches. One plain blob looks wrong once it has real fur.
- **Eyes** big (each about a fifth of the head's width), just below the middle of the head, about one eye-width apart.
- **Nose and mouth** tiny and close together, right under the eyes.

## Keep it gentle

- **Pupils wide open:** about three quarters of the iris, in warm dark brown. A bright yellow iris with a small pupil stares at the viewer.
- **Rim soft and brown,** thin and slightly blurred. No black outline, no slanted outer corner.
- **Catchlights:** one large, one small, in the same place in both eyes.
- **Fur short, fine and calm:** length 3 to 9 on a 400-unit canvas, `width` 0.6, `density` 1.9, `soft` 0.5. Long thick hairs turn into spikes.
- **Fur direction:** away from the nose, up the forehead, out over the cheeks, down the chest, along the tail.
- **Patches in soft tones** (warm grey, not near-black), with a slightly soft edge.
- **Whiskers** thin, few and tapered; they never cross the eyes.

## Make every shape readable

The second version (2026-12-25) put a white cat on a cream wall with pale shading, and the owner could not see the shapes.

- **Background against the animal:** a clearly different hue and darker value than the main coat. White or cream cat: muted teal or green wall. Dark animal: pale wall.
- **Edge shading:** along the inside of each outline (head, ears, body, legs) a blurred warm-brown stroke, 7 to 12 units wide, 40 to 60 % opacity. It turns the form without drawing a line.
- **Where parts overlap:** a stronger soft shadow under the chin, beside the front legs, between them, and above the hind paws. Fade the leg shadows out at the top.
- Paint these shadows on the layer behind or inside a clip, never as a see-through shape in a layer with fur: it grows dark hairs.
- **Legs are not posts:** wider at the shoulder, a slight bend at the elbow, narrower at the wrist, then a round paw. Shade their sides with a wide soft stroke (8 units, blur 4), not a narrow dark one, which looks stiff.
- **Front paws are rounded domes,** drawn as their own layer, wider than the wrist, with a scalloped lower edge and 3 short curved toe lines. A leg that simply widens at the bottom looks flat.
- Patch edges blurred by about 1 unit, not 3.

## Check before sending

- [ ] At 200 px wide, head, ears, body, both front legs, paws and tail can each be pointed at

- [ ] Fur breaks the outline all the way round, and no straight edge shows in the ears or on the paws
- [ ] Seen fresh, it looks friendly: no stare, no spikes, no hard black round the eyes
- [ ] Both eyes look the same way, and the light comes from the same side everywhere
- [ ] The body sits on the floor: contact shadow visible
- [ ] At 400 px wide the face still reads at once
