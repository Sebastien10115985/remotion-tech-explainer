import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 全片共用的动效小工具。
 * 约定：所有动画都基于 useCurrentFrame()，每幕 durationInFrames 不同（220–290），
 * 所以入场都控制在 90 帧内完成，剩下的时间留给"看"。
 */

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** 0 → 1 的进场进度：delay 帧后开始、dur 帧内完成 */
export const useIn = (delay = 0, dur = 24, config: object = {damping: 200}): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config, durationInFrames: dur});
};

/** 带过冲的弹跳，用来做"跳一下" */
export const useBounce = (delay = 0, dur = 26): number =>
  useIn(delay, dur, {damping: 8, mass: 0.6, stiffness: 140});

/** 逐项错开：第 i 项延后 i × step 帧 */
export const useStagger = (i: number, delay = 14, step = 4, dur = 22): number => useIn(delay + i * step, dur);

/** 纯线性进度，不需要弹性、也不需要 hook（给循环里用） */
export const lin = (frame: number, start: number, dur: number): number => clamp01((frame - start) / dur);

/** 一段"脉冲"：在 [a, b] 帧之间 0 → 1 → 0，给按钮扭动、高亮之类用 */
export const pulse = (frame: number, a: number, b: number, ramp = 8): number => {
  if (frame <= a || frame >= b) return 0;
  if (frame < a + ramp) return (frame - a) / ramp;
  if (frame > b - ramp) return (b - frame) / ramp;
  return 1;
};

/** 包一层：淡入 + 位移 + 缩放，p 是 0→1 的进度 */
export const Rise: React.FC<{
  p: number;
  dy?: number;
  dx?: number;
  scaleTo?: number;
  fade?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({p, dy = 14, dx = 0, scaleTo = 1, fade = 1.6, children, style}) => {
  const c = clamp01(p);
  return (
    <div
      style={{
        opacity: Math.min(1, c * fade),
        transform: `translate(${(1 - c) * dx}px, ${(1 - c) * dy}px) scale(${1 + (c - 1) * (1 - scaleTo)})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
