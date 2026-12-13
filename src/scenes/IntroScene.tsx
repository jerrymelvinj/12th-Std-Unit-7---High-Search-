import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { Kuthuvilakku } from "../components/Kuthuvilakku";
import { Particles, Vignette, KolamCorner } from "../components/Atmosphere";
import { TAMIL_FONT, SANS_FONT } from "../fonts";
import { progress } from "../utils";
import { TITLE } from "../lyrics";

/** Yazh (ancient Tamil harp/lute) peeking out of an embroidered cloth pouch. */
const YazhPouch: React.FC<{ x: number; y: number; scale?: number; t: number }> = ({ x, y, scale = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${-8 + Math.sin(t * 0.8) * 1.2})`}>
    <defs>
      <linearGradient id="yz-wood" x1="0" x2="1">
        <stop offset="0" stopColor="#4A2410" />
        <stop offset="0.5" stopColor="#9A5528" />
        <stop offset="1" stopColor="#3C1C0B" />
      </linearGradient>
      <linearGradient id="yz-cloth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#A3172B" />
        <stop offset="1" stopColor="#5B0A18" />
      </linearGradient>
    </defs>
    {/* curved neck with makara (mythical) scroll head */}
    <path d="M-10 -40 C-30 -180 40 -260 10 -330 C-6 -366 30 -392 56 -372 C76 -356 60 -330 40 -336"
      fill="none" stroke="url(#yz-wood)" strokeWidth={22} strokeLinecap="round" />
    <circle cx={44} cy={-352} r={6} fill="#F4C76A" />
    {/* strings */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <line key={i} x1={-30 + i * 9} y1={-20} x2={-6 + i * 5} y2={-250 + i * 22} stroke="#F7E2B0" strokeWidth={1.4} opacity={0.75} />
    ))}
    {/* pouch body */}
    <path d="M-120 -30 Q-140 120 -80 190 Q0 230 80 190 Q140 120 110 -30 Q0 -60 -120 -30 Z" fill="url(#yz-cloth)" />
    <path d="M-118 -24 Q0 -54 112 -24" stroke="#F4C76A" strokeWidth={8} fill="none" />
    {/* gold zari border & motifs */}
    <path d="M-104 160 Q0 200 96 160" stroke="#F4C76A" strokeWidth={5} fill="none" strokeDasharray="2 10" strokeLinecap="round" />
    {[-60, 0, 60].map((mx, i) => (
      <g key={i} transform={`translate(${mx} ${70 + (i === 1 ? 16 : 0)})`}>
        <path d="M0 -22 Q14 0 0 22 Q-14 0 0 -22 Z" fill="none" stroke="#F4C76A" strokeWidth={3} />
        <circle r={4} fill="#F4C76A" />
      </g>
    ))}
    {/* drawstring and tassel */}
    <path d="M100 -24 Q150 10 140 70" stroke="#F4C76A" strokeWidth={4} fill="none" />
    <path d="M132 70 L148 70 L156 112 L124 112 Z" fill="#E2A33B" />
  </g>
);

/** Stack of palm-leaf manuscript (olai chuvadi) bound between wooden covers, with incised text. */
const PalmLeaf: React.FC<{ unroll: number; t: number }> = ({ unroll, t }) => {
  const w = 1180 * unroll;
  return (
    <g transform={`translate(960 470)`}>
      <defs>
        <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9CC8E" />
          <stop offset="0.5" stopColor="#D8B472" />
          <stop offset="1" stopColor="#B58E4E" />
        </linearGradient>
        <linearGradient id="cover" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B3418" />
          <stop offset="1" stopColor="#331407" />
        </linearGradient>
        <filter id="leafShadow" x="-20%" y="-50%" width="140%" height="200%">
          <feDropShadow dx="0" dy="24" stdDeviation="22" floodColor="#000" floodOpacity="0.6" />
        </filter>
      </defs>
      {/* back leaves */}
      {[3, 2, 1].map((k) => (
        <rect key={k} x={-w / 2 + k * 6} y={-150 + k * 14} width={w} height={300} rx={150} fill="url(#leaf)" opacity={0.55} filter="url(#leafShadow)" />
      ))}
      {/* bottom wooden cover */}
      <rect x={-w / 2 - 20} y={150} width={w + 40} height={36} rx={18} fill="url(#cover)" />
      {/* main leaf */}
      <rect x={-w / 2} y={-170} width={w} height={320} rx={160} fill="url(#leaf)" filter="url(#leafShadow)" />
      {/* leaf veins */}
      {new Array(9).fill(0).map((_, i) => (
        <line key={i} x1={-w / 2 + 80} x2={w / 2 - 80} y1={-130 + i * 32} y2={-130 + i * 32} stroke="#9C7438" strokeWidth={1} opacity={0.25} />
      ))}
      {/* string holes and cord */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <circle cx={s * (w / 2 - 56)} cy={-10} r={12} fill="#5A3A14" />
          <path d={`M${s * (w / 2 - 56)} -10 q ${s * 40} ${70 + Math.sin(t * 1.4 + s) * 8} ${s * 30} 230`} stroke="#B5251E" strokeWidth={6} fill="none" opacity={unroll} />
        </g>
      ))}
    </g>
  );
};

export const IntroScene: React.FC<{ beat: number; duration: number }> = ({ beat, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const unroll = progress(frame, 8, 50, Easing.out(Easing.cubic));
  const lampsLit = progress(frame, 0, 30);
  const titleIn = progress(frame, 40, 75, Easing.out(Easing.back(1.4)));
  const subIn = progress(frame, 62, 95);
  const metaIn = progress(frame, 85, 120);
  const pouchIn = progress(frame, 20, 60, Easing.out(Easing.cubic));
  const exit = progress(frame, duration - 20, duration);
  const push = 1 + t * 0.012;

  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3A1A0C 0%, #1A0904 55%, #080302 100%)" }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg width={1920} height={1080}>
          {/* temple wall texture: carved pilasters */}
          {[160, 1760].map((px, i) => (
            <g key={i} opacity={0.35}>
              <rect x={px - 50} y={0} width={100} height={1080} fill="#2B1208" />
              {new Array(10).fill(0).map((_, k) => (
                <rect key={k} x={px - 44} y={40 + k * 110} width={88} height={10} fill="#4A2412" />
              ))}
            </g>
          ))}
          {/* floor */}
          <rect x={0} y={880} width={1920} height={200} fill="#140703" />
          <ellipse cx={960} cy={890} rx={980} ry={40} fill="#2C1307" opacity={0.8} />

          <Kuthuvilakku x={300} y={930} scale={1.05} seed={1} glow={beat} lit={lampsLit} />
          <Kuthuvilakku x={1620} y={930} scale={1.05} seed={2} glow={beat} lit={lampsLit} />


          <g opacity={progress(frame, 0, 20)}>
            <PalmLeaf unroll={0.05 + 0.95 * unroll} t={t} />
          </g>
          <g opacity={pouchIn} transform={`translate(0 ${(1 - pouchIn) * 60})`}>
            <YazhPouch x={1470} y={700} scale={0.46} t={t} />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Title text incised on the leaf */}
      <AbsoluteFill style={{ alignItems: "center", top: 330, opacity: 1 - exit }}>
        <div
          style={{
            fontFamily: TAMIL_FONT,
            fontWeight: 900,
            fontSize: 112,
            color: "#4A1E06",
            letterSpacing: 2,
            opacity: titleIn,
            transform: `scale(${0.85 + 0.15 * titleIn})`,
            textShadow: "0 2px 0 rgba(255,236,190,0.6), 0 -1px 0 rgba(60,20,0,0.5)",
            lineHeight: 1.25,
          }}
        >
          {TITLE.tamil}
        </div>
        <div
          style={{
            fontFamily: TAMIL_FONT,
            fontWeight: 700,
            fontSize: 40,
            color: "#5C2A0C",
            marginTop: 6,
            opacity: subIn,
            transform: `translateY(${(1 - subIn) * 16}px)`,
          }}
        >
          ({TITLE.subtitle}) — {TITLE.poet}
        </div>
        <div
          style={{
            fontFamily: SANS_FONT,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#6E3A14",
            marginTop: 14,
            opacity: metaIn,
          }}
        >
          {TITLE.meta}
        </div>
      </AbsoluteFill>

      {/* bottom tag */}
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70, opacity: metaIn * (1 - exit) }}>
        <div style={{ fontFamily: SANS_FONT, fontSize: 24, letterSpacing: 4, color: "#F4C76A", fontWeight: 600 }}>
          SANGAM LITERATURE · PURANANOORU · SONG 206
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ padding: 36, opacity: 0.8 }}>
        <div style={{ position: "absolute", left: 36, top: 36 }}><KolamCorner /></div>
        <div style={{ position: "absolute", right: 36, top: 36 }}><KolamCorner rotate={90} /></div>
        <div style={{ position: "absolute", right: 36, bottom: 36 }}><KolamCorner rotate={180} /></div>
        <div style={{ position: "absolute", left: 36, bottom: 36 }}><KolamCorner rotate={270} /></div>
      </AbsoluteFill>

      <Particles count={70} color="#FFC25A" seed={3} pulse={beat} />
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};
