import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_SANS} from '../../theme';
import {Chips} from '../../components/Board';
import {OUTRO_CHIPS, OUTRO_FOOT, OUTRO_LINE, OUTRO_PUNCH} from '../../data/chinaData';
import {clamp01, useIn} from '../../components/Anim';

/** 一句话里写了 \n 就换行；每行前后的空格自动忽略 */
const LINES = OUTRO_LINE.split('\n')
  .map((s) => s.trim())
  .filter(Boolean);

/** 第一行是主句（琥珀），后面几行是补白（青），字号一致、整段居中 */
const lineStyle = (i: number): React.CSSProperties => ({
  color: i === 0 ? COLORS.amber : COLORS.cyanSoft,
  fontSize: 66,
  letterSpacing: 0,
  marginTop: i === 0 ? 0 : 10,
  lineHeight: 1.22,
  textAlign: 'center',
});

/** 一行字：从下往上浮 + 字距收紧，像被"写"出来 */
const OutroLine: React.FC<{i: number; text: string}> = ({i, text}) => {
  const p = clamp01(useIn(14 + i * 26, 30, {damping: 200}));
  const spread = interpolate(p, [0, 1], [10, 0]);
  return (
    <div
      style={{
        ...lineStyle(i),
        letterSpacing: spread,
        opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * 26}px)`,
      }}
    >
      {text}
    </div>
  );
};

/** 15 结语：一句话 + 三个数字（纵向居中；本页没有字幕，直接把整块放低一点） */
export const OutroPage: React.FC = () => {
  const frame = useCurrentFrame();
  const boxIn = clamp01(useIn(0, 26, {damping: 200}));
  const score = clamp01(useIn(96, 40, {damping: 200}));
  const punchIn = clamp01(useIn(126, 28, {damping: 200}));
  const footIn = clamp01(useIn(190, 24));
  const lineW = interpolate(score, [0, 1], [0, 100]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 146,
        left: 88,
        right: 88,
        height: 900,
        fontFamily: FONT_SANS,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      <div
        style={{
          border: `1px solid ${COLORS.panelLine}`,
          borderRadius: 10,
          backgroundColor: COLORS.panel,
          padding: '48px 54px 54px',
          opacity: boxIn,
          transform: `translateY(${(1 - boxIn) * 18}px)`,
          boxShadow: `0 0 ${20 + 10 * Math.sin(frame / 14)}px rgba(79,209,197,0.08)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.cyanDim,
            letterSpacing: 6,
            marginBottom: 22,
          }}
        >
          A股熊了
        </div>

        <div>
          {LINES.map((ln, i) => (
            <OutroLine key={ln} i={i} text={ln} />
          ))}
        </div>

        {/* 主句下面一条从中间长出来的琥珀色细线，把"等"这个动作收住 */}
        <div
          style={{
            height: 2,
            margin: '26px auto 0',
            width: `${lineW}%`,
            maxWidth: 720,
            background: `linear-gradient(90deg, transparent, ${COLORS.amber}99, transparent)`,
          }}
        />

        {/* 一句"所以"：把上面的情绪落到交易上 */}
        <div
          style={{
            marginTop: 24,
            textAlign: 'center',
            fontSize: 34,
            lineHeight: 1.5,
            letterSpacing: 1,
            color: COLORS.punch,
            opacity: punchIn,
            transform: `translateY(${(1 - punchIn) * 14}px)`,
          }}
        >
          {OUTRO_PUNCH}
        </div>

        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
          <Chips items={OUTRO_CHIPS} size={22} delay={150} />
        </div>
      </div>

      <div
        style={{
          fontSize: 15,
          color: COLORS.muted,
          lineHeight: 1.6,
          opacity: footIn,
        }}
      >
        {OUTRO_FOOT}
      </div>
    </div>
  );
};
