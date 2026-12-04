import React from "react";
import { Composition } from "remotion";
import { MedArchiveVideo, type MedArchiveVideoProps } from "./MedArchiveVideo";
import { TOTAL_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  const defaultProps: MedArchiveVideoProps = {
    showSubtitles: true,
    enableAudio: true,
  };

  return (
    <Composition
      id="MedArchiveDemo"
      component={MedArchiveVideo}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      defaultProps={defaultProps}
    />
  );
};
