import { interpolate, Easing } from "remotion";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Map value from [a,b] to [0,1] with clamping and optional easing. */
export const progress = (
  v: number,
  a: number,
  b: number,
  ease: (t: number) => number = Easing.inOut(Easing.cubic),
) =>
  interpolate(v, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic pseudo random in [0,1) for a given seed. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Smooth organic flicker for flames, built from layered sines. */
export const flicker = (t: number, seed = 0) =>
  0.5 +
  0.25 * Math.sin(t * 9.1 + seed * 3.1) +
  0.15 * Math.sin(t * 17.3 + seed * 1.7) +
  0.1 * Math.sin(t * 31.7 + seed * 5.3);
