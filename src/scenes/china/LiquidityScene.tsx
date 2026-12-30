import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Chip, Pop} from '../../components/Pieces';
import {Curve} from '../../components/Charts';

const POINTS = [
  {t: '1Y', v: 1.55},
  {t: '3Y', v: 1.78},
  {t: '5Y', v: 2.02},
  {t: '10Y', v: 2.41},
  {t: '30Y', v: 2.72},
];

/** 05：钱便宜，但信用不宽 */
export const LiquidityScene: React.FC = () => (
  <AbsoluteFill
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 26,
    }}
  >
    <Pop delay={2} from={1}>
      <div style={{width: 1240}}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            color: COLORS.muted,
            marginBottom: 6,
            paddingLeft: 8,
          }}
        >
          国债收益率曲线 · 期限越陡，越像在等增长而不是等降息
        </div>
        <Curve points={POINTS} width={1120} height={330} />
      </div>
    </Pop>

    <div style={{display: 'flex', gap: 18}}>
      <Pop delay={26}>
        <Chip>
          <span style={{fontFamily: FONT_MONO, color: COLORS.cyan}}>DR007 1.82%</span>
        </Chip>
      </Pop>
      <Pop delay={32}>
        <Chip>
          <span style={{fontFamily: FONT_MONO, color: COLORS.amber}}>社融 − M2  −0.8 pct</span>
        </Chip>
      </Pop>
      <Pop delay={38}>
        <Chip>
          <span style={{fontFamily: FONT_MONO, color: COLORS.muted}}>10Y − 1Y  86 bp</span>
        </Chip>
      </Pop>
    </div>
  </AbsoluteFill>
);
