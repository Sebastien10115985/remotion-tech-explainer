import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TabBar} from './Board';

/** 页面的内容区：顶上一排彩色页签，下面是这一页的主体 */
export const BODY = {top: 146, height: 690};

export const PageShell: React.FC<{active: number; children: React.ReactNode}> = ({active, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 200}, durationInFrames: 18});

  return (
    <div
      style={{
        position: 'absolute',
        top: BODY.top,
        left: 88,
        right: 88,
        height: BODY.height,
        display: 'flex',
        flexDirection: 'column',
        opacity: s,
        transform: `translateY(${(1 - s) * 8}px)`,
      }}
    >
      <TabBar active={active} />
      <div style={{marginTop: 14, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0}}>
        {children}
      </div>
    </div>
  );
};
