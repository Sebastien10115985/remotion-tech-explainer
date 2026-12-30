import React from 'react';
import {COLORS, FONT_MONO} from '../../theme';
import {PageShell} from '../../components/PageShell';
import {BarLine, Btn, num} from '../../components/Board';
import {TAX_EIT, TAX_EIT_FOOT, TAX_KPIS, TAX_LABELS, TAX_VAT, TAX_VAT_FOOT, TAX_XLABELS} from '../../data/chinaData';

const W = 1700;
const BAR_H = 150; // 上下两张图等高，给两条长脚注留出位置

/** 紧凑指标：小标签 + 大数字 + 口径备注，一行放下两块 */
const Mini: React.FC<{label: string; value: string; note?: string; color?: string; width: number}> = ({
  label,
  value,
  note,
  color = COLORS.text,
  width,
}) => (
  <div style={{width, display: 'flex', flexDirection: 'column', gap: 3}}>
    <div style={{fontSize: 14, color: COLORS.muted, letterSpacing: 0.3}}>{label}</div>
    <div style={{fontFamily: FONT_MONO, fontSize: 31, lineHeight: 1.1, color, letterSpacing: -0.4}}>{value}</div>
    {note ? <div style={{fontSize: 13, color: COLORS.muted}}>{note}</div> : null}
  </div>
);

const BlockTitle: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = 10}) => (
  <div style={{fontSize: 21, color: COLORS.text, fontWeight: 600, marginTop: top}}>{children}</div>
);

const Foot: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontSize: 12.5, color: COLORS.muted, lineHeight: 1.45, marginTop: 2, flexShrink: 0}}>{children}</div>
);

/** 08 国税数据：增值税、企业所得税的累计金额（柱）与累计同比（线） */
export const TaxPage: React.FC = () => (
  <PageShell active={5}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0}}>
      <Btn>从财政部更新</Btn>
      <div style={{fontSize: 13, color: COLORS.muted}}>
        数据源：财政部《财政收支情况》月度累计 · {TAX_LABELS[0]} → {TAX_LABELS[TAX_LABELS.length - 1]}
      </div>
    </div>

    <BlockTitle top={12}>国内增值税累计金额与同比</BlockTitle>
    <div style={{display: 'flex', marginTop: 6, flexShrink: 0}}>
      <Mini label={TAX_KPIS[0].label} value={TAX_KPIS[0].value} note={TAX_KPIS[0].note} color={TAX_KPIS[0].color} width={700} />
      <Mini label={TAX_KPIS[1].label} value={TAX_KPIS[1].value} note={TAX_KPIS[1].note} width={700} />
    </div>
    <div style={{flexShrink: 0, marginTop: 2}}>
      <BarLine
        bars={TAX_VAT.bars}
        line={TAX_VAT.line}
        xLabels={TAX_XLABELS}
        xEvery={1}
        barMin={0}
        barMax={80000}
        lineMin={-20}
        lineMax={100}
        lineTicks={6}
        barFmt={(v) => num(v, 0)}
        barLabel="国内增值税（亿元）"
        lineLabel="累计同比 %"
        height={BAR_H}
        width={W}
      />
    </div>
    <Foot>{TAX_VAT_FOOT}</Foot>

    <BlockTitle top={12}>企业所得税累计金额与同比</BlockTitle>
    <div style={{display: 'flex', marginTop: 6, flexShrink: 0}}>
      <Mini label={TAX_KPIS[2].label} value={TAX_KPIS[2].value} note={TAX_KPIS[2].note} color={TAX_KPIS[2].color} width={700} />
      <Mini label={TAX_KPIS[3].label} value={TAX_KPIS[3].value} note={TAX_KPIS[3].note} width={700} />
    </div>
    <div style={{flexShrink: 0, marginTop: 2}}>
      <BarLine
        bars={TAX_EIT.bars}
        line={TAX_EIT.line}
        xLabels={TAX_XLABELS}
        xEvery={1}
        barMin={0}
        barMax={48000}
        lineMin={-10}
        lineMax={10}
        barFmt={(v) => num(v, 0)}
        barLabel="企业所得税（亿元）"
        lineLabel="累计同比 %"
        height={BAR_H}
        width={W}
      />
    </div>
    <Foot>{TAX_EIT_FOOT}</Foot>
  </PageShell>
);
