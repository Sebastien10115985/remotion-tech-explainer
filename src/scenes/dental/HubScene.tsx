import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO} from '../../theme';
import {Chip, Panel, Pop} from '../../components/Pieces';

/** 03：你 —— 协调人 —— 若干合格工厂 */
export const HubScene: React.FC = () => (
  <AbsoluteFill
    style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}
  >
    <Pop delay={2}>
      <Panel label="Your case" width={320} height={220}>
        <div style={{fontFamily: FONT_MONO, fontSize: 44, color: COLORS.cyanSoft}}>CASE</div>
      </Panel>
    </Pop>

    <Pop delay={12} from={1} style={{width: 120, padding: '0 10px'}}>
      <div style={{height: 2, backgroundColor: COLORS.cyanDim, position: 'relative'}}>
        <div
          style={{
            position: 'absolute',
            right: -1,
            top: -7,
            width: 0,
            height: 0,
            borderTop: '8px solid transparent',
            borderBottom: '8px solid transparent',
            borderLeft: `14px solid ${COLORS.cyan}`,
          }}
        />
      </div>
    </Pop>

    <Pop delay={8}>
      <Panel
        label="Coordinator"
        width={380}
        height={220}
        style={{filter: 'drop-shadow(0 0 26px rgba(79,209,197,0.18))'}}
      >
        <div style={{fontFamily: FONT_MONO, fontSize: 30, color: COLORS.cyan}}>Yuncheng</div>
      </Panel>
    </Pop>

    <Pop delay={20} from={1} style={{width: 120, padding: '0 10px'}}>
      <div style={{height: 2, backgroundColor: COLORS.cyanDim, position: 'relative'}}>
        <div
          style={{
            position: 'absolute',
            right: -1,
            top: -7,
            width: 0,
            height: 0,
            borderTop: '8px solid transparent',
            borderBottom: '8px solid transparent',
            borderLeft: `14px solid ${COLORS.cyan}`,
          }}
        />
      </div>
    </Pop>

    <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginLeft: 36}}>
      {['Lab A · vetted', 'Lab B · vetted', 'Lab C · vetted'].map((lab, i) => (
        <Pop key={lab} delay={28 + i * 6}>
          <Chip>{lab}</Chip>
        </Pop>
      ))}
    </div>
  </AbsoluteFill>
);
