import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HBars} from '../../components/Charts';
import {Pop} from '../../components/Pieces';

const ITEMS = [
  {label: '创新药', value: 57.0},
  {label: '电子通信', value: 54.3},
  {label: '国防军工', value: 54.1},
  {label: '机械设备', value: 52.1},
  {label: '电力设备', value: 51.0},
  {label: '有色金属', value: 50.8},
  {label: '化工', value: 50.6},
  {label: '汽车', value: 49.9},
  {label: '医药制造', value: 49.9},
  {label: '金融', value: 48.8},
  {label: '消费', value: 48.3},
  {label: '地产链', value: 45.2},
];

/** 02：12 个行业的景气排名 */
export const RankScene: React.FC = () => (
  <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Pop delay={4} from={1}>
      <div style={{width: 1240}}>
        <HBars items={ITEMS} />
      </div>
    </Pop>
  </AbsoluteFill>
);
