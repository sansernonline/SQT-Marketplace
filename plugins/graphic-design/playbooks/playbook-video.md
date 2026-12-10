# playbook · video — short video and motion work

Use when: Reels · TikTok · Shorts · video ads · animated text · animated logos · editing and adding subtitles from existing footage
Main principles: superuser `design-gate/parts/design-method/guide.md` · the medium's principle file in [`design-principles`](../principles/design-principles/SKILL.md)
Main skills: `video-script` · `video-editing` · `brand-kit` · `video-editing` part `narration-th`

## ขั้นตอน (Steps) (copy into the todo exactly)

1. Write the 7-field `เนื้อหา:` brief per `design-method` steps 1–4 (reuse `โปรเจกต์` from `DESIGN.md`); its `ความหมาย` is the main message, then write a 3-second hook for it · ใคร: `social-creator` ตัวใหม่ (hook text and script) · the motion shot list and the shot-by-shot brief belong to `art-director`
2. Make a sheet per character (`video-script` `references/characters.md`), then a shot list per `video-script`: picture · on-screen text · voice-over · SFX and music cues · timing · screens look like real use · ใคร: `art-director` ตัวใหม่
3. Set the motion rhythm per `video-editing`: define timing in milliseconds · choose the easing curve (the pattern of speeding up and slowing down) · keep on-screen text up long enough to read · ใคร: `art-director` ตัวใหม่
4. Write the shot-by-shot brief for the video tool or for shooting on a phone · ใคร: `art-director` ตัวใหม่
5. Once footage or audio exists: cut, join, adjust loudness, pair slides with audio, and export per `video-editing` · Thai subtitles per `video-editing` · if the user will not record audio → generate narration from the script per `video-editing` part `narration-th` (gives subtitles and slide timing in one round) · a job that delivers only a brief skips this step · ใคร: `video-editor` ตัวใหม่
6. Check (ตรวจ) the cut against [`design-principles/references/video.md`](../principles/design-principles/references/video.md), and that the Thai subtitles can be read in time at the real speed, that text does not fall outside the platform's safe zone, and that the exported file (if any) has the length and loudness that were measured · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only, does not edit files)

## Done when

The shot list and brief are complete for every shot, and the Thai subtitles pass the reading-speed check · with step 5 → the exported file passes `srt_check.py` and the loudness values hit the platform's target

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report. No medium is exempt.
