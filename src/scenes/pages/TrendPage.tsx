import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {LineChart} from '../../components/Board';
import {TREND, TREND_LABELS, TREND_NAME} from '../../data/chinaData';

const W = 834;
const H = 196;

const Card: React.FC<{title: string; unit?: string; children: React.ReactNode}> = ({title, unit, children}) => (
  <div
    style={{
      width: 'calc(50% - 9px)',
      border: `1px solid ${COLORS.panelLine}`,
      borderRadius: 8,
      backgroundColor: COLORS.panel,
      padding: '10px 14px 2px',
    }}
  >
    <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 2}}>
      <span style={{fontSize: 16.5, color: COLORS.cyanSoft}}>{title}</span>
      {unit ? <span style={{fontSize: 13, color: COLORS.muted, fontFamily: FONT_MONO}}>{unit}</span> : null}
    </div>
    {children}
  </div>
);

/** 02 单行业景气趋势：一个行业的四条线 */
export const TrendPage: React.FC = () => (
  <PageShell active={2}>
    <div style={{fontSize: 14.5, color: COLORS.muted}}>选择统计行业大类</div>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 8,
        padding: '9px 16px',
        border: `1px solid ${COLORS.panelLine}`,
        borderRadius: 6,
        backgroundColor: COLORS.panel,
      }}
    >
      <span style={{fontSize: 20, color: COLORS.text}}>{TREND_NAME}</span>
      <span style={{fontSize: 16, color: COLORS.muted}}>▾</span>
    </div>

    <div style={{fontSize: 14, color: COLORS.muted, marginTop: 10, lineHeight: 1.5}}>
      当前查看：{TREND_NAME}；景气度每月用滚动窗口横截面计算，利润增长率与工业增加值增长率为统计局公布的当月同比。营收随统计局利润发布逐月更新，为 1–N 月累计值，跨年归零属正常口径。
    </div>

    <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 14}}>
      <Card title="景气度" unit="0–100">
        <LineChart series={[{data: TREND.boom, color: COLORS.cyan, fill: true}]} xLabels={TREND_LABELS} xEvery={6} yMin={0} yMax={100} yTicks={5} width={W} height={H} />
      </Card>
      <Card title="营业收入" unit="亿元 · 1–N 月累计">
        <LineChart series={[{data: TREND.revenue, color: COLORS.blue}]} xLabels={TREND_LABELS} xEvery={6} yMin={0} yMax={160000} yTicks={4} width={W} height={H} />
      </Card>
      <Card title="利润同比增长" unit="%">
        <LineChart series={[{data: TREND.profitYoy, color: COLORS.red}]} xLabels={TREND_LABELS} xEvery={6} yMin={-60} yMax={260} yTicks={4} width={W} height={H} />
      </Card>
      <Card title="增加值同比增长" unit="%">
        <LineChart series={[{data: TREND.valueAdd, color: COLORS.green}]} xLabels={TREND_LABELS} xEvery={6} yMin={0} yMax={24} yTicks={4} width={W} height={H} />
      </Card>
    </div>
  </PageShell>
);
