import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {DENTAL_SCENES, DENTAL_SCENE_DURATION, DentalKind} from '../data/dentalScenes';
import {SceneFrame} from '../components/SceneFrame';
import {ClockScene} from '../scenes/dental/ClockScene';
import {BreakScene} from '../scenes/dental/BreakScene';
import {HubScene} from '../scenes/dental/HubScene';
import {StepsScene} from '../scenes/dental/StepsScene';
import {QCScene} from '../scenes/dental/QCScene';
import {CTAScene} from '../scenes/dental/CTAScene';

const renderDental = (kind: DentalKind) => {
  switch (kind) {
    case 'clock':
      return <ClockScene />;
    case 'break':
      return <BreakScene />;
    case 'hub':
      return <HubScene />;
    case 'steps':
      return <StepsScene />;
    case 'qc':
      return <QCScene />;
    case 'cta':
      return <CTAScene />;
  }
};

/** 义齿外贸站点的介绍片：六幕，同一套外框 */
export const DentalSourcing: React.FC = () => (
  <AbsoluteFill>
    <Series>
      {DENTAL_SCENES.map((scene) => (
        <Series.Sequence key={scene.no} durationInFrames={DENTAL_SCENE_DURATION}>
          <SceneFrame scene={scene}>{renderDental(scene.kind)}</SceneFrame>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
