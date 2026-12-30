import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Chip, Panel, Pop} from '../../components/Pieces';

/** 01：两个时区，中间 12 小时 */
export const ClockScene: React.FC = () => (
  <AbsoluteFill
    style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}
  >
    <Pop delay={2}>
      <Panel label="Clinic · New York" width={380} height={240}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 76, color: COLORS.cyanSoft}}>09:00</div>
          <div style={{fontFamily: FONT_SANS, fontSize: 20, color: COLORS.muted, marginTop: 8}}>
            your question goes out
          </div>
        </div>
      </Panel>
    </Pop>

    <div
      style={{
        width: 280,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18,
      }}
    >
      <Pop delay={16} from={1}>
        <Chip style={{color: COLORS.amber, borderColor: `${COLORS.amber}66`}}>12 h ahead</Chip>
      </Pop>
      <div style={{width: '100%', borderTop: `2px dashed ${COLORS.cyanDim}`}} />
    </div>

    <Pop delay={24}>
      <Panel label="Lab · Shenzhen" width={380} height={240}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 76, color: COLORS.muted}}>22:00</div>
          <div style={{fontFamily: FONT_SANS, fontSize: 20, color: COLORS.muted, marginTop: 8}}>
            the bench is closed
          </div>
        </div>
      </Panel>
    </Pop>
  </AbsoluteFill>
);
