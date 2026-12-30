import React, {useId} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS, alpha, currentPalette} from '../theme';
import {clamp01, lin, useIn, useStagger} from './Anim';

/* ============================================================
 * 看板组件库：截图里的每一类组件，这里各有一个对应实现。
 * 表格 / 折线 / 多线 / 柱线双轴 / 卡尺 / 指标条 / 提示条 / 红按钮
 * ============================================================ */

/** 八个页签名与配色，顺序固定（对照截图顶部那一排彩色页签） */
export const TABS: {name: string; color: string}[] = [
  {name: '风险预警', color: '#CF4B41'},
  {name: '观察库', color: '#E08A3C'},
  {name: '行业景气度', color: '#C9A62E'},
  {name: '行业详情', color: '#2E8B57'},
  {name: '海关数据', color: '#1E9E9E'},
  {name: '国税数据', color: '#3B72AB'},
  {name: '流动性分析', color: '#8455CC'},
  {name: '消息催化', color: '#6254CE'},
];

export const TAB_INDEX = {
  risk: 0,
  watch: 1,
  boom: 2,
  detail: 3,
  customs: 4,
  tax: 5,
  liquidity: 6,
  news: 7,
};

export const TabBar: React.FC<{active: number}> = ({active}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 200}, durationInFrames: 16});

  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
        alignItems: 'center',
        paddingBottom: 12,
        borderBottom: `1px solid ${COLORS.panelLine}`,
        opacity: s,
      }}
    >
      {TABS.map((t, i) => {
        const on = i === active;
        return (
          <div
            key={t.name}
            style={{
              fontSize: 19,
              lineHeight: 1,
              padding: '11px 16px 12px',
              borderRadius: 5,
              backgroundColor: t.color,
              color: on ? '#0A1116' : 'rgba(240,248,250,0.86)',
              opacity: on ? 1 : 0.52,
              fontWeight: on ? 700 : 400,
              boxShadow: on ? `0 0 0 2px ${t.color}55, 0 6px 18px ${t.color}55` : 'none',
              transform: on ? 'translateY(-2px)' : 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {t.name}
          </div>
        );
      })}
      <div style={{flex: 1}} />
      <div style={{fontFamily: FONT_MONO, fontSize: 13, color: COLORS.muted, paddingRight: 2}}>
        localhost:8501
      </div>
    </div>
  );
};

/** 二级页签（行业详情里的行业切换） */
export const SubTabs: React.FC<{items: string[]; active: number}> = ({items, active}) => (
  <div style={{display: 'flex', gap: 26, alignItems: 'center', borderBottom: `1px solid ${COLORS.panelLine}`}}>
    {items.map((x, i) => (
      <div
        key={x}
        style={{
          fontSize: 19,
          paddingBottom: 10,
          color: i === active ? COLORS.text : COLORS.muted,
          borderBottom: `2px solid ${i === active ? COLORS.red : 'transparent'}`,
          marginBottom: -1,
          whiteSpace: 'nowrap',
        }}
      >
        {x}
      </div>
    ))}
  </div>
);

/** 顶部提示条：左侧一道色条 + 底色 */
export const Note: React.FC<{
  children: React.ReactNode;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({children, color = COLORS.gold, size = 17, style}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '10px 18px',
      borderRadius: 5,
      backgroundColor: `${color}14`,
      borderLeft: `3px solid ${color}`,
      fontSize: size,
      lineHeight: 1.5,
      color: COLORS.noteText,
      ...style,
    }}
  >
    <div style={{flex: 1}}>{children}</div>
  </div>
);

