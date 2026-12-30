import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Btn, Col, KpiRow, Note, SectionTitle, Table, num} from '../../components/Board';
import {YANG_FILTERS, YANG_KPIS, YANG_ROWS, YANG_STRONG} from '../../data/chinaData';

const COLS: Col[] = [
  {label: '证券代码', w: 116, mono: true},
  {label: '公司名称', w: 128},
  {label: '三级行业', w: 168},
  {label: '模型', w: 250, dim: true},
  {label: '综合得分', w: 96, align: 'r', mono: true},
  {label: '近 15 日收阳占比', w: 196},
  {label: '近 10 日阴阳成交额比', w: 176, align: 'r', mono: true},
  {label: '近 3 日较前 3 日放量', w: 168, align: 'r', mono: true},
];

const Ratio: React.FC<{v: number}> = ({v}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <div style={{width: 86, height: 8, borderRadius: 999, backgroundColor: 'rgba(79,209,197,0.14)'}}>
      <div style={{width: `${Math.min(100, (v / 100) * 100)}%`, height: 8, borderRadius: 999, backgroundColor: COLORS.red}} />
    </div>
    <span style={{fontFamily: FONT_MONO, fontSize: 16, color: COLORS.red}}>{v.toFixed(1)}%</span>
  </div>
);

/** 06 收阳观察：从观察库里再筛一道量价 */
export const YangPage: React.FC = () => (
  <PageShell active={1}>
    <Note size={14.5} color={COLORS.red}>
      {YANG_FILTERS}
    </Note>

    <div style={{display: 'flex', alignItems: 'flex-end', gap: 30, marginTop: 12}}>
      <div style={{flex: 1}}>
        <KpiRow items={YANG_KPIS} />
      </div>
      <Btn>收阳放量观察</Btn>
    </div>

    <div style={{marginTop: 14}}>
      <SectionTitle title="2026-12-28 的收阳放量标的" right="近 40 日未创 250 日新低 · 收阳占比 > 55%" />
    </div>

    <div style={{marginTop: 6}}>
      <Table
        cols={COLS}
        rowH={40}
        headH={32}
        enter={{delay: 30, step: 6}}
        rows={YANG_ROWS.map((r) => [
          r.code,
          <span style={{fontSize: 16.5}}>{r.name}</span>,
          r.ind,
          r.model,
          num(r.score, 2),
          <Ratio v={r.ratio} />,
          num(r.amt, 2),
          num(r.vol, 2),
        ])}
      />
    </div>

    <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14}}>
      <div style={{fontSize: 15, color: COLORS.muted, whiteSpace: 'nowrap'}}>
        收阳观察：近 15 日收阳占比 &gt; 70%
      </div>
      {YANG_STRONG.map((s) => (
        <div
          key={s.code}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            border: `1px solid ${COLORS.red}55`,
            backgroundColor: `${COLORS.red}12`,
            borderRadius: 6,
            padding: '7px 14px',
            fontSize: 16,
          }}
        >
          <span style={{color: COLORS.text}}>{s.name}</span>
          <span style={{fontFamily: FONT_MONO, color: COLORS.muted, fontSize: 14}}>{s.code}</span>
          <span style={{fontFamily: FONT_MONO, color: COLORS.red}}>收阳 {s.days} 天</span>
          <span style={{fontFamily: FONT_MONO, color: COLORS.cyanSoft}}>{s.score.toFixed(2)}</span>
        </div>
      ))}
      <div style={{fontSize: 13.5, color: COLORS.muted}}>
        成交额代理 = 收盘价 × 成交量；仅为形态筛选，不构成买卖建议。
      </div>
    </div>
  </PageShell>
);
