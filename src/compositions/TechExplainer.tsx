import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {SCENES, SCENE_DURATION} from '../data/scenes';
import {SceneFrame} from '../components/SceneFrame';
import {PodScene} from '../scenes/PodScene';
import {IdleScene} from '../scenes/IdleScene';
import {ResumeScene} from '../scenes/ResumeScene';

const renderScene = (kind: string) => {
  if (kind === 'pod') return <PodScene />;
  if (kind === 'idle') return <IdleScene />;
  return <ResumeScene />;
};

/**
 * 主合成：把 SCENES 里的每一段按顺序串成一条片子。
 * 想加一段：在 data/scenes.ts 里加一条 + 写一个新场景组件即可。
 */
export const TechExplainer: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        {SCENES.map((scene) => (
          <Series.Sequence key={scene.no} durationInFrames={SCENE_DURATION}>
            <SceneFrame scene={scene}>{renderScene(scene.kind)}</SceneFrame>
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
