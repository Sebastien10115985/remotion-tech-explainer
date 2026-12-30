import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS, LAYOUT, alpha} from '../theme';

/** 外框只关心这几件事，具体哪套内容都能复用 */
export type FrameScene = {
  no: string;
  title: string;
  url: string;
  caption: string;
};

/**
 * 每一幕共用的外框：背景网格 + 左上标题 + 右上 URL 胶囊 + 分隔线 + 底部烧录字幕。
 * 换场景只换 children，外框不动，这也是这类片子看起来“成套”的原因。
 */
export const SceneFrame: React.FC<{
  scene: FrameScene;
  children: React.ReactNode;
}> = ({scene, children}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  /* 标题是中文时用中文字体、放宽字距，不再用等宽英文字体 */
  const cjkTitle = /[\u4e00-\u9fff]/.test(scene.title);

  const headIn = spring({frame, fps, config: {damping: 200}, durationInFrames: 22});
  const capIn = spring({
    frame: frame - 26,
    fps,
    config: {damping: 200},
    durationInFrames: 24,
  });
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, fontFamily: FONT_SANS}}>
      {/* 网格底纹 */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLORS.line}33 1px, transparent 1px), linear-gradient(90deg, ${COLORS.line}33 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          opacity: 0.55,
        }}
      />
      {/* 上下压暗，让中间内容更聚焦 */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${COLORS.bg} 0%, ${alpha(COLORS.bg, 0)} 32%, ${alpha(COLORS.bgBottom, 0)} 58%, ${COLORS.bgBottom} 100%)`,
        }}
      />

      {/* 左上：编号 · 标题 */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.headerY,
          left: LAYOUT.padX,
          right: LAYOUT.padX,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * -12}px)`,
        }}
      >
        <div
          style={{
            fontFamily: cjkTitle ? FONT_SANS : FONT_MONO,
            fontSize: cjkTitle ? 31 : 30,
            fontWeight: cjkTitle ? 600 : 400,
            letterSpacing: cjkTitle ? 2.5 : 1,
            color: COLORS.cyanSoft,
          }}
        >
          <span style={{color: COLORS.cyan}}>{scene.no}</span>
          <span style={{color: COLORS.cyanDim}}> · </span>
          {scene.title}
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 21,
            color: COLORS.cyanSoft,
            border: `1px solid ${COLORS.cyan}66`,
            borderRadius: 999,
            padding: '11px 24px',
            backgroundColor: 'rgba(79,209,197,0.05)',
          }}
        >
          {scene.url}
        </div>
      </div>

      {/* 分隔线 + 本幕进度 */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.ruleY,
          left: LAYOUT.padX,
          right: LAYOUT.padX,
          height: 1,
          backgroundColor: COLORS.line,
        }}
      >
        <div
          style={{
            height: 1,
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.cyanDim})`,
            opacity: 0.75,
          }}
        />
      </div>

      {/* 场景主体 */}
      <AbsoluteFill style={{paddingBottom: 240}}>{children}</AbsoluteFill>

      {/* 烧录字幕：caption 留空就不画框，交给画面自己的动画 */}
      {scene.caption.trim() ? (
      <div
        style={{
          position: 'absolute',
          bottom: 74,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: capIn,
          transform: `translateY(${(1 - capIn) * 16}px)`,
        }}
      >
        <div
          style={{
            maxWidth: 1340,
            padding: '26px 40px',
            borderRadius: 14,
            backgroundColor: COLORS.captionBg,
            border: `1px solid ${alpha(COLORS.cyan, 0.32)}`,
            boxShadow: `0 10px 26px ${alpha(COLORS.text, 0.08)}`,
            color: COLORS.text,
            fontSize: 36,
            lineHeight: 1.55,
            letterSpacing: 0.5,
            textAlign: 'center',
            whiteSpace: 'pre-line', // caption 里敲 {`\n`} 就能手动断行，自动折行也照常
          }}
        >
          {scene.caption}
        </div>
      </div>
      ) : null}
    </AbsoluteFill>
  );
};
