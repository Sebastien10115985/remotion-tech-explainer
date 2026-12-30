import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_SANS} from '../../theme';
import {Chip, Pop} from '../../components/Pieces';

/** 06：一句话结论 */
export const StatementScene: React.FC = () => (
  <AbsoluteFill
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 46,
    }}
  >
    <Pop delay={4}>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 76,
          fontWeight: 600,
          color: COLORS.text,
          letterSpacing: 1,
          lineHeight: 1.35,
          textAlign: 'center',
        }}
      >
        钱不缺，
        <span style={{color: COLORS.cyan}}>缺的是愿意借钱的需求。</span>
      </div>
    </Pop>

    <div style={{display: 'flex', gap: 20}}>
      <Pop delay={22}>
        <Chip>7 / 12 行业扩张</Chip>
      </Pop>
      <Pop delay={28}>
        <Chip>出口 +6.8%</Chip>
      </Pop>
      <Pop delay={34}>
        <Chip>社融 − M2  −0.8 pct</Chip>
      </Pop>
    </div>
  </AbsoluteFill>
);
