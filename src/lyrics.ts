/**
 * ────────────────────────────────────────────────────────────────────────────
 *  புறநானூறு 206 — ஔவையார்  ·  12th Std Tamil Memory Poem (Unit 7)
 *  ALL LYRIC TIMING LIVES IN THIS FILE.
 *
 *  How to adjust sync:
 *   1. `npm run dev` → open the Studio, scrub the timeline while listening.
 *   2. Edit the `start` / `end` seconds in CUES below and save – the Studio
 *      hot-reloads instantly. (Seconds, not frames. 1 frame = 1/30 s.)
 *
 *  Timings were measured from the audio (speech recognition + 4-second bar
 *  grid of the song: ~60 BPM war-drum pulse).
 * ────────────────────────────────────────────────────────────────────────────
 */

export const AUDIO_FILE = "12th Std (Unit 7 - High Search).mp3";
export const FPS = 30;
/** Total song length in seconds (69.98 s). */
export const DURATION_SECONDS = 69.98;

export type SceneKey = "craft" | "forest" | "sunrise";

export interface LyricLine {
  id: number;
  tamil: string;
  english: string;
  /** Which illustrated scene plays while this line is sung. */
  scene: SceneKey;
}

/** The six lines of the poem – exact text as prescribed. */
export const LINES: LyricLine[] = [
  {
    id: 1,
    tamil: "அறிவும் புகழும் உடையோர் மாய்ந்தென,",
    english: "Even though patrons renowned for wisdom and fame have passed away,",
    scene: "craft",
  },
  {
    id: 2,
    tamil: "வறுந்தலை உலகமும் அன்றே அதனால்",
    english: "this world has not become empty or barren; therefore,",
    scene: "craft",
  },
  {
    id: 3,
    tamil: "காவினெம் கலனே சுருக்கினெம் கலப்பை",
    english: "we have packed up our musical instruments and slung our bag over our shoulder;",
    scene: "craft",
  },
  {
    id: 4,
    tamil: "மரங்கொல் தச்சன் கைவல் சிறாஅர்",
    english: "just like the skilled young apprentices of a wood-carving carpenter",
    scene: "forest",
  },
  {
    id: 5,
    tamil: "மழுவுடைக் காட்டகத்து அற்றே",
    english: "who enter a dense forest with sharp axes in hand,",
    scene: "forest",
  },
  {
    id: 6,
    tamil: "எத்திசைச் செலினும், அத்திசைச் சோறே.",
    english: "whichever direction we travel, sustenance and honor await us there!",
    scene: "sunrise",
  },
];

export type Section = "Verse" | "Chorus" | "Hook" | "Outro";

export interface Cue {
  /** 1-based line number from LINES. */
  line: number;
  /** seconds */
  start: number;
  /** seconds */
  end: number;
  section: Section;
}

/**
 * Every sung occurrence of a line, in song order.
 * (The song repeats lines in the chorus, hook and outro.)
 */
export const CUES: Cue[] = [
  // [Verse 1]
  { line: 1, start: 15.8, end: 20.0, section: "Verse" },
  { line: 2, start: 20.1, end: 24.0, section: "Verse" },
  { line: 3, start: 24.1, end: 28.3, section: "Verse" },
  // [Chorus]
  { line: 4, start: 28.4, end: 32.2, section: "Chorus" },
  { line: 5, start: 32.3, end: 36.3, section: "Chorus" },
  { line: 6, start: 36.4, end: 40.4, section: "Chorus" },
  { line: 6, start: 40.5, end: 43.9, section: "Chorus" },
  // [Hook – double-time recall]
  { line: 1, start: 44.0, end: 48.4, section: "Hook" },
  { line: 2, start: 48.5, end: 52.5, section: "Hook" },
  { line: 4, start: 52.6, end: 56.2, section: "Hook" },
  { line: 5, start: 56.3, end: 60.3, section: "Hook" },
  { line: 6, start: 60.4, end: 64.4, section: "Hook" },
  // [Outro]
  { line: 6, start: 64.5, end: 68.8, section: "Outro" },
];

/** Intro title card runs from 0 until the first sung line. */
export const INTRO_END = CUES[0].start;

/** The revision recap card (all 6 lines) fades in at this time and stays to the end. */
export const RECAP_START = 64.3;

export const TITLE = {
  tamil: "புறநானூறு",
  subtitle: "அறிவும் புகழும் உடையோர்",
  poet: "ஔவையார்",
  meta: "12th Std Tamil · Memory Poem",
  context:
    "Avvaiyar's reply to King Athiyaman's gatekeeper: true talent never begs — it is welcomed everywhere.",
};

// ─── helpers (no need to edit below) ────────────────────────────────────────

export const toFrame = (seconds: number) => Math.round(seconds * FPS);

/** Active cue at time t (seconds), or null when nobody is singing. */
export const getActiveCue = (t: number): Cue | null =>
  CUES.find((c) => t >= c.start && t < c.end) ?? null;

/** The cue that is coming next after time t. */
export const getNextCue = (t: number): Cue | null => CUES.find((c) => c.start > t) ?? null;

/** Most recent cue that has started (stays "held" through short gaps). */
export const getHeldCue = (t: number): Cue | null => {
  let held: Cue | null = null;
  for (const c of CUES) if (c.start <= t) held = c;
  return held;
};

export const lineOf = (cue: Cue) => LINES[cue.line - 1];
