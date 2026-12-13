import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Particles, Vignette } from "../components/Atmosphere";
import { rand } from "../utils";

/** A young carpenter apprentice (சிறாஅர்) striding with a sharp axe (மழு) on the shoulder. */
const Apprentice: React.FC<{ x: number; y: number; scale: number; t: number; phase: number; tone: string; cloth: string; glint: number }> = ({
  x,
  y,
  scale,
  t,
  phase,
  tone,
  cloth,
  glint,
}) => {
  const step = t * 6.2 + phase;
  const legA = Math.sin(step) * 26;
  const legB = -legA;
  const bob = Math.abs(Math.cos(step)) * -6;
  const armSwing = Math.sin(step + Math.PI) * 18;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
      <ellipse cx={0} cy={4 - bob} rx={60} ry={10} fill="#000" opacity={0.3} />
      {/* back leg */}
      <g transform={`rotate(${legB} 0 -120)`}>
        <rect x={-9} y={-120} width={18} height={120} rx={9} fill={tone} />
        <ellipse cx={8} cy={-2} rx={16} ry={7} fill={tone} />
      </g>
      {/* back arm swinging */}
      <g transform={`rotate(${armSwing} 0 -230)`}>
        <rect x={-8} y={-230} width={16} height={100} rx={8} fill={tone} />
      </g>
      {/* veshti (dhoti) */}
      <path d="M-34 -160 L34 -160 L40 -84 L-40 -84 Z" fill={cloth} />
      <path d="M-34 -160 L34 -160 L34 -150 L-34 -150 Z" fill="#C79A3E" />
      {/* front leg */}
      <g transform={`rotate(${legA} 0 -120)`}>
        <rect x={-9} y={-120} width={18} height={120} rx={9} fill={tone} />
        <ellipse cx={8} cy={-2} rx={16} ry={7} fill={tone} />
      </g>
      {/* torso (bare, with angavastram sash) */}
      <path d="M-30 -250 Q-38 -200 -32 -158 L32 -158 Q38 -200 30 -250 Q0 -262 -30 -250 Z" fill={tone} />
      <path d="M-30 -250 L32 -170 L24 -160 L-34 -236 Z" fill="#F2E6C8" opacity={0.9} />
      {/* head */}
      <rect x={-8} y={-272} width={16} height={22} fill={tone} />
      <circle cx={4} cy={-292} r={26} fill={tone} />
      <path d="M-22 -296 Q-20 -324 8 -322 Q32 -320 30 -300 Q14 -312 -22 -296 Z" fill="#1A0C06" />
      <circle cx={-18} cy={-306} r={10} fill="#1A0C06" />
      <circle cx={18} cy={-292} r={3} fill="#1A0C06" />
      {/* front arm holding axe on shoulder */}
      <path d="M18 -246 Q46 -220 40 -268" stroke={tone} strokeWidth={16} strokeLinecap="round" fill="none" />
      {/* axe handle */}
      <line x1={-70} y1={-210} x2={70} y2={-300} stroke="#6E4520" strokeWidth={10} strokeLinecap="round" />
      {/* axe blade (mazhu) */}
      <g transform="translate(-62 -214) rotate(-33)">
        <path d="M0 -10 L-6 -46 Q-30 -50 -44 -30 Q-52 0 -44 30 Q-30 50 -6 46 L0 10 Z" fill="#9AA4AD" />
        <path d="M-44 -30 Q-52 0 -44 30" stroke="#E9F1F7" strokeWidth={4} fill="none" />
        <circle cx={-46} cy={-8} r={6 + glint * 10} fill="#FFFFFF" opacity={glint} />
      </g>
    </g>
  );
};

const Tree: React.FC<{ x: number; base: number; w: number; h: number; color: string; leaf: string; t: number; seed: number }> = ({
  x,
  base,
  w,
  h,
  color,
  leaf,
  t,
  seed,
}) => {
  const sway = Math.sin(t * 0.9 + seed) * 4;
  return (
    <g>
      <path d={`M${x - w / 2} ${base} L${x - w * 0.32} ${base - h} L${x + w * 0.32} ${base - h} L${x + w / 2} ${base} Z`} fill={color} />
      {/* bark lines */}
      {[0.2, 0.5, 0.75].map((k, i) => (
        <path key={i} d={`M${x - w * 0.3 + k * w * 0.6} ${base} q ${4 - i * 4} ${-h * 0.5} 0 ${-h}`} stroke="#000" strokeOpacity={0.15} strokeWidth={3} fill="none" />
      ))}
      {/* canopy */}
      <g transform={`translate(${sway} 0)`}>
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse
            key={k}
            cx={x + (rand(seed + k) - 0.5) * w * 4}
            cy={base - h - 20 + (rand(seed * 2 + k) - 0.5) * 120}
            rx={w * 1.6 + rand(k + seed) * 60}
            ry={w * 0.9 + rand(k * 3 + seed) * 40}
            fill={leaf}
          />
        ))}
      </g>
    </g>
  );
};

