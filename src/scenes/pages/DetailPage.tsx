import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Col, KpiRow, SectionTitle, SubTabs, Table, num} from '../../components/Board';
import {CHIP_COMPANIES, CHIP_HEAD, CHIP_KPIS, CHIP_SUB, DETAIL_TABS} from '../../data/chinaData';
import {pulse} from '../../components/Anim';

const COLS: Col[] = [
  {label: '排名', w: 54, align: 'c', mono: true},
  {label: '证券代码', w: 118, mono: true},
  {label: '公司名称', w: 132},
  {label: '市值（亿元）', w: 132, align: 'r', mono: true},
  {label: '营收（千万元）', w: 136, align: 'r', mono: true},
  {label: '净利润（千万元）', w: 146, align: 'r', mono: true},
  {label: '营收增长率(%)', w: 118, align: 'r', mono: true},
  {label: '利润增长率(%)', w: 124, align: 'r', mono: true},
  {label: '毛利率(%)', w: 100, align: 'r', mono: true},
  {label: '综合得分', w: 104, align: 'r', mono: true},
  {label: '上市日期', w: 116, align: 'c', mono: true},
];

/** 「刷新最新财报」：第 34–104 帧扭一下、红变琥珀，再变回红 */
const RefreshBtn: React.FC = () => {
  const frame = useCurrentFrame();
  const t = pulse(frame, 34, 104, 12);
  const rotate = t * Math.sin((frame - 34) / 2.1) * 5.5;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        transform: `rotate(${rotate}deg) scale(${1 + 0.05 * t})`,
        transformOrigin: '50% 50%',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -5,
          borderRadius: 8,
          border: '1px solid #F2A93B',
          opacity: t * 0.55,
        }}
      />
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '11px 24px',
          borderRadius: 5,
          backgroundColor: '#CF4B41',
          fontSize: 17,
          fontWeight: 600,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          boxShadow: `0 6px 18px rgba(207,75,65,${0.28 + 0.35 * t})`,
        }}
      >
        <div style={{position: 'absolute', inset: 0, backgroundColor: '#F2A93B', opacity: t}} />
        <span style={{position: 'relative', display: 'inline-grid'}}>
          <span style={{gridArea: '1 / 1', color: '#FFF3F1', opacity: 1 - t}}>刷新最新财报</span>
          <span style={{gridArea: '1 / 1', color: '#2A1603', opacity: t}}>刷新最新财报</span>
        </span>
      </div>
    </div>
  );
};

/** 03 行业详情 · 电子通信：一个大类拆成三级行业，再落到公司排名 */
export const DetailPage: React.FC = () => (
  <PageShell active={3}>
    <SubTabs items={DETAIL_TABS} active={0} />

    <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 14}}>
      <div style={{flex: 1, fontSize: 19, color: COLORS.text, lineHeight: 1.4}}>
        <span style={{color: COLORS.muted, fontSize: 15}}>对应统计局大类　</span>
        {CHIP_HEAD}
      </div>
      <RefreshBtn />
    </div>

    <div style={{marginTop: 14}}>
      <KpiRow items={CHIP_KPIS} big />
    </div>

    <div style={{marginTop: 16}}>
      <SectionTitle title="重点子行业（已预拉取财报）" right={CHIP_SUB} />
    </div>

    <div style={{marginTop: 8}}>
      <Table
        cols={COLS}
        rowH={38}
        headH={34}
        rows={CHIP_COMPANIES.map((c) => [
          c.rank,
          c.code,
          <span style={{fontSize: 17}}>{c.name}</span>,
          num(c.mcap, 2),
          num(c.rev, 2),
          num(c.np, 2),
          <span style={{color: COLORS.red}}>{num(c.revYoy, 2)}</span>,
          <span style={{color: COLORS.red}}>{num(c.npYoy, 2)}</span>,
          num(c.gross, 2),
          <span style={{color: c.score >= 90 ? COLORS.amber : COLORS.cyanSoft}}>{num(c.score, 2)}</span>,
          c.ipo,
        ])}
      />
    </div>
  </PageShell>
);