/** 截图里那种实心红按钮 */
export const Btn: React.FC<{children: React.ReactNode; wide?: boolean}> = ({children, wide}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: wide ? '100%' : undefined,
      padding: '11px 24px',
      borderRadius: 5,
      backgroundColor: '#CF4B41',
      color: '#FFF3F1',
      fontSize: 17,
      fontWeight: 600,
      boxShadow: '0 6px 18px rgba(207,75,65,0.28)',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

/** 指标条：小标签在上，大数字在下 */
export const Kpi: React.FC<{
  label: string;
  value: string;
  note?: string;
  color?: string;
  width?: number;
  big?: boolean;
}> = ({label, value, note, color = COLORS.text, width, big}) => (
  <div style={{width, display: 'flex', flexDirection: 'column', gap: 6}}>
    <div style={{fontSize: 15, color: COLORS.muted, letterSpacing: 0.4}}>{label}</div>
    <div
      style={{
        fontFamily: FONT_MONO,
        fontSize: big ? 44 : 34,
        lineHeight: 1.1,
        color,
        letterSpacing: -0.5,
      }}
    >
      {value}
    </div>
    {note ? <div style={{fontSize: 14, color: COLORS.muted}}>{note}</div> : null}
  </div>
);

/** 一排指标里的一格：从左到右依次浮上来 */
const KpiCell: React.FC<{i: number; first: boolean; gap: number; children: React.ReactNode}> = ({
  i,
  first,
  gap,
  children,
}) => {
  const p = clamp01(useIn(10 + i * 3, 22));
  return (
    <div
      style={{
        flex: 1,
        paddingLeft: first ? 0 : gap || 26,
        borderLeft: first ? 'none' : `1px solid ${COLORS.panelLine}`,
        marginLeft: first ? 0 : gap || 26,
        opacity: Math.min(1, p * 2.2),
        transform: `translateY(${(1 - p) * 10}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** 一排指标，带竖分隔线 */
export const KpiRow: React.FC<{
  items: {label: string; value: string; note?: string; color?: string}[];
  gap?: number;
  big?: boolean;
}> = ({items, gap = 0, big}) => (
  <div style={{display: 'flex', alignItems: 'flex-start'}}>
    {items.map((x, i) => (
      <KpiCell key={x.label} i={i} first={i === 0} gap={gap}>
        <Kpi label={x.label} value={x.value} note={x.note} color={x.color} big={big} />
      </KpiCell>
    ))}
  </div>
);

/** 小标题 + 右侧说明 */
export const SectionTitle: React.FC<{title: string; right?: string; color?: string}> = ({
  title,
  right,
  color = COLORS.cyanSoft,
}) => (
  <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 20}}>
    <div style={{fontSize: 20, color, fontWeight: 600, letterSpacing: 0.3}}>{title}</div>
    {right ? <div style={{fontSize: 15, color: COLORS.muted}}>{right}</div> : null}
  </div>
);

/* ------------------------------ 表格 ------------------------------ */

export type Col = {label: string; w: number; align?: 'l' | 'r' | 'c'; mono?: boolean; dim?: boolean};

const alignTo = (a?: 'l' | 'r' | 'c') => (a === 'r' ? 'flex-end' : a === 'c' ? 'center' : 'flex-start');

/** 单行：入场是"顺次跳出"——从下往上弹一下 + 一条淡青底光，落定后消失 */
const TableRow: React.FC<{
  cols: Col[];
  cells: React.ReactNode[];
  rowH: number;
  zebra: boolean;
  ri: number;
  delay: number;
  step: number;
  on: boolean;
}> = ({cols, cells, rowH, zebra, ri, delay, step, on}) => {
  const p = useStagger(ri, delay, step, 22);
  const c = on ? clamp01(p) : 1;
  const glow = on ? Math.max(0, 1 - c * 1.8) : 0;
  const zebraBg = zebra && ri % 2 === 1 ? alpha(COLORS.cyan, 0.03) : 'transparent';

  return (
    <div
      style={{
        display: 'flex',
        height: rowH,
        alignItems: 'center',
        borderBottom: `1px solid ${COLORS.panelLine}`,
        backgroundColor: glow > 0.02 ? alpha(COLORS.cyan, 0.11 * glow) : zebraBg,
        fontSize: 17,
        opacity: on ? Math.min(1, c * 2.4) : 1,
        transform: on ? `translateY(${(1 - c) * 22}px)` : 'none',
      }}
    >
      {cols.map((c2, ci) => {
        const node = cells[ci];
        const isNum = typeof node === 'number' || typeof node === 'string';
        return (
          <div
            key={c2.label}
            style={{
              width: c2.w,
              display: 'flex',
              justifyContent: alignTo(c2.align),
              alignItems: 'center',
              paddingRight: 10,
              fontFamily: c2.mono || isNum ? FONT_MONO : FONT_SANS,
              color: c2.dim ? COLORS.muted : COLORS.text,
              fontSize: c2.dim ? 16 : 17,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            {node}
          </div>
        );
      })}
    </div>
  );
};

export const Table: React.FC<{
  cols: Col[];
  rows: React.ReactNode[][];
  rowH?: number;
  headH?: number;
  zebra?: boolean;
  headSize?: number;
  /** 逐行入场：delay 起点帧、step 每行间隔帧；传 false 关掉 */
  enter?: {delay?: number; step?: number} | false;
}> = ({cols, rows, rowH = 44, headH = 38, zebra = true, headSize = 14, enter = {}}) => {
  const width = cols.reduce((a, c) => a + c.w, 0);
  const al = alignTo;
  const on = enter !== false;
  const delay = on ? (enter.delay ?? 14) : 0;
  const step = on ? (enter.step ?? 3.5) : 0;

  return (
    <div style={{width}}>
      <div
        style={{
          display: 'flex',
          height: headH,
          alignItems: 'center',
          borderTop: `1px solid ${COLORS.panelLine}`,
          borderBottom: `1px solid ${COLORS.panelLine}`,
          backgroundColor: alpha(COLORS.cyan, 0.05),
          color: COLORS.muted,
          fontSize: headSize,
        }}
      >
        {cols.map((c) => (
          <div
            key={c.label}
            style={{
              width: c.w,
              display: 'flex',
              justifyContent: al(c.align),
              paddingRight: 10,
              whiteSpace: 'nowrap',
            }}
          >
            {c.label}
          </div>
        ))}
      </div>

      {rows.map((r, ri) => (
        <TableRow
          key={ri}
          cols={cols}
          cells={r}
          rowH={rowH}
          zebra={zebra}
          ri={ri}
          delay={delay}
          step={step}
          on={on}
        />
      ))}
    </div>
  );
};

/* ------------------------------ 迷你趋势线 ------------------------------ */

export const Spark: React.FC<{
  data: number[];
  w?: number;
  h?: number;
  color?: string;
  fill?: boolean;
}> = ({data, w = 96, h = 34, color = COLORS.red, fill = false}) => {
  const lo = Math.min(...data);
  const hi = Math.max(...data);
  const span = hi - lo || 1;
  const x = (i: number) => (w * i) / (data.length - 1);
  const y = (v: number) => h - 3 - ((h - 6) * (v - lo)) / span;
  const d = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {fill ? (
        <path
          d={`${d} L${w},${h} L0,${h} Z`}
          fill={color}
          opacity={0.12}
        />
      ) : null}
      <path d={d} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  );
};

/* ------------------------------ 折线图 ------------------------------ */

export type LineSeries = {
  data: number[];
  color?: string;
  width?: number;
  dashed?: boolean;
  fill?: boolean;
  /** 降低不透明度（用来把非主角的线压暗） */
  opacity?: number;
  /** 给这条线加一层外发光，做"高亮" */
  glow?: boolean;
  /** 末端画一个带呼吸的外圈点 */
  markEnd?: boolean;
};

export const LineChart: React.FC<{
  series: LineSeries[];
  xLabels?: string[];
  xEvery?: number;
  yMin: number;
  yMax: number;
  yTicks?: number;
  yFmt?: (v: number) => string;
  band?: {lo: number[]; hi: number[]; color?: string};
  hLines?: {v: number; color?: string; label?: string; dashed?: boolean}[];
  width?: number;
  height?: number;
  padL?: number;
  padR?: number;
  padB?: number;
  /** 线条从左到右"画"出来；默认开启 */
  reveal?: boolean;
  revealDelay?: number;
  revealDur?: number;
}> = ({
  series,
  xLabels,
  xEvery = 6,
  yMin,
  yMax,
  yTicks = 4,
  yFmt = (v) => (Math.abs(v) >= 1000 ? `${Math.round(v / 1000)}k` : `${Math.round(v)}`),
  band,
  hLines = [],
  width = 1000,
  height = 300,
  padL = 54,
  padR = 24,
  padB = 34,
  reveal = true,
  revealDelay = 10,
  revealDur = 30,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const n = series[0].data.length;
  const P = {t: 14, r: padR, b: padB, l: padL};
  const x = (i: number) => P.l + ((width - P.l - P.r) * i) / (n - 1 || 1);
  const y = (v: number) => P.t + (height - P.t - P.b) * (1 - (v - yMin) / (yMax - yMin));

  /* 从左往右擦除的进度：曲线像被"画"出来 */
  const rp = reveal ? clamp01(lin(frame, revealDelay, revealDur)) : 1;
  const clipId = `lc-${uid}`;
  const plotW = Math.max(0, (width - P.l - P.r) * rp) + 2;


  const grid: React.ReactNode[] = [];
  for (let i = 0; i <= yTicks; i++) {
    const v = yMin + ((yMax - yMin) * i) / yTicks;
    grid.push(
      <g key={`g${i}`}>
        <line x1={P.l} x2={width - P.r} y1={y(v)} y2={y(v)} stroke={COLORS.panelLine} strokeWidth={1} />
        <text x={P.l - 10} y={y(v) + 5} textAnchor="end" fontSize={13} fill={COLORS.muted} fontFamily={FONT_MONO}>
          {yFmt(v)}
        </text>
      </g>,
    );
  }

  const bandNode = band
    ? (() => {
        const up = band.hi.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
        const dn = band.lo
          .map((v, i) => `L${x(band.lo.length - 1 - i).toFixed(1)},${y(band.lo[band.lo.length - 1 - i]).toFixed(1)}`)
          .join(' ');
        return <path d={`${up} ${dn} Z`} fill={band.color ?? COLORS.muted} opacity={0.16} />;
      })()
    : null;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      <defs>
        <clipPath id={clipId}>
          <rect x={P.l} y={0} width={plotW} height={height} />
        </clipPath>
      </defs>
      {bandNode}
      {grid}
      {hLines.map((hl, i) => (
        <g key={`h${i}`}>
          <line
            x1={P.l}
            x2={width - P.r}
            y1={y(hl.v)}
            y2={y(hl.v)}
            stroke={hl.color ?? COLORS.red}
            strokeWidth={1.4}
            strokeDasharray={hl.dashed === false ? undefined : '6 5'}
          />
          {hl.label ? (
            <text x={P.l + 6} y={y(hl.v) - 7} fontSize={13} fill={hl.color ?? COLORS.red} fontFamily={FONT_MONO}>
              {hl.label}
            </text>
          ) : null}
        </g>
      ))}
      {series.map((sr, si) => {
        const d = sr.data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
        const color = sr.color ?? COLORS.cyan;
        const lw = sr.width ?? 2.2;
        const last = sr.data[n - 1];
        return (
          <g key={`s${si}`} clipPath={reveal ? `url(#${clipId})` : undefined} opacity={sr.opacity ?? 1}>
            {sr.fill ? (
              <path d={`${d} L${x(n - 1)},${y(yMin)} L${x(0)},${y(yMin)} Z`} fill={color} opacity={0.1} />
            ) : null}
            {sr.glow ? (
              /* 深色底上这层"霓虹"很出彩，浅色底上会糊成一团，所以浅色主题收一半 */
              <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={lw + (currentPalette() === 'light' ? 5 : 10)}
                opacity={currentPalette() === 'light' ? 0.08 : 0.16}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ) : null}
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={lw}
              strokeDasharray={sr.dashed ? '7 6' : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {sr.markEnd && rp > 0.88 ? (
              <g opacity={clamp01((rp - 0.88) * 8)}>
                <circle cx={x(n - 1)} cy={y(last)} r={10 + Math.sin(frame / 7) * 2.4} fill="none" stroke={color} strokeWidth={1.6} opacity={0.55} />
                <circle cx={x(n - 1)} cy={y(last)} r={4.6} fill={color} />
              </g>
            ) : null}
          </g>
        );
      })}
      {xLabels
        ? xLabels.map((t, i) =>
            i % xEvery === 0 || i === n - 1 ? (
              <text
                key={`x${i}`}
                x={x(i)}
                y={height - 10}
                textAnchor="middle"
                fontSize={12.5}
                fill={COLORS.muted}
                fontFamily={FONT_MONO}
              >
                {t}
              </text>
            ) : null,
          )
        : null}
    </svg>
  );
};

/* ------------------------------ 多线 + 图例 ------------------------------ */

export const MultiLine: React.FC<{
  series: {name: string; color: string; data: number[]}[];
  xLabels: string[];
  xEvery?: number;
  yMin: number;
  yMax: number;
  height?: number;
  legendW?: number;
  width?: number;
  /** 指定一条"主角"线：其余线压暗，它自己加粗、发光、末端画呼吸点 */
  focus?: string;
  revealDelay?: number;
  revealDur?: number;
}> = ({series, xLabels, xEvery = 4, yMin, yMax, height = 400, legendW = 210, width = 1000, focus, revealDelay = 8, revealDur = 34}) => (
  <div style={{display: 'flex', gap: 26, alignItems: 'flex-start'}}>
    <div style={{flex: 1}}>
      <LineChart
        series={series.map((s) => ({
          data: s.data,
          color: s.color,
          width: focus && s.name === focus ? 3.4 : focus ? 1.7 : 2,
          opacity: focus && s.name !== focus ? (currentPalette() === 'light' ? 0.42 : 0.22) : 1,
          glow: !!focus && s.name === focus,
          markEnd: !!focus && s.name === focus,
        }))}
        xLabels={xLabels}
        xEvery={xEvery}
        yMin={yMin}
        yMax={yMax}
        yTicks={5}
        height={height}
        width={width}
        padL={46}
        padR={10}
        revealDelay={revealDelay}
        revealDur={revealDur}
      />
    </div>
    <div style={{width: legendW, display: 'flex', flexDirection: 'column', gap: 9, paddingTop: 10}}>
      <div style={{fontSize: 14, color: COLORS.muted, marginBottom: 2}}>商品</div>
      {series.map((s) => (
        <div
          key={s.name}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            fontSize: 15.5,
            opacity: focus && s.name !== focus ? 0.45 : 1,
          }}
        >
          <div style={{width: 9, height: 9, borderRadius: 999, backgroundColor: s.color, flexShrink: 0}} />
          <span style={{color: s.name === focus ? s.color : COLORS.text, whiteSpace: 'nowrap'}}>{s.name}</span>
        </div>
      ))}
    </div>
  </div>
);

