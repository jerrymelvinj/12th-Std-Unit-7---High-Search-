import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Avvaiyar } from "../components/Avvaiyar";
import { Particles, Vignette } from "../components/Atmosphere";
import { Kuthuvilakku } from "../components/Kuthuvilakku";

/** Dravidian gopuram-style palace gateway with closed carved doors. */
const Gopuram: React.FC<{ x: number; y: number; glow: number }> = ({ x, y, glow }) => {
  const tiers = 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id="stone" x1="0" x2="1">
          <stop offset="0" stopColor="#7A4A33" />
          <stop offset="0.45" stopColor="#C98A5A" />
          <stop offset="1" stopColor="#6A3A26" />
        </linearGradient>
        <linearGradient id="door" x1="0" x2="1">
          <stop offset="0" stopColor="#3E1A0A" />
          <stop offset="0.5" stopColor="#6B3214" />
          <stop offset="1" stopColor="#3A1708" />
        </linearGradient>
      </defs>
      {/* base block */}
      <rect x={-260} y={-380} width={520} height={380} fill="url(#stone)" />
      {[-330, -260, -190, -120].map((yy, i) => (
        <rect key={i} x={-260} y={yy} width={520} height={6} fill="#5A2E1C" opacity={0.5} />
      ))}
      {/* doorway */}
      <path d="M-110 0 L-110 -250 Q0 -330 110 -250 L110 0 Z" fill="#1E0B04" />
      <path d="M-100 0 L-100 -244 Q-50 -286 -2 -296 L-2 0 Z" fill="url(#door)" />
      <path d="M2 0 L2 -296 Q50 -286 100 -244 L100 0 Z" fill="url(#door)" />
      {/* brass studs */}
      {new Array(5).fill(0).map((_, r) =>
        new Array(3).fill(0).map((__, c) => (
          <g key={`${r}-${c}`}>
            <circle cx={-80 + c * 30} cy={-40 - r * 45} r={5} fill="#E7B451" />
            <circle cx={20 + c * 30} cy={-40 - r * 45} r={5} fill="#E7B451" />
          </g>
        )),
      )}
      {/* tiered tower */}
      {new Array(tiers).fill(0).map((_, i) => {
        const w = 500 - i * 66;
        const ty = -380 - (i + 1) * 70;
        return (
          <g key={i}>
            <rect x={-w / 2} y={ty} width={w} height={70} fill="url(#stone)" />
            <rect x={-w / 2 - 10} y={ty + 58} width={w + 20} height={12} fill="#5E3020" />
            {new Array(Math.max(1, 5 - Math.floor(i / 2))).fill(0).map((__, k, arr) => {
              const nx = -w / 2 + ((k + 1) * w) / (arr.length + 1);
              return (
                <g key={k}>
                  <path d={`M${nx - 14} ${ty + 56} L${nx - 14} ${ty + 22} Q${nx} ${ty + 8} ${nx + 14} ${ty + 22} L${nx + 14} ${ty + 56} Z`} fill="#3A1A10" />
                  <circle cx={nx} cy={ty + 34} r={4} fill="#E7B451" opacity={0.25 + glow * 0.5} />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* barrel-vault crown (sala) with kalasams */}
      <path d={`M-120 ${-800} Q0 ${-880} 120 ${-800} Z`} fill="url(#stone)" />
      <rect x={-130} y={-806} width={260} height={14} fill="#5E3020" />
      {[-80, -40, 0, 40, 80].map((kx, i) => (
        <g key={i} transform={`translate(${kx} -856)`}>
          <ellipse cx={0} cy={0} rx={10} ry={13} fill="#F2C35B" />
          <path d="M0 -12 L-4 -34 L4 -34 Z" fill="#F2C35B" />
        </g>
      ))}
      {/* flags */}
      {[-240, 240].map((fx, i) => (
        <g key={i}>
          <line x1={fx} y1={-380} x2={fx} y2={-520} stroke="#3B1D0D" strokeWidth={5} />
          <path d={`M${fx} -520 L${fx + (i ? -70 : 70)} -500 L${fx} -476 Z`} fill="#C3262E" />
        </g>
      ))}
    </g>
  );
};

export const PalaceGateScene: React.FC<{ p: number; beat: number }> = ({ p, beat }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const drift = t * 6;
  const camera = 1.04 + p * 0.05;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #2B1A4A 0%, #6B2F52 32%, #D0643A 62%, #F4A64A 66%, #3A1C0C 66.1%, #2A1408 100%)",
      }}
    >
      <AbsoluteFill style={{ transform: `scale(${camera}) translateX(${-p * 30}px)` }}>
        <svg width={1920} height={1080}>
          <g transform="translate(0 -120)">
          {/* setting sun */}
          <circle cx={1500} cy={600} r={110} fill="#FFD27A" opacity={0.85} />
          <circle cx={1500} cy={600} r={180 + beat * 20} fill="#FFB347" opacity={0.18} />
          {/* drifting clouds */}
          {[0, 1, 2, 3].map((i) => {
            const cx = ((i * 520 + drift * (1 + i * 0.3)) % 2400) - 240;
            return (
              <g key={i} opacity={0.35} transform={`translate(${cx} ${150 + i * 70})`}>
                <ellipse rx={160} ry={26} fill="#F6B38A" />
                <ellipse cx={70} cy={-14} rx={90} ry={22} fill="#F6B38A" />
              </g>
            );
          })}
          {/* distant palace walls */}
          <rect x={0} y={700} width={1920} height={140} fill="#4A2418" />
          {new Array(40).fill(0).map((_, i) => (
            <rect key={i} x={i * 50} y={686} width={30} height={18} fill="#4A2418" />
          ))}
          {/* palm trees silhouettes */}
          {[120, 260, 1820].map((px, i) => (
            <g key={i} transform={`translate(${px} 840)`} fill="#24100A">
              <path d={`M-6 0 Q${6 + i * 4} -200 ${10 + Math.sin(t + i) * 4} -320 L18 -320 Q${12 + i * 4} -200 6 0 Z`} />
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <path
                  key={k}
                  d={`M14 -320 q ${Math.cos(k) * 90} ${-30 + k * 12} ${Math.cos(k * 1.1) * 150} ${40 + (k % 3) * 20}`}
                  stroke="#24100A"
                  strokeWidth={10}
                  fill="none"
                  transform={`rotate(${Math.sin(t * 1.3 + k) * 3} 14 -320)`}
                />
              ))}
            </g>
          ))}

          <g transform="translate(1290 840) scale(0.82) translate(-1290 -840)"><Gopuram x={1290} y={840} glow={beat} /></g>

          {/* lamps at the gate */}
          <Kuthuvilakku x={950} y={840} scale={0.32} seed={4} glow={beat} />
          <Kuthuvilakku x={1570} y={840} scale={0.32} seed={5} glow={beat} />

          {/* foreground ground */}
          <rect x={0} y={836} width={1920} height={400} fill="#2A1408" />
          <path d="M0 836 Q480 820 960 836 T1920 836 L1920 850 L0 850 Z" fill="#3E1E0C" />

          <Avvaiyar x={560} y={830} scale={1.08} p={p} t={t} />
          </g>
        </svg>
      </AbsoluteFill>
      <Particles count={40} color="#FFD8A0" seed={9} speed={0.6} maxSize={3} pulse={beat} />
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};
