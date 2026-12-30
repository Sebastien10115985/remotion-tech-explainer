import React from 'react';
import {COLORS} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Col, KpiRow, Note, SectionTitle, Table, num} from '../../components/Board';
import {WATCH_KPIS, WATCH_NOTE, WATCH_ROWS} from '../../data/chinaData';

const COLS: Col[] = [
  {label: '三级行业', w: 150},
  {label: '证券代码', w: 112, mono: true},
  {label: '公司名称', w: 122},
  {label: '模型', w: 232, dim: true},
  {label: '排名', w: 54, align: 'c', mono: true},
  {label: '综合得分', w: 92, align: 'r', mono: true},
  {label: '数据完整度', w: 100, align: 'r', mono: true},
  {label: '市值（亿元）', w: 118, align: 'r', mono: true},
  {label: '营收（千万元）', w: 126, align: 'r', mono: true},
  {label: '净利润（千万元）', w: 138, align: 'r', mono: true},
  {label: '营收增长率', w: 104, align: 'r', mono: true},
  {label: '利润增长率', w: 104, align: 'r', mono: true},
  {label: '毛利率', w: 82, align: 'r', mono: true},
];

const Filter: React.FC<{label: string; value: string; w: number}> = ({label, value, w}) => (
  <div style={{width: w}}>
    <div style={{fontSize: 13.5, color: COLORS.muted, marginBottom: 5}}>{label}</div>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: `1px solid ${COLORS.panelLine}`,
        borderRadius: 5,
        backgroundColor: COLORS.panel,
        padding: '7px 12px',
        fontSize: 15.5,
        color: COLORS.text,
      }}
    >
      <span>{value}</span>
      <span style={{color: COLORS.muted, fontSize: 13}}>▾</span>
    </div>
  </div>
);

/** 04 观察库：37 个行业、217 家入池 */
export const WatchPage: React.FC = () => (
  <PageShell active={1}>
    <Note size={16} color={COLORS.blue}>
      {WATCH_NOTE}
    </Note>

    <div style={{marginTop: 14}}>
      <KpiRow items={WATCH_KPIS} big />
    </div>

    <div style={{display: 'flex', gap: 26, marginTop: 14}}>
      <Filter label="筛选行业" value="全部三级行业" w={380} />
      <Filter label="排序依据（从高到低）" value="综合得分" w={300} />
      <div style={{flex: 1}} />
      <div style={{alignSelf: 'flex-end', fontSize: 13.5, color: COLORS.muted, paddingBottom: 6}}>
        单位：市值亿元，营收与净利润千万元，增长率与毛利率为百分比
      </div>
    </div>

    <div style={{marginTop: 10}}>
      <SectionTitle title="观察库（综合得分 > 60）" right="共 217 家 · 本章展示前 10" />
    </div>

    <div style={{marginTop: 6}}>
      <Table
        cols={COLS}
        rowH={35}
        headH={32}
        rows={WATCH_ROWS.map((r) => [
          r.ind,
          r.code,
          <span style={{fontSize: 16.5}}>{r.name}</span>,
          r.model,
          r.rank,
          <span style={{color: r.score >= 90 ? COLORS.amber : COLORS.cyanSoft}}>{num(r.score, 2)}</span>,
          r.cover,
          num(r.mcap, 1),
          num(r.rev, 2),
          num(r.np, 2),
          <span style={{color: r.revYoy >= 0 ? COLORS.red : COLORS.green}}>{num(r.revYoy, 1)}</span>,
          <span style={{color: r.npYoy >= 0 ? COLORS.red : COLORS.green}}>{num(r.npYoy, 1)}</span>,
          num(r.gross, 1),
        ])}
      />
    </div>
  </PageShell>
);
