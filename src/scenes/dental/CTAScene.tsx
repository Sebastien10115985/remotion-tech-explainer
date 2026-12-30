import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Chip, Pop} from '../../components/Pieces';
import {SITE_URL} from '../../data/dentalScenes';

/** 06：收尾 CTA */
export const CTAScene: React.FC = () => (
  <AbsoluteFill
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 42,
    }}
  >
    <Pop delay={4}>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 52,
          color: COLORS.cyanSoft,
          border: `1px solid ${COLORS.cyan}66`,
          borderRadius: 999,
          padding: '22px 52px',
          backgroundColor: 'rgba(79,209,197,0.05)',
        }}
      >
        {SITE_URL}
      </div>
    </Pop>

    <div style={{display: 'flex', gap: 20}}>
      <Pop delay={16}>
        <Chip>Scope</Chip>
      </Pop>
      <Pop delay={22}>
        <Chip>Fees</Chip>
      </Pop>
      <Pop delay={28}>
        <Chip>Terms</Chip>
      </Pop>
    </div>

    <Pop delay={36}>
      <div style={{fontFamily: FONT_SANS, fontSize: 30, color: COLORS.muted}}>
        Start with a short call. No case is too early to discuss.
      </div>
    </Pop>
  </AbsoluteFill>
);
