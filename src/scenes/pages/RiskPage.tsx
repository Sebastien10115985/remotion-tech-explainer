import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Gauge, KpiRow, Note} from '../../components/Board';
import {BULL_BEAR, BULL_NOTE, GAUGE_NOTE, GAUGE_ZONES} from '../../data/chinaData';

/** 五个宽基指数的广度明细：都还没站上 60 日均线，所以广度 0% */
const INDICES = ['上证 50', '沪深 300', '中证 500', '创业板指', '科创 50'];

const BreadthRow: React.FC = () => (
  <div style={{display: 'flex', gap: 12, marginTop: 8}}>
    {INDICES.map((name) => (
      <div
        key={name}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: `1px solid ${COLORS.panelLine}`,
          borderRadius: 6,
          backgroundColor: COLORS.panel,
          padding: '9px 14px',
          fontSize: 15.5,
        }}
      >
        <span style={{color: COLORS.text}}>{name}</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 14, color: COLORS.green}}>60 日均线下方</span>
      </div>
    ))}
  </div>
);

/** 10 牛熊估算：综合分 + 状态 + 卡尺 + 广度明细 */
export const RiskPage: React.FC = () => (
  <PageShell active={0}>
    <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
      <div style={{fontSize: 26, color: COLORS.text, fontWeight: 600}}>A 股牛熊估算</div>
      <div style={{fontFamily: FONT_MONO, fontSize: 14, color: COLORS.muted}}>
        数据截至 {BULL_BEAR.asOf} · 五个宽基指数 · 三条均线因子
      </div>
    </div>

    <div style={{marginTop: 14}}>
      <KpiRow
        big
        items={[
          {label: '综合分', value: BULL_BEAR.score.toFixed(1), color: COLORS.red},
          {label: '状态', value: BULL_BEAR.state, color: COLORS.red},
          {label: '广度', value: BULL_BEAR.breadth, note: '站上 60 日均线的指数占比'},
          {label: '大盘价值', value: BULL_BEAR.value.toFixed(1), color: COLORS.red},
          {label: '成长', value: BULL_BEAR.growth.toFixed(1), color: COLORS.red},
        ]}
      />
    </div>

    <div style={{fontSize: 13.5, color: COLORS.muted, marginTop: 12, lineHeight: 1.5}}>{BULL_NOTE}</div>

    <div style={{marginTop: 12}}>
      <Gauge value={BULL_BEAR.score} zones={GAUGE_ZONES} width={1640} height={196} />
    </div>

    <div style={{fontSize: 13.5, color: COLORS.muted, marginTop: -8, marginBottom: 4}}>{GAUGE_NOTE}</div>

    <div style={{fontSize: 14, color: COLORS.muted, marginTop: 8}}>广度明细：五个宽基指数相对 60 日均线的位置</div>
    <BreadthRow />

    <div style={{marginTop: 14}}>
      <Note size={14.5} color={COLORS.red}>
        股市风险大，投资需谨慎：本页只是量化信号，不构成任何投资建议。状态按交易日更新，输入是五个宽基指数的日线与 1250 日滚动分位。
      </Note>
    </div>
  </PageShell>
);
