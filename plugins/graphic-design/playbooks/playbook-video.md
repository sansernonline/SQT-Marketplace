# playbook · video — short video and motion work

Use when: Reels · TikTok · Shorts · video ads · animated text · animated logos · editing and adding subtitles from existing footage
Main principles: superuser `design-gate/parts/design-method/guide.md` · the medium's principle file in [`design-principles`](../principles/design-principles/SKILL.md)
Main skills: `video-script` · `video-editing` · `brand-kit` · `video-editing` part `narration-th`

## ขั้นตอน (Steps) (copy into the todo exactly)

1. Write the 7-field `เนื้อหา:` brief per `design-method` steps 1–4 (reuse `โปรเจกต์` from `DESIGN.md`); its `ความหมาย` is the main message, then write a 3-second hook for it · ใคร: `social-creator` ตัวใหม่ (hook text and script) · the motion shot list and the shot-by-shot brief belong to `art-director`
2. Make a sheet per character (`video-script` `references/characters.md`), then a shot list per `video-script`: picture · on-screen text · voice-over · SFX and music cues · timing · screens look like real use · ใคร: `art-director` ตัวใหม่
3. Set the motion rhythm per `video-editing`: define timing in milliseconds · choose the easing curve (the pattern of speeding up and slowing down) · keep on-screen text up long enough to read · ใคร: `art-director` ตัวใหม่
4. Write the shot-by-shot brief for the video tool or for shooting on a phone · ใคร: `art-director` ตัวใหม่
5. Once footage or audio exists: cut with J-cuts/L-cuts for natural pacing, generate Thai narration from the script if no voice recording exists (`video-editing` part `narration-th`), mix and duck background music under speech with `video-editing/scripts/audio_mix_duck.py` (`highpass=f=80` + `sidechaincompress` + two-pass linear `loudnorm` to the verified ITU-R BS.1770 / EBU R128 platform target in `video-editing/references/studio-video-audio-craft.md`; pre-mix audio before rendering in Remotion), burn or export verified Thai `.srt` subtitles, and export the final video · a job that delivers only a brief skips this step · ใคร: `video-editor` ตัวใหม่
6. Check (ตรวจ) the cut against [`design-principles/references/video.md`](../principles/design-principles/references/video.md), [`design-principles/references/audio.md`](../principles/design-principles/references/audio.md), and `design-gate/no-ai-look`: confirm Thai subtitles pass `srt_check.py` and stay inside platform safe zones, voice is clearly audible over ducked music, and measured integrated loudness (LUFS) and true peak (≤ −1 dBTP) hit the platform target · ใคร: `design-critic` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์ — read-only, does not edit files)

## Done when

The shot list and brief are complete for every shot, and the Thai subtitles pass the reading-speed check · with step 5 → the exported file passes `srt_check.py` and the loudness values hit the platform's target

Every visual piece also passes superuser `design-gate/no-ai-look`: the eye gate by a fresh `design-critic` and a `no-ai-look:` line in the report. No medium is exempt.
