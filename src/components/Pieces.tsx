import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_MONO} from '../theme';

/** 圆角标签（Kubernetes Pod ( 1 : 1 ) 那种） */
export const Chip: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({
  children,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT_MONO,
      fontSize: 22,
      color: COLORS.cyanSoft,
      border: `1px solid ${COLORS.cyan}66`,
      borderRadius: 8,
      padding: '8px 18px',
      backgroundColor: COLORS.bg,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);

/** 带标签的圆角容器，内容居中 */
export const Panel: React.FC<{
  label?: string;
  width: number;
  height: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({label, width, height, children, style}) => (
  <div style={{position: 'relative', width, height, ...style}}>
    {label ? (
      <Chip
        style={{
          position: 'absolute',
          top: -18,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
        }}
      >
        {label}
      </Chip>
    ) : null}
    <div
      style={{
        width,
        height,
        border: `1.5px solid ${COLORS.cyan}8C`,
        borderRadius: 16,
        backgroundColor: 'rgba(79,209,197,0.045)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  </div>
);

/** 弹出动画包装：给任意元素加一个轻微的 spring 入场 */
export const Pop: React.FC<{
  delay?: number;
  from?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay = 0, from = 0.9, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 14, mass: 0.7}});
  return (
    <div
      style={{
        opacity: s,
        transform: `scale(${from + (1 - from) * s})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
