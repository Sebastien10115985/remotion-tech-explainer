import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {CHINA_SCENES, CHINA_SCENE_DURATION, ChinaKind} from '../data/chinaScenes';
import {SceneFrame} from '../components/SceneFrame';
import {PairScene} from '../scenes/china/PairScene';
import {RankScene} from '../scenes/china/RankScene';
import {SplitScene} from '../scenes/china/SplitScene';
import {TradeScene} from '../scenes/china/TradeScene';
import {LiquidityScene} from '../scenes/china/LiquidityScene';
import {StatementScene} from '../scenes/china/StatementScene';

const renderChina = (kind: ChinaKind) => {
  switch (kind) {
    case 'pair':
      return <PairScene />;
    case 'rank':
      return <RankScene />;
    case 'split':
      return <SplitScene />;
    case 'trade':
      return <TradeScene />;
    case 'liquidity':
      return <LiquidityScene />;
    case 'statement':
      return <StatementScene />;
  }
};

/** 中国行业景气度与流动性：六幕 */
export const ChinaMacro: React.FC = () => (
  <AbsoluteFill>
    <Series>
      {CHINA_SCENES.map((scene) => (
        <SceneFrame scene={scene}>{renderChina(scene.kind)}</SceneFrame>
      ))}
    </Series>
  </AbsoluteFill>
);
