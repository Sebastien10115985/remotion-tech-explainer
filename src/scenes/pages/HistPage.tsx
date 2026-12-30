import React from 'react';
import {COLORS} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {LineChart, SectionTitle} from '../../components/Board';
import {HIST_LABELS, HIST_SCORE} from '../../data/chinaData';

/** 12 历史综合分：七年一条线，看牛熊怎么切换 */
export const HistPage: React.FC = () => (
  <PageShell active={0}>
    <SectionTitle title="历史综合分曲线" right="2020-01 → 2026-12 · 月度收盘" />

    <div style={{marginTop: 4}}>
      <LineChart
        series={[{data: HIST_SCORE, color: COLORS.blue, width: 2.2}]}
        xLabels={HIST_LABELS}
        xEvery={6}
        yMin={-100}
        yMax={100}
        yTicks={4}
        yFmt={(v) => v.toFixed(0)}
        hLines={[
          {v: 70, color: COLORS.red, label: '70 · 牛市线', dashed: true},
          {v: 0, color: COLORS.muted, dashed: true},
          {v: -30, color: COLORS.green, label: '-30 · 熊市线', dashed: true},
        ]}
        height={440}
        width={1700}
        padL={56}
      />
    </div>

    <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 2}}>
      {[
        {k: '熊市', v: '≤ -30', c: COLORS.green},
        {k: '震荡市', v: '-30 … 70', c: COLORS.muted},
        {k: '牛市', v: '≥ 70', c: COLORS.red},
      ].map((x) => (
        <div key={x.k} style={{display: 'flex', alignItems: 'center', gap: 9, fontSize: 15}}>
          <div style={{width: 9, height: 9, borderRadius: 999, backgroundColor: x.c}} />
          <span style={{color: COLORS.text}}>{x.k}</span>
          <span style={{color: COLORS.muted, fontSize: 13.5}}>{x.v}</span>
        </div>
      ))}
      <div style={{flex: 1}} />
      <div style={{fontSize: 13.5, color: COLORS.muted, maxWidth: 760, lineHeight: 1.5, textAlign: 'right'}}>
        2026 年的曲线从 100 附近一路掉到 -47：不是单月跳变，是广度先掉、再压住置信度。
      </div>
    </div>
  </PageShell>
);
