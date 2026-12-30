import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO} from '../theme';
import {Panel, Pop} from '../components/Pieces';

const Arrow: React.FC<{label: string; delay: number}> = ({label, delay}) => (
  <Pop delay={delay} from={1} style={{width: 240, position: 'relative', padding: '0 16px'}}>
    <div
      style={{
        fontFamily: FONT_MONO,
        fontSize: 18,
        color: COLORS.muted,
        textAlign: 'center',
        marginBottom: 10,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
    <div style={{position: 'relative', height: 2, backgroundColor: COLORS.cyanDim}}>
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
);

/** 场景 03：快照 → 对象存储 → 恢复到空闲 worker */
export const ResumeScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}
    >
      <div style={{display: 'flex', alignItems: 'center'}}>
        <Pop delay={2}>
          <Panel label="Actor" width={320} height={210}>
            <div style={{fontFamily: FONT_MONO, fontSize: 44, color: COLORS.cyanSoft}}>A-42</div>
          </Panel>
        </Pop>

        <Arrow label="snapshot / hibernate" delay={14} />

        <Pop delay={10}>
          <Panel label="Object Storage" width={340} height={210}>
            {/* 简化的圆柱体 */}
            <div
              style={{
                width: 120,
                height: 108,
                borderRadius: '50% / 18%',
                border: `2px solid ${COLORS.cyan}8C`,
                backgroundColor: 'rgba(79,209,197,0.08)',
              }}
            />
          </Panel>
        </Pop>

        <Arrow label="resume < 500ms" delay={26} />

        <Pop delay={30}>
          <Panel label="Warm Worker" width={320} height={210}>
            <div style={{fontFamily: FONT_MONO, fontSize: 40, color: COLORS.cyan}}>ready</div>
          </Panel>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};
