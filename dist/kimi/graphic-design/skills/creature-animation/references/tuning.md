# Tuning `cat3d.c`

One unit is about 1/20 of the cat's length with the head. x is forward, y is up, z is the cat's right.

| To change | Where |
|---|---|
| Proportions, head shape, ears, legs, paws | `build()`: each `cone` is a limb, each `ell` an ellipsoid; the last number is fur length |
| How softly parts melt together | `K[]` in `map()`: larger blends more |
| Markings | `coat()`, in standing-pose coordinates; the head uses its own axes |
| Eyes, pupils, eyelids, highlights | `eyeCol()`, size in `EYE` |
| Order of the feet | `PHASE[]`: right hind, right fore, left hind, left fore |
| Paw path, lift, roll | `footAt()` |
| Bounce | in `simulate()`: gravity `G`, leg stiffness `95`, leg damping `14` |
| Head steadiness | `spring(&hd, …, 15, .75)`: a lower first number trails more |
| Ears, tail | `spring(&er, …)` and the loop over `NT` |
| Head turns, blinks, ear flicks | `look`, `bt[]`, `tw`; times are seconds inside the loop |
| Camera, light, room | `main()` and `room()` |

## Another animal

Keep the skeleton and the physics; change `build()` and `coat()`. Dog: longer muzzle (move the muzzle ellipsoids forward), legs 10 to 20 % longer, `DUTY` about .58. Rabbit or bird: the four-leg walk does not fit, so write a new `footAt()` first and check it before drawing anything.

## Known limits

- One walk on a flat floor. Sitting down, jumping and eating need new foot paths and poses.
- No motion blur, so keep the step cycle above about 0.7 seconds.
- The number of cycles must be even: the tail sways once every two.
- Drawn on the processor. Halving width and height makes it about four times faster.

## Smoothness, measured 2026-12-25 (average / worst jolt, at 60 frames a second)

| Part | First version | Now |
|---|---|---|
| Front legs | 256 / 2112 | 143 / 549 |
| Hind legs | 207 / 904 | 140 / 445 |
| Tail | 174 / 729 | 58 / 146 |
| Head | 19 / 37 | 18 / 44 |

## Speed

Measured 2026-12-25 on 2 cores: 1080 x 1920 with 2 samples about 7 seconds per frame, 306 x 544 with 1 sample about 0.35 seconds. Each small tile of the picture tests only the body parts it can see; keep that when changing `map()`.
