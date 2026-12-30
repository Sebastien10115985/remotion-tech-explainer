import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {SectionTitle} from '../../components/Board';
import {FACTORS, INDEX_WEIGHTS, BULL_BEAR} from '../../data/chinaData';

const STEPS = [
  {k: '① 取分位', v: '每个因子在过去 1250 个交易日里的百分位 p'},
  {k: '② 归一化', v: '(2p − 1) × 100，映射到 −100 … +100'},
  {k: '③ 加权', v: '五个指数各自算分，再按权重求综合分'},
  {k: '④ 调置信度', v: '乘以站上 60 日均线的指数占比（广度）'},
];

/** 11 因子与权重：三个因子怎么变成 -100 到 100 */
export const FactorPage: React.FC = () => (
  <PageShell active={0}>
    <div style={{fontSize: 24, color: COLORS.text, fontWeight: 600}}>三条均线因子，五个宽基指数，一个综合分</div>

    <div style={{display: 'flex', gap: 40, marginTop: 18}}>
      <div style={{flex: 1}}>
        <SectionTitle title="因子口径" right="日线收盘价与均线" />
        <div style={{marginTop: 10, display: 'flex', flexDirection: 'column', gap: 12}}>
          {FACTORS.map((f, i) => (
            <div
              key={f.k}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 26,
                border: `1px solid ${COLORS.panelLine}`,
                borderRadius: 8,
                backgroundColor: COLORS.panel,
                padding: '14px 20px',
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 20, color: COLORS.cyanDim}}>0{i + 1}</div>
              <div style={{width: 160, fontSize: 19, color: COLORS.text}}>{f.k}</div>
              <div style={{width: 300, fontFamily: FONT_MONO, fontSize: 15.5, color: COLORS.cyanSoft}}>{f.v}</div>
              <div style={{flex: 1, fontSize: 15, color: COLORS.muted}}>{f.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{width: 560}}>
        <SectionTitle title="指数权重" right="合计 1.00" />
        <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 14}}>
          {INDEX_WEIGHTS.map((x) => (
            <div key={x.name} style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{width: 92, fontSize: 16.5, color: COLORS.text}}>{x.name}</div>
              <div style={{width: 92, fontSize: 13.5, color: COLORS.muted}}>{x.role}</div>
              <div style={{flex: 1, height: 10, borderRadius: 999, backgroundColor: 'rgba(79,209,197,0.12)'}}>
                <div style={{width: `${(x.weight / 0.3) * 100}%`, height: 10, borderRadius: 999, backgroundColor: COLORS.cyan}} />
              </div>
              <div style={{width: 52, textAlign: 'right', fontFamily: FONT_MONO, fontSize: 16, color: COLORS.cyanSoft}}>
                {x.weight.toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 20,
            border: `1px solid ${COLORS.panelLine}`,
            borderRadius: 8,
            padding: '14px 18px',
            backgroundColor: COLORS.panelSoft,
            fontSize: 14,
            color: COLORS.muted,
            lineHeight: 1.6,
          }}
        >
          大盘价值用 50 与 300 打底，成长用创业板指与科创 50，中证 500 补中盘；权重只是当前口径，改权重会同步改历史曲线的位置。
        </div>
      </div>
    </div>

    <div style={{display: 'flex', gap: 12, marginTop: 20}}>
      {STEPS.map((s) => (
        <div
          key={s.k}
          style={{
            flex: 1,
            border: `1px solid ${COLORS.panelLine}`,
            borderRadius: 8,
            padding: '12px 16px',
            backgroundColor: COLORS.panel,
          }}
        >
          <div style={{fontSize: 15.5, color: COLORS.amber, marginBottom: 6}}>{s.k}</div>
          <div style={{fontSize: 14, color: COLORS.muted, lineHeight: 1.5}}>{s.v}</div>
        </div>
      ))}
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 40,
        marginTop: 18,
        border: `1px solid ${COLORS.panelLine}`,
        borderRadius: 8,
        backgroundColor: COLORS.panelSoft,
        padding: '16px 24px',
      }}
    >
      <div style={{fontSize: 15, color: COLORS.muted, width: 72}}>当前输出</div>
      {[
        {k: '大盘价值', v: BULL_BEAR.value.toFixed(1)},
        {k: '成长', v: BULL_BEAR.growth.toFixed(1)},
        {k: '广度', v: BULL_BEAR.breadth},
      ].map((x) => (
        <div key={x.k} style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
          <span style={{fontSize: 14, color: COLORS.muted}}>{x.k}</span>
          <span style={{fontFamily: FONT_MONO, fontSize: 26, color: COLORS.red}}>{x.v}</span>
        </div>
      ))}
      <div style={{flex: 1}} />
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
        <span style={{fontSize: 14, color: COLORS.muted}}>综合分</span>
        <span style={{fontFamily: FONT_MONO, fontSize: 34, color: COLORS.red, lineHeight: 1}}>
          {BULL_BEAR.score.toFixed(1)}
        </span>
        <span style={{fontSize: 26, color: COLORS.red, fontWeight: 600}}>{BULL_BEAR.state}</span>
      </div>
    </div>
  </PageShell>
);
