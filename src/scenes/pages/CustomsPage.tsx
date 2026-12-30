import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Btn, MultiLine, Note} from '../../components/Board';
import {CUSTOMS_FOOT, CUSTOMS_LABELS, CUSTOMS_NOTE, CUSTOMS_SERIES} from '../../data/chinaData';
import {clamp01, lin, useIn} from '../../components/Anim';

/** 07 海关数据：20 项重点出口商品的累计同比，把集成电路单独拎出来 */
export const CustomsPage: React.FC = () => {
  const frame = useCurrentFrame();
  /* 曲线画到末端（第 74 帧左右）之后，右上角的数字才跟着数上去 */
  const counted = clamp01(lin(frame, 40, 52));
  const value = Math.round(104 * counted);
  const glow = clamp01(useIn(94, 22, {damping: 200}));

  return (
    <PageShell active={4}>
      <Note size={14.5} color={COLORS.blue}>
        {CUSTOMS_NOTE}
      </Note>

      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12}}>
        <Btn>从海关总署更新</Btn>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
          <span style={{fontSize: 14, color: COLORS.muted}}>集成电路 累计同比</span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 40,
              color: COLORS.red,
              lineHeight: 1,
              textShadow: `0 0 ${8 + 16 * glow}px rgba(207,75,65,${0.25 + 0.45 * glow})`,
            }}
          >
            +{value}%
          </span>
          <span style={{fontSize: 13.5, color: COLORS.muted}}>2026-10</span>
        </div>
      </div>

      <div style={{marginTop: 8}}>
        <div style={{fontSize: 13.5, color: COLORS.muted, fontFamily: FONT_MONO, marginBottom: 2}}>
          累计金额同比 %
        </div>
        <MultiLine
          series={CUSTOMS_SERIES}
          xLabels={CUSTOMS_LABELS}
          xEvery={4}
          yMin={-60}
          yMax={140}
          height={396}
          width={1500}
          legendW={200}
          focus="集成电路"
          revealDelay={16}
          revealDur={54}
        />
      </div>

      <div style={{fontSize: 13.5, color: COLORS.muted, marginTop: 4, lineHeight: 1.5}}>{CUSTOMS_FOOT}</div>
    </PageShell>
  );
};
