import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {KpiRow, LineChart, SectionTitle} from '../../components/Board';
import {FUTURES, FUT_LABELS} from '../../data/chinaData';

const dev = ((FUTURES.last - FUTURES.maLast) / FUTURES.maLast) * 100;

/** 13 沪深 300 股指期货：日 K 与 60 日均线 */
export const FuturesPage: React.FC = () => (
  <PageShell active={0}>
    <SectionTitle title="沪深 300 股指期货 · 日 K 与 60 日均线" right="数据源：中金所官网 · 周频取样显示" />

    <div style={{marginTop: 4}}>
      <LineChart
        series={[
          {data: FUTURES.close, color: COLORS.blue, width: 2, fill: true},
          {data: FUTURES.ma, color: COLORS.amber, width: 2.4},
        ]}
        xLabels={FUT_LABELS}
        xEvery={12}
        yMin={3400}
        yMax={4400}
        yTicks={4}
        yFmt={(v) => v.toFixed(0)}
        height={432}
        width={1700}
        padL={58}
      />
    </div>

    <div style={{marginTop: 4}}>
      <KpiRow
        items={[
          {label: '最新收盘', value: FUTURES.last.toLocaleString('en-US'), color: COLORS.text},
          {label: '60 日均线', value: FUTURES.maLast.toLocaleString('en-US'), color: COLORS.amber},
          {label: '偏离均线', value: `${dev.toFixed(2)}%`, color: COLORS.green},
          {label: '均线方向', value: '向下', color: COLORS.green},
        ]}
      />
    </div>

    <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 14}}>
        <div style={{width: 20, height: 3, backgroundColor: COLORS.blue}} />
        <span style={{color: COLORS.muted}}>收盘价</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 14}}>
        <div style={{width: 20, height: 3, backgroundColor: COLORS.amber}} />
        <span style={{color: COLORS.muted}}>60 日均线</span>
      </div>
      <div style={{flex: 1}} />
      <div style={{fontFamily: FONT_MONO, fontSize: 13, color: COLORS.muted}}>
        收盘在均线下方且均线向下，等于趋势没转
      </div>
    </div>
  </PageShell>
);
