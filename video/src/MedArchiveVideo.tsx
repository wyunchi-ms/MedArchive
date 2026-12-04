import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { SCENES, TRANSITION_FRAMES, type SceneMeta } from "./timeline";
import { ProgressFooter, SubtitleBar } from "./components/Chrome";
import { Scene01Intro } from "./scenes/Scene01Intro";
import { Scene02Agents } from "./scenes/Scene02Agents";
import { Scene03Workflow } from "./scenes/Scene03Workflow";
import { Scene04Connect } from "./scenes/Scene04Connect";
import { Scene05Collect } from "./scenes/Scene05Collect";
import { Scene06Digitize } from "./scenes/Scene06Digitize";
import { Scene07ResultTimeline } from "./scenes/Scene07ResultTimeline";
import { Scene08ResultExcel } from "./scenes/Scene08ResultExcel";
import { Scene09Outro } from "./scenes/Scene09Outro";

export type MedArchiveVideoProps = {
  showSubtitles: boolean;
  enableAudio: boolean;
};

const SCENE_COMPONENTS: Record<string, { Component: React.FC; dark?: boolean }> = {
  "scene-01": { Component: Scene01Intro, dark: false },
  "scene-02": { Component: Scene02Agents, dark: true },
  "scene-03": { Component: Scene03Workflow, dark: false },
  "scene-04": { Component: Scene04Connect, dark: false },
  "scene-05": { Component: Scene05Collect, dark: false },
  "scene-06": { Component: Scene06Digitize, dark: false },
  "scene-07": { Component: Scene07ResultTimeline, dark: false },
  "scene-08": { Component: Scene08ResultExcel, dark: false },
  "scene-09": { Component: Scene09Outro, dark: true },
};

const SceneWrapper: React.FC<{
  meta: SceneMeta;
  showSubtitles: boolean;
  enableAudio: boolean;
}> = ({ meta, showSubtitles, enableAudio }) => {
  const entry = SCENE_COMPONENTS[meta.id];
  const SceneComponent = entry.Component;
  return (
    <AbsoluteFill>
      <SceneComponent />
      <ProgressFooter
        sceneIndex={meta.index}
        totalScenes={SCENES.length}
        dark={entry.dark}
      />
      {showSubtitles && <SubtitleBar cues={meta.cues} dark={entry.dark} />}
      {enableAudio && (
        <Sequence from={meta.audioOffsetFrames}>
          <Audio src={staticFile(meta.audioFile)} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

export const MedArchiveVideo: React.FC<MedArchiveVideoProps> = ({
  showSubtitles = true,
  enableAudio = true,
}) => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {SCENES.map((scene, idx) => {
          const isLast = idx === SCENES.length - 1;
          // Use fade for dark/light switches and subtle slide for sequential workflow steps
          const useSlide = idx === 2 || idx === 3 || idx === 4 || idx === 6;
          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence durationInFrames={scene.durationFrames}>
                <SceneWrapper
                  meta={scene}
                  showSubtitles={showSubtitles}
                  enableAudio={enableAudio}
                />
              </TransitionSeries.Sequence>
              {!isLast && (
                <TransitionSeries.Transition
                  presentation={useSlide ? slide({ direction: "from-right" }) : fade()}
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