/* ------------------------------ 柱 + 线（双轴） ------------------------------ */

export const BarLine: React.FC<{
  bars: number[];
  line: number[];
  xLabels?: string[];
  xEvery?: number;
  barMin: number;
  barMax: number;
  lineMin: number;
  lineMax: number;
  barLabel: string;
  lineLabel: string;
  barFmt?: (v: number) => string;
  lineTicks?: number;
  width?: number;
  height?: number;
  barColor?: string;
  lineColor?: string;
  /** 柱子从底部长出来 + 折线从左画过来，delay 是起点帧 */
  revealDelay?: number;
}> = ({
  bars,
  line,
  xLabels,
  xEvery = 6,
  barMin,
  barMax,
  lineMin,
  lineMax,
  barLabel,
  lineLabel,
  barFmt,
  lineTicks = 4,
  width = 1000,
  height = 300,
  barColor = COLORS.blue,
  lineColor = COLORS.red,
  revealDelay = 8,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const P = {t: 26, r: 62, b: 36, l: 62};
  const n = bars.length;
  const bw = (width - P.l - P.r) / n;
  const yb = (v: number) => P.t + (height - P.t - P.b) * (1 - (v - barMin) / (barMax - barMin));
  const yl = (v: number) => P.t + (height - P.t - P.b) * (1 - (v - lineMin) / (lineMax - lineMin));
  const cx = (i: number) => P.l + bw * (i + 0.5);

  /* 折线擦除进度 */
  const rp = clamp01(lin(frame, revealDelay + 6, 34));
  const clipId = `bl-${uid}`;
  const plotW = Math.max(0, (width - P.l - P.r) * rp) + 2;

  const grid: React.ReactNode[] = [];
  for (let i = 0; i <= 4; i++) {
    const v = barMin + ((barMax - barMin) * i) / 4;
    grid.push(
      <line key={`gb${i}`} x1={P.l} x2={width - P.r} y1={yb(v)} y2={yb(v)} stroke={COLORS.panelLine} />,
    );
    grid.push(
      <text key={`tb${i}`} x={P.l - 10} y={yb(v) + 5} textAnchor="end" fontSize={13} fill={COLORS.muted} fontFamily={FONT_MONO}>
        {barFmt ? barFmt(v) : v.toFixed(1)}
      </text>,
    );
  }

  for (let i = 0; i <= lineTicks; i++) {
    const lv = lineMin + ((lineMax - lineMin) * i) / lineTicks;
    grid.push(
      <text key={`tl${i}`} x={width - P.r + 10} y={yl(lv) + 5} fontSize={13} fill={lineColor} fontFamily={FONT_MONO}>
        {Math.round(lv)}
      </text>,
    );
  }

  const d = line.map((v, i) => `${i ? 'L' : 'M'}${cx(i).toFixed(1)},${yl(v).toFixed(1)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      <defs>
        <clipPath id={clipId}>
          <rect x={P.l} y={0} width={plotW} height={height} />
        </clipPath>
      </defs>
      {grid}
      {bars.map((v, i) => {
        const full = Math.max(1, yb(barMin) - yb(v));
        const bp = clamp01(lin(frame, revealDelay + i * 1.1, 16));
        return (
          <rect
            key={i}
            x={cx(i) - bw * 0.32}
            y={yb(barMin) - full * bp}
            width={bw * 0.64}
            height={full * bp}
            fill={barColor}
            opacity={0.55}
          />
        );
      })}
      <g clipPath={`url(#${clipId})`}>
        <path d={d} fill="none" stroke={lineColor} strokeWidth={2.2} strokeLinejoin="round" />
        {rp > 0.9 ? (
          <circle cx={cx(n - 1)} cy={yl(line[n - 1])} r={3.6} fill={lineColor} opacity={clamp01((rp - 0.9) * 10)} />
        ) : null}
      </g>
      <text x={P.l} y={16} fontSize={13} fill={COLORS.muted}>{barLabel}</text>
      <text x={width - P.r} y={16} textAnchor="end" fontSize={13} fill={lineColor}>{lineLabel}</text>
      {xLabels
        ? xLabels.map((t, i) =>
            i % xEvery === 0 ? (
              <text key={i} x={cx(i)} y={height - 10} textAnchor="middle" fontSize={12.5} fill={COLORS.muted} fontFamily={FONT_MONO}>
                {t}
              </text>
            ) : null,
          )
        : null}
    </svg>
  );
};

/* ------------------------------ 数字格式 ------------------------------ */

/** 千分位；d 为小数位 */
export const num = (v: number | null | undefined, d = 0): string =>
  v === null || v === undefined ? 'None' : v.toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d});

