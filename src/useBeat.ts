import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { AUDIO_FILE } from "./lyrics";

/**
 * Returns a 0..1 "pulse" driven by the low (drum) frequencies of the song,
 * so lamp glows, sun rays and particles breathe with the war-drum rhythm.
 */
export const useBeat = (): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile(AUDIO_FILE));
  if (!audioData) return 0;
  const bins = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: 32,
    optimizeFor: "speed",
  });
  const bass = (bins[0] + bins[1] + bins[2]) / 3;
  return Math.max(0, Math.min(1, bass * 2.2));
};
