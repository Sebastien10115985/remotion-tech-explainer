import React from 'react';
import {COLORS} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {BarLine, LineChart, SectionTitle} from '../../components/Board';
import {CGB10Y, CGB_LABELS, MARGIN, MARGIN_LABELS} from '../../data/chinaData';

/** 09 两融余额与十年期国债：短端杠杆、长端无风险利率 */
export const FundingPage: React.FC = () => (
  <PageShell active={6}>
    <SectionTitle title="两融余额与同比" right="蓝色柱＝两融余额（万亿元，左轴）· 红线＝同比（%，右轴）" />
    <div style={{marginTop: 2}}>
      <BarLine
        bars={MARGIN.bars}
        line={MARGIN.line}
        xLabels={MARGIN_LABELS}
        xEvery={4}
        barMin={0}
        barMax={3.2}
        lineMin={-20}
        lineMax={100}
        barLabel="两融余额（万亿元）"
        lineLabel="同比 %"
        height={252}
        width={1700}
      />
    </div>
    <div style={{fontSize: 13, color: COLORS.muted, marginTop: 0}}>
      同比由余额相对 52 周前派生；余额本身与同比都参与短端合成，越高越宽松。
    </div>

    <div style={{marginTop: 12}}>
      <SectionTitle title="十年期国债收益率" right="红线＝1.5% 关口" />
      <LineChart
        series={[{data: CGB10Y.data, color: COLORS.blue, width: 2.2}]}
        xLabels={CGB_LABELS}
        xEvery={4}
        yMin={1.0}
        yMax={2.6}
        yTicks={4}
        yFmt={(v) => v.toFixed(1)}
        hLines={[{v: CGB10Y.ref, color: COLORS.red, label: '1.5%', dashed: false}]}
        height={232}
        width={1700}
        padL={52}
      />
    </div>
    <div style={{fontSize: 13, color: COLORS.muted}}>
      长端利率下行说明无风险收益率在压低；配合信用增速看，才是宽松还是避险。
    </div>
  </PageShell>
);