/** 带符号百分比，涨为红、跌为绿（A 股口径） */
export const signed = (v: number | null, d = 1, unit = '%'): React.ReactNode => {
  if (v === null || v === undefined) return <span style={{color: COLORS.muted}}>None</span>;
  const color = v >= 0 ? COLORS.red : COLORS.green;
  return <span style={{color}}>{`${v >= 0 ? '+' : ''}${v.toFixed(d)}${unit}`}</span>;
};

/* ------------------------------ 卡尺 ------------------------------ */

export const Gauge: React.FC<{
  value: number;
  zones: {from: number; to: number; label: string; color: string; toColor?: string}[];
  width?: number;
  height?: number;
  /** 游标先停在右端「牛」、再荡到左端、最后落到 value；默认开启 */
  animate?: boolean;
}> = ({value, zones, width = 1400, height = 150, animate = true}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lo = -100;
  const hi = 100;
  const x = (v: number) => (width * (v - lo)) / (hi - lo);
  const barH = 44;
  const barY = 46;
  const cells = 200;

  /* 三段：高位牛（+100 待命）→ 荡到左端熊（带过冲）→ 落定在 value */
  const s1 = spring({frame: frame - 10, fps, config: {damping: 15, mass: 1.1, stiffness: 60}, durationInFrames: 52});
  const s2 = spring({frame: frame - 64, fps, config: {damping: 200}, durationInFrames: 38});
  const raw = animate ? (100 + (-100 - 100) * s1) * (1 - s2) + value * s2 : value;
  const vNow = Math.min(hi, Math.max(lo, raw));
  const landed = clamp01((frame - 96) / 16);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      {Array.from({length: cells}).map((_, i) => {
        const v = lo + (i + 0.5);
        const z = zones.find((zz) => v >= zz.from && v < zz.to) ?? zones[zones.length - 1];
        const t = (v - z.from) / (z.to - z.from || 1);
        return (
          <rect
            key={i}
            x={(width / cells) * i + 0.6}
            y={barY}
            width={width / cells - 1.2}
            height={barH}
            fill={z.color}
            opacity={0.35 + 0.6 * Math.min(1, Math.max(0, t))}
          />
        );
      })}

      {zones.map((z) => (
        <text
          key={z.label}
          x={x((z.from + z.to) / 2)}
          y={barY + barH + 34}
          textAnchor="middle"
          fontSize={17}
          fill={COLORS.text}
          fontFamily={FONT_SANS}
        >
          {z.label}
        </text>
      ))}

      {[lo, -30, 0, 70, hi].map((v) => (
        <text key={v} x={x(v)} y={barY - 12} textAnchor="middle" fontSize={13} fill={COLORS.muted} fontFamily={FONT_MONO}>
          {v}
        </text>
      ))}

      {/* 游标：飞行时带一道拖尾光，落定后呼吸 */}
      <g>
        <rect
          x={x(vNow) - 26}
          y={barY - 4}
          width={52}
          height={barH + 8}
          fill={COLORS.text}
          opacity={0.1 + 0.1 * landed * (0.5 + 0.5 * Math.sin(frame / 8))}
          rx={4}
        />
        <line x1={x(vNow)} x2={x(vNow)} y1={barY - 8} y2={barY + barH + 8} stroke={COLORS.text} strokeWidth={2} />
      </g>
      <g transform={`translate(${x(vNow)}, 0)`}>
        <rect x={-30} y={barY - 40} width={60} height={26} rx={4} fill={COLORS.tooltipBg} stroke={COLORS.text} strokeWidth={1.4} />
        <text x={0} y={barY - 21} textAnchor="middle" fontSize={15} fill={COLORS.text} fontFamily={FONT_MONO}>
          {vNow.toFixed(1)}
        </text>
      </g>
    </svg>
  );
};

