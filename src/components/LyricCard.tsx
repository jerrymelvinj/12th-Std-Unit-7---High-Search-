import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TAMIL_FONT, SANS_FONT } from "../fonts";
import { getActiveCue, getHeldCue, getNextCue, lineOf, LINES, INTRO_END, RECAP_START, TITLE } from "../lyrics";
import { progress } from "../utils";

const GOLD = "#FFD166";

const SECTION_TA: Record<string, string> = {
  Verse: "சரணம்",
  Chorus: "பல்லவி",
  Hook: "நினைவு மீட்டல்",
  Outro: "நிறைவு",
};

/**
 * Lower-centre karaoke card: active line in gold, next line dim below,
 * concise English meaning underneath, plus line counter & progress bar.
 */
export const LyricCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = getActiveCue(t);
  const held = active ?? getHeldCue(t);
  const next = getNextCue(t);

  // Card visibility: fades in shortly before the first line, out when recap appears.
  const cardIn = progress(t, INTRO_END - 6.5, INTRO_END - 5.5);
  const cardOut = 1 - progress(t, RECAP_START - 0.3, RECAP_START + 0.4);
  const cardOpacity = cardIn * cardOut;
  if (cardOpacity <= 0.001) return null;

  // Before the first line, show context + "coming up" preview.
  const preRoll = !held;

  const cue = held;
  const line = cue ? lineOf(cue) : null;
  const lineT = cue ? (t - cue.start) / Math.max(0.1, cue.end - cue.start) : 0;
  const enter = cue ? progress(t, cue.start, cue.start + 0.35, Easing.out(Easing.cubic)) : 0;
  const isSinging = !!active;

  // Shine sweep across the gold line
  const sweep = interpolate(lineT, [0, 1], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const nextLine = next ? lineOf(next) : null;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46, opacity: cardOpacity }}>
      <div
        style={{
          width: 1500,
          padding: "26px 56px 26px",
          borderRadius: 34,
          background: "linear-gradient(180deg, rgba(14,8,4,0.62) 0%, rgba(10,5,2,0.78) 100%)",
          border: "1.5px solid rgba(255,209,102,0.35)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,236,190,0.18)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          transform: `translateY(${(1 - cardIn) * 40}px)`,
        }}
      >
        {/* header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div style={{ fontFamily: SANS_FONT, fontWeight: 700, fontSize: 18, letterSpacing: 5, color: "rgba(255,209,102,0.85)" }}>
            {preRoll ? "PURANANOORU · AVVAIYAR" : `${cue!.section.toUpperCase()} · `}
            {!preRoll && (
              <span style={{ fontFamily: TAMIL_FONT, letterSpacing: 0, fontSize: 20, fontWeight: 700 }}>{SECTION_TA[cue!.section]}</span>
            )}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {LINES.map((l) => (
              <div
                key={l.id}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SANS_FONT,
                  fontWeight: 800,
                  fontSize: 16,
                  color: cue && cue.line === l.id ? "#1A0D04" : "rgba(255,236,190,0.6)",
                  background: cue && cue.line === l.id ? GOLD : "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,209,102,0.35)",
                  transform: cue && cue.line === l.id ? `scale(${1 + 0.12 * enter})` : undefined,
                }}
              >
                {l.id}
              </div>
            ))}
          </div>
        </div>

        {preRoll ? (
          <>
            <div style={{ fontFamily: SANS_FONT, fontWeight: 500, fontSize: 30, color: "rgba(255,244,220,0.92)", lineHeight: 1.45, marginTop: 6 }}>
              {TITLE.context}
            </div>
            {nextLine && (
              <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 40, color: "rgba(255,236,200,0.45)", marginTop: 14 }}>
                {nextLine.tamil}
              </div>
            )}
          </>
        ) : (
          <>
            {/* ACTIVE LINE */}
            <div
              style={{
                position: "relative",
                fontFamily: TAMIL_FONT,
                fontWeight: 800,
                fontSize: 54,
                lineHeight: 1.5,
                color: isSinging ? GOLD : "rgba(255,209,102,0.75)",
                textShadow: `0 0 ${18 + 18 * enter}px rgba(255,190,70,${isSinging ? 0.55 : 0.25}), 0 3px 0 rgba(80,40,0,0.6)`,
                opacity: enter,
                transform: `translateY(${(1 - enter) * 22}px) scale(${0.96 + 0.04 * enter})`,
                whiteSpace: "nowrap",
                backgroundImage: isSinging
                  ? `linear-gradient(100deg, ${GOLD} ${sweep - 12}%, #FFF6D6 ${sweep}%, ${GOLD} ${sweep + 12}%)`
                  : undefined,
                WebkitBackgroundClip: isSinging ? "text" : undefined,
                backgroundClip: isSinging ? "text" : undefined,
                WebkitTextFillColor: isSinging ? "transparent" : undefined,
              }}
            >
              {line!.tamil}
            </div>

            {/* NEXT LINE (dim) */}
            <div
              style={{
                fontFamily: TAMIL_FONT,
                fontWeight: 600,
                fontSize: 36,
                lineHeight: 1.5,
                color: "rgba(255,240,210,0.38)",
                marginTop: 2,
                minHeight: 54,
                whiteSpace: "nowrap",
              }}
            >
              {nextLine && next!.start - t < 8 ? nextLine.tamil : " "}
            </div>

            {/* ENGLISH MEANING */}
            <div
              style={{
                fontFamily: SANS_FONT,
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: 27,
                color: "rgba(255,248,235,0.9)",
                marginTop: 10,
                paddingTop: 12,
                borderTop: "1px solid rgba(255,209,102,0.22)",
                opacity: progress(t, cue!.start + 0.1, cue!.start + 0.6),
              }}
            >
              {line!.english}
            </div>
          </>
        )}

        {/* progress bar for the current line */}
        <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: "100%", background: "rgba(255,255,255,0.06)" }}>
          <div
            style={{
              height: "100%",
              width: `${isSinging ? Math.min(100, lineT * 100) : 0}%`,
              background: `linear-gradient(90deg, rgba(255,209,102,0.2), ${GOLD})`,
              boxShadow: `0 0 12px ${GOLD}`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
