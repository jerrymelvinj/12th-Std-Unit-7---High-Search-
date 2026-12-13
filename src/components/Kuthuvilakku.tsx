import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { flicker } from "../utils";

/** A brass Kuthuvilakku (traditional standing oil lamp) with five flickering wicks. */
export const Kuthuvilakku: React.FC<{
  x: number;
  y: number;
  scale?: number;
  seed?: number;
  glow?: number; // 0..1 extra glow (beat)
  lit?: number; // 0..1 how lit the flames are
}> = ({ x, y, scale = 1, seed = 0, glow = 0, lit = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const id = `kv${seed}`;
  const flames = [-52, -26, 0, 26, 52];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0" stopColor="#6B4410" />
          <stop offset="0.35" stopColor="#F4C76A" />
          <stop offset="0.55" stopColor="#FFE7A8" />
          <stop offset="0.8" stopColor="#B57B22" />
          <stop offset="1" stopColor="#5A370C" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#FFC85A" stopOpacity={0.75} />
          <stop offset="0.4" stopColor="#FF8A1E" stopOpacity={0.25} />
          <stop offset="1" stopColor="#FF6A00" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-flame`} cx="0.5" cy="0.75" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#FFF1B0" />
          <stop offset="0.7" stopColor="#FFA826" />
          <stop offset="1" stopColor="#FF5A00" stopOpacity={0.2} />
        </radialGradient>
      </defs>

      {/* halo */}
      <ellipse
        cx={0}
        cy={-430}
        rx={300 + glow * 60}
        ry={240 + glow * 50}
        fill={`url(#${id}-glow)`}
        opacity={lit * (0.75 + 0.2 * flicker(t, seed) + glow * 0.3)}
      />

      {/* base */}
      <ellipse cx={0} cy={0} rx={120} ry={22} fill="#3B2408" />
      <path d="M-115 -4 Q-110 -40 -60 -52 L60 -52 Q110 -40 115 -4 Z" fill={`url(#${id}-brass)`} />
      <path d="M-62 -52 Q-40 -80 -18 -88 L18 -88 Q40 -80 62 -52 Z" fill={`url(#${id}-brass)`} />
      {/* stem with rings */}
      <rect x={-12} y={-330} width={24} height={250} fill={`url(#${id}-brass)`} />
      {[-110, -170, -230, -290].map((ry, i) => (
        <ellipse key={i} cx={0} cy={ry} rx={24} ry={9} fill={`url(#${id}-brass)`} />
      ))}
      <path d="M-30 -312 Q0 -296 30 -312 L22 -336 L-22 -336 Z" fill={`url(#${id}-brass)`} />
      {/* bowl (agal) with five petal spouts */}
      <path
        d="M-95 -360 Q-70 -320 0 -318 Q70 -320 95 -360 Q60 -372 0 -372 Q-60 -372 -95 -360 Z"
        fill={`url(#${id}-brass)`}
      />
      {flames.map((fx, i) => (
        <path
          key={i}
          d={`M${fx - 10} -366 Q${fx} -384 ${fx + 10} -366 Z`}
          fill={`url(#${id}-brass)`}
        />
      ))}
      {/* top finial (annam / swan-like crest) */}
      <rect x={-6} y={-470} width={12} height={100} fill={`url(#${id}-brass)`} />
      <circle cx={0} cy={-476} r={14} fill={`url(#${id}-brass)`} />
      <path d="M0 -490 Q-28 -520 -8 -546 Q4 -528 0 -510 Q20 -530 18 -500 Z" fill={`url(#${id}-brass)`} />

      {/* flames */}
      {flames.map((fx, i) => {
        const f = flicker(t, seed * 10 + i);
        const h = (38 + 16 * f) * lit;
        const sway = Math.sin(t * 5 + i * 1.3 + seed) * 4;
        return (
          <g key={i} transform={`translate(${fx} -380)`}>
            <ellipse cx={sway * 0.5} cy={-h * 0.45} rx={26 * lit} ry={h} fill="#FF9A2A" opacity={0.18 * lit} />
            <path
              d={`M-8 0 Q-11 ${-h * 0.5} ${sway} ${-h} Q11 ${-h * 0.5} 8 0 Q0 6 -8 0 Z`}
              fill={`url(#${id}-flame)`}
              opacity={lit}
            />
          </g>
        );
      })}
    </g>
  );
};
