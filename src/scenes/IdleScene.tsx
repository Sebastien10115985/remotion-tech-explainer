import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_MONO} from '../theme';
import {Chip, Panel, Pop} from '../components/Pieces';

/** 场景 02：Pod 大部分时间在空转 */
export const IdleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bar = spring({frame: frame - 18, fps, config: {damping: 200}, durationInFrames: 40});
  const idleW = 960;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 64,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 90}}>
        <Pop delay={4}>
          <Panel label="Worker Pod" width={380} height={220}>
            <div style={{fontFamily: FONT_MONO, fontSize: 72, color: COLORS.cyanDim}}>zzz</div>
          </Panel>
        </Pop>

        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 26, color: COLORS.muted}}>CPU 占用</div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 96,
              color: COLORS.cyan,
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {Math.round(interpolate(bar, [0, 1], [0, 99]))}%
          </div>
        </div>
      </div>

      {/* 时间轴：几乎全是等待 */}
      <div style={{width: idleW, display: 'flex', flexDirection: 'column', gap: 14}}>
        <div style={{display: 'flex', height: 20, borderRadius: 10, overflow: 'hidden'}}>
          <div
            style={{
              width: `${bar * 99}%`,
              backgroundColor: COLORS.cyanDim,
            }}
          />
          <div style={{width: `${bar * 1}%`, backgroundColor: COLORS.cyan}} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONT_MONO,
            fontSize: 20,
            color: COLORS.muted,
            opacity: bar,
          }}
        >
          <span>waiting for model / tool / human</span>
          <span style={{color: COLORS.cyanSoft}}>running</span>
        </div>
      </div>

      <div style={{display: 'flex', gap: 20}}>
        <Pop delay={40}>
          <Chip>等模型</Chip>
        </Pop>
        <Pop delay={48}>
          <Chip>等工具</Chip>
        </Pop>
        <Pop delay={56}>
          <Chip>等人</Chip>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};
