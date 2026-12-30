import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Chip, Panel, Pop} from '../../components/Pieces';

const CHECKS = ['shade and material', 'fit and margins', 'finish and polish', 'packaging and labels'];

/** 05：发货前的结构化检查 */
export const QCScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 110}}
    >
      <Pop delay={2}>
        <Panel label="Pre-shipment check" width={560} height={300}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 18, width: 420}}>
            {CHECKS.map((check, i) => {
              const s = spring({frame: frame - 18 - i * 12, fps, config: {damping: 16}});
              return (
                <div
                  key={check}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    opacity: s,
                    transform: `translateX(${(1 - s) * -14}px)`,
                  }}
                >
                  <span style={{fontFamily: FONT_MONO, fontSize: 24, color: COLORS.cyan}}>✓</span>
                  <span style={{fontFamily: FONT_SANS, fontSize: 24, color: COLORS.text}}>{check}</span>
                </div>
              );
            })}
          </div>
        </Panel>
      </Pop>

      <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
        <Pop delay={52}>
          <div style={{fontFamily: FONT_MONO, fontSize: 96, color: COLORS.cyan, lineHeight: 1}}>
            before
          </div>
        </Pop>
        <Pop delay={62}>
          <div style={{fontFamily: FONT_SANS, fontSize: 30, color: COLORS.muted}}>
            anything leaves the factory
          </div>
        </Pop>
        <Pop delay={72}>
          <Chip style={{alignSelf: 'flex-start'}}>photo + measurement report</Chip>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};