export const ForestScene: React.FC<{ p: number; beat: number }> = ({ p, beat }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const camX = p * 220; // camera tracks into the forest

  const layers = [
    { depth: 0.25, count: 14, base: 760, h: 520, w: 46, color: "#3F5A36", leaf: "#4F7A3C", seed: 11 },
    { depth: 0.5, count: 10, base: 800, h: 640, w: 70, color: "#3A2A1A", leaf: "#2F5A2A", seed: 21 },
  ];
  const fg = { depth: 1.2, count: 6, base: 1080, h: 1100, w: 120, color: "#20140A", leaf: "#16301A", seed: 31 };

  const glint = Math.max(0, Math.sin(t * 2.4)) ** 12 + beat * 0.4;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F7E7A6 0%, #CFE3A0 30%, #7FAF5E 60%, #3C5E2C 100%)" }}>
      <svg width={1920} height={1080}>
        <g transform="translate(0 -90)">
        <defs>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF4C2" stopOpacity={0.75} />
            <stop offset="1" stopColor="#FFF4C2" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="sunspot">
            <stop offset="0" stopColor="#FFFBE0" stopOpacity={1} />
            <stop offset="1" stopColor="#FFF2B0" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF6D0" stopOpacity={0} />
            <stop offset="1" stopColor="#FFF6D0" stopOpacity={0.5} />
          </linearGradient>
        </defs>

        <circle cx={1180} cy={90} r={260} fill="url(#sunspot)" opacity={0.9} />

        {layers.map((L, li) => (
          <g key={li} transform={`translate(${-camX * L.depth} 0)`}>
            {new Array(L.count).fill(0).map((_, i) => (
              <Tree
                key={i}
                x={i * (2400 / L.count) + rand(i + L.seed) * 80 - 100}
                base={L.base}
                w={L.w * (0.8 + rand(i * 2 + L.seed) * 0.5)}
                h={L.h * (0.8 + rand(i * 5 + L.seed) * 0.3)}
                color={L.color}
                leaf={L.leaf}
                t={t}
                seed={i + L.seed}
              />
            ))}
          </g>
        ))}

        {/* sun rays through canopy */}
        <g style={{ mixBlendMode: "screen" }}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x0 = 860 + i * 120;
            const op = 0.25 + 0.2 * Math.sin(t * 0.8 + i * 1.7) + beat * 0.15;
            return (
              <path key={i} d={`M${x0} -20 L${x0 + 70} -20 L${x0 - 260 + i * 30} 1080 L${x0 - 420 + i * 30} 1080 Z`} fill="url(#ray)" opacity={op} />
            );
          })}
        </g>

        {/* forest floor */}
        <path d="M0 790 Q480 770 960 790 T1920 790 L1920 1200 L0 1200 Z" fill="#4A6B2E" />
        <path d="M0 830 Q480 810 960 830 T1920 830 L1920 1200 L0 1200 Z" fill="#3A5524" />
        {/* path into the forest */}
        <path d="M700 1200 Q900 900 1060 792 L1120 792 Q1080 900 1240 1200 Z" fill="#B08A52" opacity={0.65} />

        {/* ferns */}
        {new Array(18).fill(0).map((_, i) => {
          const fx = ((i * 137) % 1920) - camX * 0.8;
          return (
            <g key={i} transform={`translate(${((fx % 1920) + 1920) % 1920} ${820 + (i % 3) * 14}) rotate(${Math.sin(t + i) * 3})`}>
              {[-50, -25, 0, 25, 50].map((a, k) => (
                <path key={k} d="M0 0 q 6 -40 0 -70" stroke="#5E8A34" strokeWidth={6} fill="none" transform={`rotate(${a})`} />
              ))}
            </g>
          );
        })}

        {/* apprentices walking deeper into the forest */}
        {[
          { x: 420, s: 1.0, ph: 0, tone: "#7A4A2C", cloth: "#F1E4C4" },
          { x: 640, s: 0.92, ph: 1.6, tone: "#6A3E24", cloth: "#E9D7A8" },
          { x: 840, s: 0.84, ph: 3.1, tone: "#86553A", cloth: "#F5EAD0" },
        ].map((a, i) => {
          const walk = p * 320;
          return (
            <Apprentice
              key={i}
              x={a.x + walk}
              y={812 - i * 10 - p * 20}
              scale={a.s * (1 - p * 0.12)}
              t={t}
              phase={a.ph}
              tone={a.tone}
              cloth={a.cloth}
              glint={Math.min(1, glint * (i === 1 ? 1 : 0.7))}
            />
          );
        })}

        <rect x={0} y={600} width={1920} height={260} fill="url(#mist)" />

        {/* foreground framing trunks */}
        <g transform={`translate(${-camX * fg.depth} 0)`}>
          {[ -60, 1880, 2300].map((fx, i) => (
            <g key={i}>
              <path d={`M${fx - 70} 1200 Q${fx - 40} 500 ${fx - 50} -20 L${fx + 60} -20 Q${fx + 50} 500 ${fx + 80} 1200 Z`} fill={fg.color} />
              <ellipse cx={fx + 40} cy={-10} rx={260} ry={120} fill={fg.leaf} />
            </g>
          ))}
        </g>
        </g>
      </svg>
      <Particles count={50} color="#FFF6C8" seed={5} speed={0.35} maxSize={3.5} pulse={beat} />
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