/* ------------------------------ 标签组 ------------------------------ */

const Chip: React.FC<{i: number; delay: number; size: number; c: {k: string; v?: string; color?: string}}> = ({
  i,
  delay,
  size,
  c,
}) => {
  const p = clamp01(useStagger(i, delay, 4, 20));
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        border: `1px solid ${c.color ?? COLORS.cyan}66`,
        borderRadius: 6,
        padding: '8px 16px',
        backgroundColor: `${c.color ?? COLORS.cyan}10`,
        fontSize: size,
        opacity: Math.min(1, p * 2.4),
        transform: `translateY(${(1 - p) * 10}px) scale(${0.94 + 0.06 * p})`,
      }}
    >
      <span style={{color: COLORS.text}}>{c.k}</span>
      {c.v ? <span style={{fontFamily: FONT_MONO, color: c.color ?? COLORS.cyanSoft, fontSize: size}}>{c.v}</span> : null}
    </div>
  );
};

export const Chips: React.FC<{
  items: {k: string; v?: string; color?: string}[];
  size?: number;
  delay?: number;
}> = ({items, size = 18, delay = 10}) => (
  <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
    {items.map((c, i) => (
      <Chip key={c.k} i={i} delay={delay} size={size} c={c} />
    ))}
  </div>
);
