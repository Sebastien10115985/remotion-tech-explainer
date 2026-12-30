import React from 'react';
import {Composition} from 'remotion';
import {TechExplainer} from './compositions/TechExplainer';
import {DentalSourcing} from './compositions/DentalSourcing';
import {ChinaMacro} from './compositions/ChinaMacro';
import {ChinaPages} from './compositions/ChinaPages';
import {SCENES, SCENE_DURATION} from './data/scenes';
import {DENTAL_SCENES, DENTAL_SCENE_DURATION} from './data/dentalScenes';
import {CHINA_SCENES, CHINA_SCENE_DURATION} from './data/chinaScenes';
import {PAGE_TOTAL} from './data/chinaPages';

/**
 * Root 是 Remotion Studio 的入口：这里注册的每个 Composition 就是一条“片子”。
 * 一条 Composition = 一个组件 + 一个时长 + 一个画布尺寸。
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TechExplainer"
        component={TechExplainer}
        durationInFrames={SCENES.length * SCENE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DentalSourcing"
        component={DentalSourcing}
        durationInFrames={DENTAL_SCENES.length * DENTAL_SCENE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ChinaPages"
        component={ChinaPages}
        durationInFrames={PAGE_TOTAL}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{theme: 'dark' as const}}
      />
      {/* 同一套内容、浅色暖亮版：给官网浅底页面内嵌播放用 */}
      <Composition
        id="ChinaPagesLight"
        component={ChinaPages}
        durationInFrames={PAGE_TOTAL}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{theme: 'light' as const}}
      />
    </>
  );
};
