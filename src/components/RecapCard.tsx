import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TAMIL_FONT, SANS_FONT } from "../fonts";
import { getActiveCue, LINES, RECAP_START, TITLE } from "../lyrics";
import { progress } from "../utils";
import { KolamCorner } from "./Atmosphere";

const GOLD = "#FFD166";

/** Final revision card: all six lines with meanings – perfect for memorising. */
export const RecapCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const appear = progress(t, RECAP_START, RECAP_START + 0.8, Easing.out(Easing.cubic));
  if (appear <= 0) return null;
  const active = getActiveCue(t);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: appear }}>
      <AbsoluteFill style={{ background: "rgba(8,4,2,0.5)", backdropFilter: "blur(6px)" }} />
      <div
        style={{
          position: "relative",
          width: 1740,
          padding: "36px 60px 34px",
          borderRadius: 36,
          background: "linear-gradient(180deg, rgba(20,11,5,0.82), rgba(12,6,2,0.9))",
          border: "1.5px solid rgba(255,209,102,0.45)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,236,190,0.2)",
          transform: `translateY(${(1 - appear) * 40}px) scale(${0.97 + 0.03 * appear})`,
        }}
      >
        <div style={{ position: "absolute", left: 14, top: 14 }}><KolamCorner size={90} opacity={0.7} /></div>
        <div style={{ position: "absolute", right: 14, top: 14 }}><KolamCorner size={90} rotate={90} opacity={0.7} /></div>
        <div style={{ position: "absolute", right: 14, bottom: 14 }}><KolamCorner size={90} rotate={180} opacity={0.7} /></div>
        <div style={{ position: "absolute", left: 14, bottom: 14 }}><KolamCorner size={90} rotate={270} opacity={0.7} /></div>

        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ fontFamily: SANS_FONT, fontWeight: 800, fontSize: 20, letterSpacing: 8, color: GOLD }}>REVISION RECAP ·{" "}
            <span style={{ fontFamily: TAMIL_FONT, letterSpacing: 0, fontSize: 22 }}>மனப்பாடப் பகுதி</span>
          </div>
          <div style={{ fontFamily: TAMIL_FONT, fontWeight: 800, fontSize: 46, color: "#FFF1D0", marginTop: 6 }}>
            {TITLE.tamil} — {TITLE.poet}
          </div>
        </div>

        {LINES.map((l, i) => {
          const rowIn = progress(t, RECAP_START + 0.25 + i * 0.18, RECAP_START + 0.75 + i * 0.18);
          const on = active?.line === l.id;
          return (
            <div
              key={l.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "8px 18px",
                borderRadius: 16,
                background: on ? "rgba(255,209,102,0.12)" : "transparent",
                opacity: rowIn,
                transform: `translateX(${(1 - rowIn) * -30}px)`,
              }}
            >
              <div
                style={{
                  flex: "0 0 44px",
                  height: 44,
                  borderRadius: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SANS_FONT,
                  fontWeight: 800,
                  fontSize: 20,
                  color: on ? "#1A0D04" : GOLD,
                  background: on ? GOLD : "transparent",
                  border: `1.5px solid ${GOLD}`,
                }}
              >
                {l.id}
              </div>
              <div style={{ flex: "0 0 800px", fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 32, lineHeight: 1.5, color: on ? GOLD : "#FFF1D0", textShadow: on ? "0 0 18px rgba(255,190,70,0.55)" : undefined, whiteSpace: "nowrap" }}>
                {l.tamil}
              </div>
              <div style={{ flex: 1, fontFamily: SANS_FONT, fontWeight: 500, fontSize: 20, lineHeight: 1.35, color: "rgba(255,244,225,0.78)", fontStyle: "italic" }}>
                {l.english}
              </div>
            </div>
          );
        })}

        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            fontFamily: SANS_FONT,
            fontWeight: 600,
            fontSize: 22,
            letterSpacing: 1,
            color: "rgba(255,209,102,0.9)",
            opacity: progress(t, RECAP_START + 1.6, RECAP_START + 2.2),
          }}
        >
          Skill is wealth — a true artist is honoured in every direction. · 12th Std Tamil · Unit 7
        </div>
      </div>
    </AbsoluteFill>
  );
};
