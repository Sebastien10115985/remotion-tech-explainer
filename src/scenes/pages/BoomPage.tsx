import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Btn, Col, KpiRow, Note, Spark, Table, num, signed} from '../../components/Board';
import {BOOM_KPIS, BOOM_NOTE, BOOM_ROWS} from '../../data/chinaData';

const COLS: Col[] = [
  {label: '统计行业大类', w: 322},
  {label: '景气度', w: 84, align: 'r', mono: true},
  {label: '景气趋势', w: 100},
  {label: '营业收入（亿元）', w: 142, align: 'r', mono: true},
  {label: '营收趋势', w: 100},
  {label: '营收增长率', w: 104, align: 'r', mono: true},
  {label: '利润增长率', w: 104, align: 'r', mono: true},
  {label: '利润趋势', w: 100},
  {label: '增加值增长', w: 104, align: 'r', mono: true},
  {label: '增加值趋势', w: 100},
  {label: '利润动量', w: 96, align: 'r', mono: true},
  {label: '有效月数', w: 92, align: 'r', mono: true},
  {label: '最新月份', w: 108, align: 'c', mono: true},
];

/** 把一条序列错位一下，得到另一条“相关但不同形”的迷你曲线 */
const alt = (a: number[], k: number) => a.map((_, i) => a[(i + k) % a.length]);

/** 01 行业景气度：统计局 15 个大类的景气表 */
export const BoomPage: React.FC = () => (
  <PageShell active={2}>
    <Note size={16}>{BOOM_NOTE}</Note>

    <div style={{display: 'flex', alignItems: 'flex-end', gap: 30, marginTop: 12}}>
      <div style={{flex: 1}}>
        <KpiRow items={BOOM_KPIS} />
      </div>
      <Btn>从国家统计局更新月度景气数据</Btn>
    </div>

    <div style={{marginTop: 16}}>
      <Table
        cols={COLS}
        rowH={64}
        headH={40}
        rows={BOOM_ROWS.map((r) => [
          <div>
            <div style={{fontSize: 18, color: COLORS.text}}>{r.name}</div>
            {r.note ? (
              <div style={{fontSize: 13, color: COLORS.muted, marginTop: 2}}>{r.note}</div>
            ) : null}
          </div>,
          <span
            style={{
              fontSize: 19,
              color: r.boom >= 85 ? COLORS.red : r.boom >= 70 ? COLORS.amber : COLORS.muted,
            }}
          >
            {r.boom.toFixed(1)}
          </span>,
          <Spark data={r.spark} color={COLORS.red} />,
          num(r.rev, 1),
          <Spark data={r.revSpark} color={COLORS.red} />,
          signed(r.revYoy),
          signed(r.profitYoy),
          <Spark data={alt(r.spark, 7)} color={COLORS.red} />,
          signed(r.va),
          <Spark data={alt(r.revSpark, 5)} color={COLORS.green} />,
          <span style={{color: r.mom >= 0 ? COLORS.red : COLORS.green}}>{`${r.mom >= 0 ? '+' : ''}${r.mom.toFixed(2)}`}</span>,
          r.months,
          r.latest,
        ])}
      />
    </div>
  </PageShell>
);
