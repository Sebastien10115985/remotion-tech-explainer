import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Chip, Pop} from '../../components/Pieces';

const ITEMS = [
  {label: '船舶', v: 21.7},
  {label: '汽车及底盘', v: 14.5},
  {label: '机电产品', v: 11.2},
  {label: '医药及器械', v: 9.6},
  {label: '出口合计', v: 6.8},
  {label: '光伏组件', v: -8.4},
];

/** 04：出口的量价分化 */
export const TradeScene: React.FC = () => {
  const W = 1060;
  const rowH = 62;
  const labelW = 230;
  const zero = 560;
  const scale = 13; // 每 1% 对应的像素
  const H = ITEMS.length * rowH + 10;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <Pop delay={2} from={1}>
        <svg viewBox={`0 0 ${W} ${H}`} width={1240} height={H}>
          <line x1={zero} x2={zero} y1={0} y2={H} stroke={COLORS.line} />
          {ITEMS.map((it, i) => {
            const y = i * rowH + 12;
            const w = Math.abs(it.v) * scale;
            const up = it.v >= 0;
            const color = up ? '#E08B7E' : '#7FA37C';
            return (
              <g key={it.label}>
                <text
                  x={labelW}
                  y={y + 24}
                  textAnchor="end"
                  fontSize={22}
                  fontFamily="'Noto Sans CJK SC', sans-serif"
                  fill={COLORS.text}
                >
                  {it.label}
                </text>
                <rect
                  x={up ? zero : zero - w}
                  y={y + 6}
                  width={w}
                  height={28}
                  rx={4}
                  fill={color}
                  opacity={0.85}
                />
                <text
                  x={up ? zero + w + 14 : zero - w - 14}
                  y={y + 27}
                  textAnchor={up ? 'start' : 'end'}
                  fontSize={21}
                  fontFamily={FONT_MONO}
                  fill={color}
                >
                  {up ? '+' : '−'}
                  {Math.abs(it.v).toFixed(1)}%
                </text>
              </g>
            );
          })}
        </svg>
      </Pop>
      <Pop delay={40}>
        <div style={{display: 'flex', gap: 16, marginTop: 6}}>
          <Chip>东盟 +9.1%</Chip>
          <Chip>欧盟 +4.2%</Chip>
          <Chip>美国 +3.8%</Chip>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};
