import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AUDIO_FILE, CUES, DURATION_SECONDS, INTRO_END, LINES, SceneKey, toFrame } from "./lyrics";
import { IntroScene } from "./scenes/IntroScene";
import { PalaceGateScene } from "./scenes/PalaceGateScene";
import { ForestScene } from "./scenes/ForestScene";
import { SunriseScene } from "./scenes/SunriseScene";
import { LyricCard } from "./components/LyricCard";
import { RecapCard } from "./components/RecapCard";
import { Grain } from "./components/Atmosphere";
import { useBeat } from "./useBeat";
import "./fonts";

const XFADE = 14; // frames of cross-dissolve between scenes

type Segment = { scene: SceneKey | "intro"; from: number; to: number };

/** Derive the scene timeline from the lyric cues (edit timings in lyrics.ts only). */
const buildSegments = (): Segment[] => {
  const total = toFrame(DURATION_SECONDS);
  const segs: Segment[] = [{ scene: "intro", from: 0, to: toFrame(INTRO_END) }];
  for (const cue of CUES) {
    const scene = LINES[cue.line - 1].scene;
    const last = segs[segs.length - 1];
    if (last.scene === scene) continue;
    last.to = toFrame(cue.start);
    segs.push({ scene, from: toFrame(cue.start), to: total });
  }
  segs[segs.length - 1].to = total;
  return segs;
};

const SEGMENTS = buildSegments();

const SceneLayer: React.FC<{ seg: Segment; beat: number; isFirst: boolean }> = ({ seg, beat, isFirst }) => {
  const frame = useCurrentFrame(); // local to the Sequence
  const dur = seg.to - seg.from;
  const fadeIn = isFirst ? 1 : interpolate(frame, [0, XFADE], [0, 1], { extrapolateRight: "clamp" });
  const p = Math.min(1, frame / Math.max(1, dur));
  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      {seg.scene === "intro" && <IntroScene beat={beat} duration={dur} />}
      {seg.scene === "craft" && <PalaceGateScene p={p} beat={beat} />}
      {seg.scene === "forest" && <ForestScene p={p} beat={beat} />}
      {seg.scene === "sunrise" && <SunriseScene p={p} beat={beat} localFrame={frame} />}
    </AbsoluteFill>
  );
};

export const LyricVideo: React.FC = () => {
  const beat = useBeat();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0503" }}>
      {SEGMENTS.map((seg, i) => (
        <Sequence
          key={`${seg.scene}-${seg.from}`}
          from={seg.from}
          // keep the outgoing scene alive under the incoming cross-fade
          durationInFrames={seg.to - seg.from + (i < SEGMENTS.length - 1 ? XFADE : 0)}
          name={`Scene: ${seg.scene}`}
        >
          <SceneLayer seg={seg} beat={beat} isFirst={i === 0} />
        </Sequence>
      ))}
      <LyricCard />
      <RecapCard />
      <Grain opacity={0.05} />
      <Audio src={staticFile(AUDIO_FILE)} />
    </AbsoluteFill>
  );
};
