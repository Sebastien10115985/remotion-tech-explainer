import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_MONO} from '../theme';
import {Panel, Pop} from '../components/Pieces';

/** 场景 01：一个 Pod + 一个大问号 */
export const PodScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const q = spring({frame: frame - 24, fps, config: {damping: 11, mass: 0.6}});

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 150,
      }}
    >
      <Pop delay={6}>
        <Panel label="Kubernetes Pod ( 1 : 1 )" width={520} height={300}>
          <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {/* 淡淡的井号，模仿终端里的占位符 */}
            <div
              style={{
                position: 'absolute',
                fontFamily: FONT_MONO,
                fontSize: 150,
                color: 'rgba(79,209,197,0.10)',
                lineHeight: 1,
              }}
            >
              #
            </div>
            <div
              style={{
                width: 132,
                height: 132,
                borderRadius: '50%',
                border: `2px solid ${COLORS.cyan}59`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: '22px solid transparent',
                  borderBottom: '22px solid transparent',
                  borderLeft: `34px solid ${COLORS.cyanSoft}`,
                  marginLeft: 8,
                }}
              />
            </div>
          </div>
        </Panel>
      </Pop>

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 190,
          color: COLORS.amber,
          lineHeight: 1,
          opacity: q,
          transform: `scale(${0.6 + 0.4 * q}) rotate(${(1 - q) * -14}deg)`,
        }}
      >
        ?
      </div>
    </AbsoluteFill>
  );
};
