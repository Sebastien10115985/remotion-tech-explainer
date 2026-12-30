import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Panel, Pop} from '../../components/Pieces';

const UP = [
  {name: '创新药', v: '57.0'},
  {name: '电子通信', v: '54.3'},
  {name: '国防军工', v: '54.1'},
  {name: '机械设备', v: '52.1'},
];
const DOWN = [
  {name: '地产链', v: '45.2'},
  {name: '消费', v: '48.3'},
  {name: '金融', v: '48.8'},
  {name: '医药制造', v: '49.9'},
];

const List: React.FC<{title: string; color: string; arrow: string; items: {name: string; v: string}[]}> = ({
  title,
  color,
  arrow,
  items,
}) => (
  <Panel label={title} width={470} height={400}>
    <div style={{width: 360, display: 'flex', flexDirection: 'column', gap: 22}}>
      {items.map((it) => (
        <div key={it.name} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 22, color}}>{arrow}</span>
            <span style={{fontFamily: FONT_SANS, fontSize: 26, color: COLORS.text}}>{it.name}</span>
          </div>
          <span style={{fontFamily: FONT_MONO, fontSize: 24, color}}>{it.v}</span>
        </div>
      ))}
    </div>
  </Panel>
);

/** 03：扩张与收缩的分裂 */
export const SplitScene: React.FC = () => (
  <AbsoluteFill
    style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 90}}
  >
    <Pop delay={2}>
      <List title="Expanding" color="#E08B7E" arrow="↑" items={UP} />
    </Pop>
    <Pop delay={14}>
      <List title="Contracting" color="#7FA37C" arrow="↓" items={DOWN} />
    </Pop>
  </AbsoluteFill>
);
