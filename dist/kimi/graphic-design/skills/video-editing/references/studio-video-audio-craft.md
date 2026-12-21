# Studio video pacing & audio mastering · video-editing

Open when producing narration, voice-plus-music mixes, or motion videos so the output sounds broadcast-clean and looks studio-edited instead of stiff AI defaults.

## 1 · Verified platform loudness targets (ITU-R BS.1770 / EBU R128 · checked 2026-12-21)

| Destination | Integrated target | True peak ceiling | Behaviour | Official reference |
|---|---:|---:|---|---|
| YouTube | -14 LUFS | -1.0 dBTP | Turns loud audio down only; never boosts quiet audio | YouTube Help / ITU-R BS.1770 |
| Spotify | -14 LUFS | -1.0 dBTP (-2.0 dBTP for dense masters) | Downward & bounded upward normalization | Spotify for Artists (`artists.spotify.com`) |
| Apple Podcasts | -16 LKFS (stereo) / -19 LKFS (mono) | -1.0 dBTP (±1 LUFS) | Mandates ITU-R BS.1770 loudness measurement | Apple Podcasts for Creators (`podcasters.apple.com`) |
| EBU R128 Broadcast | -23 LUFS | -1.0 dBTP | Strict EU broadcast loudness | EBU R128 (`tech.ebu.ch`) |

## 2 · Broadcast-clean voice + music audio chain (FFmpeg official filters)
Never ship raw TTS or unmixed audio straight into a video. Process in this order (automated by `scripts/audio_mix_duck.py`):
1. **Voice cleanup:** remove low-end rumble (`highpass=f=80`) and tame harsh peaks gently (`acompressor=threshold=-20dB:ratio=3:attack=10:release=120`) before mixing.
2. **Automatic sidechain ducking (`sidechaincompress`):** lower background music automatically whenever speech is present so speech stays ≥ 18–20 dB above the bed (aligns with W3C WCAG 2.2 SC 1.4.7 `https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio`, checked 2026-12-21):
   ```bash
   ffmpeg -i music.mp3 -i voice_clean.wav \
     -filter_complex "[1:a]asplit=2[sc][vox];[0:a]volume=-16dB[bed];[bed][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=500[duck];[duck][vox]amix=inputs=2:normalize=0[a]" \
     -map "[a]" -c:a pcm_s16le -ar 48000 mix_raw.wav
   ```
3. **Two-pass linear loudness normalization (`loudnorm`):** run Pass 1 (`print_format=json`) to measure `input_i`, `input_tp`, `input_lra`, `input_thresh`, `target_offset`, then pass all 5 into Pass 2 with `linear=true` (`https://ffmpeg.org/ffmpeg-filters.html#loudnorm`, checked 2026-12-21). Never rely on single-pass `loudnorm`, which pumps background music dynamically.
4. **TTS naturalness check:** insert short natural pauses (`300–500 ms` between ideas, `150–250 ms` after clauses) and add foreign brand/tech terms to `words.tsv` (`parts/narration-th/guide.md`) so Thai voice cadence never sounds rushed or monotone.

## 3 · Studio video pacing & programmatic motion
- **J-cuts & L-cuts:** let narration or room tone lead the visual cut by `0.3–0.6 s` (J-cut) or trail `0.3–0.6 s` after a scene change (L-cut) so cuts feel fluid rather than abrupt slideshow jumps.
- **Avoid raw `ffmpeg drawtext` for designed motion:** render motion typography, UI demos, and animated charts via **Remotion** (`https://www.remotion.dev/docs/`, checked 2026-12-21) or `scripts/html_to_video.py` (`window.seek(t)` with Material 3 / cubic-bezier easing, never linear).
  - **Remotion audio note (checked 2026-12-21):** Remotion renders `<Audio>` tracks independently without a global sidechain bus; pre-mix and duck voice + music with `scripts/audio_mix_duck.py` first, then pass the single mastered audio track into Remotion (offset `<Audio>` vs `<Sequence>` frames for J/L-cuts).
- **Short-form pacing (Reels/TikTok/Shorts):** deliver a clear visual hook in the first 2 seconds and introduce a purposeful visual change (zoom, callout, B-roll, or kinetic highlight) every 3–5 seconds; inspect the storyboard contact sheet (`--storyboard`) as stills before final MP4 render.
