import React from 'react';
import {COLORS} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {KpiRow, LineChart} from '../../components/Board';
import {LIQ_FOOT, LIQ_INDEX, LIQ_KPIS, LIQ_LABELS, LIQ_METHOD} from '../../data/chinaData';

/** 08 流动性指数：一行 z 分加权，加 52 周分位带 */
export const LiquidityPage: React.FC = () => (
  <PageShell active={6}>
    <div style={{fontSize: 26, color: COLORS.text, fontWeight: 600}}>流动性指数</div>

    <div style={{marginTop: 10}}>
      <KpiRow items={LIQ_KPIS} big />
    </div>

    <div style={{marginTop: 6}}>
      <LineChart
        series={[
          {data: LIQ_INDEX.data, color: COLORS.blue, width: 2.4},
          {data: LIQ_INDEX.mean, color: COLORS.amber, width: 1.8, dashed: true},
        ]}
        band={{lo: LIQ_INDEX.band.lo, hi: LIQ_INDEX.band.hi, color: COLORS.muted}}
        xLabels={LIQ_LABELS}
        xEvery={3}
        yMin={-0.6}
        yMax={1.0}
        yTicks={4}
        yFmt={(v) => v.toFixed(1)}
        hLines={[{v: 0, color: COLORS.muted, dashed: true}]}
        height={392}
        padL={58}
        width={1700}
      />
    </div>

    <div style={{fontSize: 14, color: COLORS.muted, lineHeight: 1.55, marginTop: 2}}>{LIQ_FOOT}</div>
    <div style={{fontSize: 12.5, color: COLORS.muted, lineHeight: 1.5, marginTop: 6, opacity: 0.86}}>
      {LIQ_METHOD}
    </div>
  </PageShell>
);
