import React from "react";
import { Composition } from "remotion";
import { LyricVideo } from "./LyricVideo";
import { DURATION_SECONDS, FPS } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PurananooruLyricVideo"
    component={LyricVideo}
    durationInFrames={Math.ceil(DURATION_SECONDS * FPS)}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
