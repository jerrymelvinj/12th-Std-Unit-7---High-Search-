import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { rand } from "../utils";

/** Floating embers / dust motes drifting upward. */
export const Particles: React.FC<{
  count?: number;
  color?: string;
  seed?: number;
  speed?: number;
  maxSize?: number;
  pulse?: number;
}> = ({ count = 60, color = "#FFD27A", seed = 1, speed = 1, maxSize = 5, pulse = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height}>
        {new Array(count).fill(0).map((_, i) => {
          const r1 = rand(i * 7.1 + seed);
          const r2 = rand(i * 3.7 + seed * 2);
          const r3 = rand(i * 1.3 + seed * 5);
          const vy = (20 + r2 * 50) * speed;
          const y = height + 40 - ((r1 * height * 1.4 + t * vy) % (height + 80));
          const x = r3 * width + Math.sin(t * (0.4 + r1) + i) * 30;
          const size = (0.8 + r2 * maxSize) * (1 + pulse * 0.6);
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1 + r3 * 2) + i));
          return (
            <circle key={i} cx={x} cy={y} r={size} fill={color} opacity={tw * (0.35 + r1 * 0.5)} />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.75 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);

/** Subtle animated film grain for a cinematic finish. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const frame = useCurrentFrame();
  const seed = frame % 8;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity, mixBlendMode: "overlay" }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Tamil kolam-inspired corner ornament. */
export const KolamCorner: React.FC<{ size?: number; color?: string; rotate?: number; opacity?: number }> = ({
  size = 160,
  color = "#E8B55B",
  rotate = 0,
  opacity = 0.6,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rotate}deg)`, opacity }}>
    <g fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round">
      <path d="M4 4 H60 M4 4 V60" />
      <path d="M12 12 H44 M12 12 V44" opacity={0.7} />
      <path d="M4 60 Q20 44 36 60 Q20 76 4 60 Z" />
      <path d="M60 4 Q44 20 60 36 Q76 20 60 4 Z" />
      <circle cx={24} cy={24} r={6} />
      <circle cx={24} cy={24} r={1.8} fill={color} />
      <circle cx={44} cy={44} r={2} fill={color} />
      <path d="M24 30 Q30 38 40 40" />
      <path d="M30 24 Q38 30 40 40" />
    </g>
  </svg>
);
