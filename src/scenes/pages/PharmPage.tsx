import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {Col, SectionTitle, SubTabs, Table, num} from '../../components/Board';
import {DETAIL_TABS, PHARM_COMPANIES, PHARM_HEAD, PHARM_SUBS} from '../../data/chinaData';

/** 左边两张表的宽度统一，右栏留一块口径说明 */
const LEFT_W = 1308;

const SUB_COLS: Col[] = [
  {label: '三级行业 ID', w: 118, mono: true},
  {label: '三级行业', w: 300},
  {label: '二级行业', w: 320},
  {label: '一级行业', w: 320},
  {label: '成分公司数', w: 250, align: 'r', mono: true},
];

const CO_COLS: Col[] = [
  {label: '三级行业 ID', w: 98, mono: true, dim: true},
  {label: '三级行业', w: 130},
  {label: '证券代码', w: 110, mono: true},
  {label: '公司名称', w: 118},
  {label: '综合得分', w: 96, align: 'r', mono: true},
  {label: '市值（亿元）', w: 102, align: 'r', mono: true},
  {label: '营收（千万元）', w: 110, align: 'r', mono: true},
  {label: '净利润（千万元）', w: 130, align: 'r', mono: true},
  {label: '营收增长率', w: 100, align: 'r', mono: true},
  {label: '利润增长率', w: 100, align: 'r', mono: true},
  {label: '毛利率', w: 78, align: 'r', mono: true},
  {label: '海外营收占比', w: 136, align: 'r', mono: true},
];

const Panel: React.FC<{title: string; rows: [string, string][]}> = ({title, rows}) => (
  <div
    style={{
      border: `1px solid ${COLORS.panelLine}`,
      borderRadius: 8,
      backgroundColor: COLORS.panel,
      padding: '14px 18px 16px',
    }}
  >
    <div style={{fontSize: 17, color: COLORS.cyanSoft, fontWeight: 600, marginBottom: 10}}>{title}</div>
    {rows.map(([k, v]) => (
      <div key={k} style={{display: 'flex', gap: 10, fontSize: 14.5, lineHeight: 1.5, marginBottom: 7}}>
        <span style={{color: COLORS.muted, width: 74, flexShrink: 0}}>{k}</span>
        <span style={{color: COLORS.text, flex: 1}}>{v}</span>
      </div>
    ))}
  </div>
);

/** 05 行业详情 · 创新药：先看三级行业，再看公司 */
export const PharmPage: React.FC = () => (
  <PageShell active={3}>
    <SubTabs items={DETAIL_TABS} active={1} />

    <div style={{fontSize: 19, color: COLORS.text, marginTop: 12}}>
      <span style={{color: COLORS.muted, fontSize: 15}}>对应统计局大类　</span>
      {PHARM_HEAD}
    </div>

    <div style={{display: 'flex', gap: 38, marginTop: 14}}>
      <div style={{width: LEFT_W, flexShrink: 0}}>
        <SectionTitle title="展开的三级行业" right="6 个" />
        <div style={{marginTop: 6}}>
          <Table
            cols={SUB_COLS}
            rowH={32}
            headH={30}
            rows={PHARM_SUBS.map((r) => [r[0], <span style={{fontSize: 16.5}}>{r[1]}</span>, r[2], r[3], r[4]])}
          />
        </div>

        <div style={{marginTop: 16}}>
          <SectionTitle title="重点子行业成份公司" right="创新药行业（对称利润增长）· 报告期 2026-09-30" />
        </div>
        <div style={{marginTop: 6}}>
          <Table
            cols={CO_COLS}
            rowH={38}
            headH={32}
            rows={PHARM_COMPANIES.map((c) => [
              c.indId,
              c.ind,
              c.code,
              <span style={{fontSize: 16.5}}>{c.name}</span>,
              <span style={{color: c.score >= 90 ? COLORS.amber : COLORS.cyanSoft}}>{num(c.score, 2)}</span>,
              num(c.mcap, 1),
              num(c.rev, 2),
              num(c.np, 2),
              <span style={{color: COLORS.red}}>{num(c.revYoy, 1)}</span>,
              <span style={{color: COLORS.red}}>{num(c.npYoy, 2)}</span>,
              num(c.gross, 1),
              c.overseas ? <span style={{fontSize: 14.5, fontFamily: FONT_MONO}}>{c.overseas}</span> : <span style={{color: COLORS.muted}}>—</span>,            ])}
          />
        </div>
      </div>

      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 14}}>
        <Panel
          title="评分口径"
          rows={[
            ['输入', '营收、净利润、营收与利润增速、毛利率'],
            ['处理', '同一三级行业内做截面标准化，再加权求和'],
            ['输出', '综合得分 0–100，按得分排名'],
          ]}
        />
        <Panel
          title="数据源与样本"
          rows={[
            ['财报', '巨潮资讯 · 定期报告批量抓取'],
            ['报告期', '2026-09-30'],
            ['样本', '6 个三级行业 · 6 家重点公司'],
            ['口径', '仅对披露分地区收入的公司显示'],
          ]}
        />
      </div>
    </div>
  </PageShell>
);
