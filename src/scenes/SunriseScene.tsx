import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { Particles, Vignette } from "../components/Atmosphere";
import { TAMIL_FONT, SANS_FONT } from "../fonts";
import { progress } from "../utils";

const HORIZON = 640;

/** Temple-tower skyline of an ancient Tamil kingdom with its royal emblem flag. */
const Kingdom: React.FC<{ x: number; scale: number; emblem: "bow" | "tiger" | "fish"; color: string; t: number; seed: number }> = ({
  x,
  scale,
  emblem,
  color,
  t,
  seed,
}) => {
  const wave = Math.sin(t * 3 + seed) * 6;
  return (
    <g transform={`translate(${x} ${HORIZON}) scale(${scale})`} fill={color}>
      {/* city walls */}
      <rect x={-220} y={-60} width={440} height={60} />
      {new Array(11).fill(0).map((_, i) => (
        <rect key={i} x={-220 + i * 40} y={-74} width={22} height={16} />
      ))}
      {/* central gopuram */}
      {new Array(5).fill(0).map((_, i) => (
        <rect key={i} x={-70 + i * 10} y={-120 - i * 36} width={140 - i * 20} height={40} />
      ))}
      <path d="M-24 -300 Q0 -330 24 -300 Z" />
      <rect x={-3} y={-344} width={6} height={20} />
      {/* side shrines & palace */}
      <path d="M-180 -60 L-180 -130 L-150 -160 L-120 -130 L-120 -60 Z" />
      <path d="M120 -60 L120 -120 Q150 -150 180 -120 L180 -60 Z" />
      {/* flag pole + emblem flag */}
      <line x1={0} y1={-344} x2={0} y2={-420} stroke={color} strokeWidth={5} />
      <g transform="translate(0 -420)">
        <path d={`M0 0 Q40 ${wave} 90 ${wave * 0.5} L90 ${50 + wave * 0.5} Q40 ${50 + wave} 0 50 Z`} fill="#C3262E" />
        <g transform={`translate(45 ${25 + wave * 0.7})`} fill="none" stroke="#FFD166" strokeWidth={4} strokeLinecap="round">
          {emblem === "bow" && (
            <>
              <path d="M-14 -16 Q12 0 -14 16" />
              <line x1={-14} y1={-16} x2={-14} y2={16} strokeWidth={2} />
              <line x1={-20} y1={0} x2={16} y2={0} strokeWidth={2.5} />
            </>
          )}
          {emblem === "fish" && (
            <>
              <path d="M-18 0 Q-2 -14 14 0 Q-2 14 -18 0 Z" fill="#FFD166" />
              <path d="M14 0 L22 -8 L22 8 Z" fill="#FFD166" />
            </>
          )}
          {emblem === "tiger" && (
            <>
              <path d="M-18 6 Q-14 -10 4 -8 Q16 -8 18 2 Q10 10 -18 6 Z" fill="#FFD166" stroke="none" />
              <path d="M-8 -6 L-6 4 M0 -8 L2 4 M8 -6 L9 4" stroke="#C3262E" strokeWidth={2} />
              <path d="M-18 4 q -6 -12 2 -16" strokeWidth={2.5} />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

const DIRECTIONS = [
  { ta: "வடக்கு", en: "NORTH", angle: -90 },
  { ta: "கிழக்கு", en: "EAST", angle: 0 },
  { ta: "தெற்கு", en: "SOUTH", angle: 90 },
  { ta: "மேற்கு", en: "WEST", angle: 180 },
];

export const SunriseScene: React.FC<{ p: number; beat: number; localFrame: number }> = ({ p, beat, localFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const rise = progress(localFrame, 0, 75, Easing.out(Easing.cubic));
  const sunY = HORIZON + 120 - rise * 330;
  const raysOut = progress(localFrame, 10, 80, Easing.out(Easing.quad));
  const spin = t * 4;
  const cx = 960;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #12193B 0%, #3B2A5C ${20 - rise * 10}%, #C4553A ${48 - rise * 10}%, #FFB547 ${62 - rise * 4}%, #FFE2A0 ${HORIZON / 10.8}%, #2B1A10 ${HORIZON / 10.8 + 0.1}%, #1A0E06 100%)`,
      }}
    >
      <svg width={1920} height={1080}>
        <defs>
          <radialGradient id="sunCore">
            <stop offset="0" stopColor="#FFFDF0" />
            <stop offset="0.45" stopColor="#FFE08A" />
            <stop offset="1" stopColor="#FFB547" />
          </radialGradient>
          <radialGradient id="sunHalo">
            <stop offset="0" stopColor="#FFD166" stopOpacity={0.8} />
            <stop offset="1" stopColor="#FF9A3C" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity={0.85} />
            <stop offset="1" stopColor="#FFD166" stopOpacity={0} />
          </linearGradient>
          <clipPath id="sky">
            <rect x={0} y={0} width={1920} height={HORIZON} />
          </clipPath>
        </defs>

        <g clipPath="url(#sky)">
          {/* rotating soft rays */}
          <g transform={`translate(${cx} ${sunY}) rotate(${spin})`} opacity={0.35 * raysOut}>
            {new Array(24).fill(0).map((_, i) => (
              <path key={i} d="M0 0 L1400 -40 L1400 40 Z" fill="url(#beam)" transform={`rotate(${i * 15})`} opacity={i % 2 ? 0.5 : 1} />
            ))}
          </g>
          {/* four great compass beams spreading to every direction */}
          <g transform={`translate(${cx} ${sunY})`}>
            {DIRECTIONS.map((d, i) => (
              <path
                key={i}
                d={`M0 -18 L${1500 * raysOut} -90 L${1500 * raysOut} 90 L0 18 Z`}
                fill="url(#beam)"
                transform={`rotate(${d.angle})`}
                opacity={0.7 + beat * 0.3}
              />
            ))}
          </g>
          <circle cx={cx} cy={sunY} r={300 + beat * 40} fill="url(#sunHalo)" />
          <circle cx={cx} cy={sunY} r={110} fill="url(#sunCore)" />
        </g>

        {/* compass ring */}
        <g transform={`translate(${cx} ${sunY})`} opacity={raysOut}>
          <circle r={190} fill="none" stroke="#FFE7A8" strokeWidth={2} strokeDasharray="4 10" opacity={0.8} />
          <circle r={160} fill="none" stroke="#FFE7A8" strokeWidth={1} opacity={0.5} />
          {DIRECTIONS.map((d, i) => (
            <g key={i} transform={`rotate(${d.angle})`}>
              <path d="M150 0 L196 -12 L232 0 L196 12 Z" fill="#FFD166" />
            </g>
          ))}
        </g>

        {/* distant hills */}
        <path d={`M0 ${HORIZON} Q240 ${HORIZON - 120} 520 ${HORIZON - 40} T1000 ${HORIZON - 60} T1460 ${HORIZON - 90} T1920 ${HORIZON - 30} L1920 ${HORIZON} Z`} fill="#4A2A3A" opacity={0.7} />

        {/* the three crowned kingdoms on the horizon */}
        <Kingdom x={300} scale={0.9} emblem="bow" color="#2A1420" t={t} seed={1} />
        <Kingdom x={1620} scale={0.9} emblem="fish" color="#2A1420" t={t} seed={2} />
        <Kingdom x={960} scale={0.55} emblem="tiger" color="#3A1E26" t={t} seed={3} />

        {/* paddy fields / ground with sun reflection */}
        <rect x={0} y={HORIZON} width={1920} height={1080 - HORIZON} fill="#24130A" />
        {new Array(8).fill(0).map((_, i) => (
          <path key={i} d={`M0 ${HORIZON + 20 + i * i * 7} L1920 ${HORIZON + 20 + i * i * 7}`} stroke="#FFD166" strokeOpacity={0.12 * rise} strokeWidth={2} />
        ))}
        <path d={`M${cx - 60} ${HORIZON} L${cx + 60} ${HORIZON} L${cx + 300} 1080 L${cx - 300} 1080 Z`} fill="#FFD166" opacity={0.12 * rise + beat * 0.05} />
      </svg>

      {/* direction labels */}
      {DIRECTIONS.map((d, i) => {
        const pos: Record<number, [number, number]> = {
          [-90]: [cx, sunY - 290],
          0: [cx + 450, sunY - 30],
          90: [cx, HORIZON + 70], // south: on the fields, just above the lyric card
          180: [cx - 450, sunY - 30],
        };
        const [lx, ly] = pos[d.angle];
        const appear = progress(localFrame, 30 + i * 8, 55 + i * 8);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: lx - 140,
              top: Math.max(30, ly - 40),
              width: 280,
              textAlign: "center",
              opacity: appear,
              transform: `scale(${0.8 + 0.2 * appear})`,
            }}
          >
            <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 40, color: "#FFE7A8", textShadow: "0 0 18px rgba(255,180,60,0.8)" }}>
              {d.ta}
            </div>
            <div style={{ fontFamily: SANS_FONT, fontWeight: 700, fontSize: 16, letterSpacing: 6, color: "#FFD166", opacity: 0.85 }}>{d.en}</div>
          </div>
        );
      })}

      <Particles count={60} color="#FFE29A" seed={13} speed={0.5} maxSize={3} pulse={beat} />
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};
