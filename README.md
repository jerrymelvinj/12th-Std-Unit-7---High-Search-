# புறநானூறு (அறிவும் புகழும் உடையோர்) — ஔவையார்

**12th Std Tamil (Samacheer Kalvi) · Unit 7 memory poem: an animated lyric video built with Remotion.**

1920×1080 · 30 fps · 69.98 s · synced to `public/12th Std (Unit 7 - High Search).mp3`

## Quick start

```bash
npm install
npm run dev      # Remotion Studio – scrub, preview, tweak timings live
npm run build    # renders out/purananooru-avvaiyar-1080p.mp4
```

## Adjusting the karaoke sync

All timing is in **`src/lyrics.ts`**:

- `LINES` holds the 6 poem lines, each with its English meaning and the scene it triggers.
- `CUES` lists every sung occurrence (Verse → Chorus → Hook → Outro) as `start`/`end` **seconds**.
- `RECAP_START` sets when the 6-line revision card appears.

Edit a number, save, and the Studio hot-reloads. The scene changes follow the cues automatically.

## Storyboard

| Time | Scene | Lines |
|---|---|---|
| 0 – 15.8 s | **Intro**: palm-leaf manuscript (ஓலைச்சுவடி), twin Kuthuvilakku lamps, Yazh pouch, title card + poem context | — |
| Verse / Hook | **Palace gate at dusk**: Avvaiyar ties her instruments into a cloth bundle (கலப்பை), slings it on her shoulder and stands tall | 1–3 |
| Chorus / Hook | **Sunlit forest**: carpenter's apprentices (தச்சன் சிறாஅர்) stride in with axes (மழு) | 4–5 |
| Chorus / Hook / Outro | **Golden sunrise**: rays to all four directions over the Chera (bow), Chola (tiger) and Pandya (fish) kingdoms | 6 |
| 64.3 s → end | **Revision recap card**: all 6 lines + meanings, active line highlighted | 1–6 |

Lamp glows, sun halo, axe glints and embers pulse with the song's bass and drums (`src/useBeat.ts`).

## Project layout

```
src/
  lyrics.ts             ← all lines + timestamps (edit me)
  LyricVideo.tsx        scene timeline built from the cues, cross-fades, audio
  fonts.ts              Noto Serif Tamil + Plus Jakarta Sans (Google Fonts, self-hosted)
  useBeat.ts            audio-reactive pulse
  components/           LyricCard (karaoke glass card), RecapCard, Avvaiyar, Kuthuvilakku, Atmosphere
  scenes/               IntroScene, PalaceGateScene, ForestScene, SunriseScene
public/
  12th Std (Unit 7 - High Search).mp3
  fonts/                woff2 files from fonts.gstatic.com (SIL Open Font License)
```

The fonts are bundled in `public/fonts`, so rendering needs no network access.
