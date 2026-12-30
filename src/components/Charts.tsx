import React from 'react';
import {COLORS, FONT_MONO} from '../theme';

/** 横向排名条：以 50 为中线，向右为扩张、向左为收缩 */
export const HBars: React.FC<{
  items: {label: string; value: number}[];
  lo?: number;
  hi?: number;
  ref?: number;
  width?: number;
  rowH?: number;
  unit?: string;
  decimals?: number;
}> = ({items, lo = 42, hi = 58, ref = 50, width = 1060, rowH = 46, unit = '', decimals = 1}) => {
  const labelW = 190;
  const padR = 80;
  const H = items.length * rowH + 22;
  const plotL = labelW;
  const plotR = width - padR;
  const x = (v: number) => plotL + ((v - lo) / (hi - lo)) * (plotR - plotL);
  const mid = x(ref);

  return (
    <svg viewBox={`0 0 ${width} ${H}`} width="100%" height={H}>
      <line x1={mid} x2={mid} y1={0} y2={H - 20} stroke={COLORS.line} strokeWidth={1.5} />

      {items.map((it, i) => {
        const y = i * rowH + 10;
        const up = it.value >= ref;
        const color = up ? '#E08B7E' : '#7FA37C';
        const w = Math.max(3, Math.abs(x(it.value) - mid));
        return (
          <g key={it.label}>
            <text
              x={labelW - 18}
              y={y + 24}
              textAnchor="end"
              fontSize={20}
              fontFamily="'Noto Sans CJK SC', sans-serif"
              fill={COLORS.text}
            >
              {it.label}
            </text>
            <rect
              x={up ? mid : mid - w}
              y={y + 8}
              width={w}
              height={26}
              rx={4}
              fill={color}
              opacity={0.85}
            />
            <text
              x={up ? mid + w + 12 : mid - w - 12}
              y={y + 27}
              textAnchor={up ? 'start' : 'end'}
              fontSize={20}
              fontFamily={FONT_MONO}
              fill={up ? '#E08B7E' : '#9CB79A'}
            >
              {it.value.toFixed(decimals)}
              {unit}
            </text>
          </g>
        );
      })}

      <text x={mid} y={H - 2} textAnchor="middle" fontSize={13} fill={COLORS.muted}>
        {ref === 50 ? '荣枯线 50' : ref === 0 ? '0' : `基准 ${ref}`}
      </text>
    </svg>
  );
};

/** 收益率曲线 */
export const Curve: React.FC<{
  points: {t: string; v: number}[];
  width?: number;
  height?: number;
}> = ({points, width = 980, height = 300}) => {
  const P = {t: 26, r: 40, b: 46, l: 56};
  const lo = 1.3;
  const hi = 3.0;
  const x = (i: number) => P.l + ((width - P.l - P.r) * i) / (points.length - 1);
  const y = (v: number) => P.t + (height - P.t - P.b) * (1 - (v - lo) / (hi - lo));

  const grid: React.ReactNode[] = [];
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    grid.push(
      <g key={i}>
        <line x1={P.l} x2={width - P.r} y1={y(v)} y2={y(v)} stroke={COLORS.line} />
        <text x={P.l - 12} y={y(v) + 5} textAnchor="end" fontSize={14} fill={COLORS.muted}>
          {v.toFixed(1)}
        </text>
      </g>,
    );
  }
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      {grid}
      <path d={d} fill="none" stroke={COLORS.cyan} strokeWidth={3} />
      {points.map((p, i) => (
        <g key={p.t}>
          <circle cx={x(i)} cy={y(p.v)} r={5} fill={COLORS.bg} stroke={COLORS.cyan} strokeWidth={2.5} />
          <text
            x={i === 0 ? x(i) + 26 : i === points.length - 1 ? x(i) - 14 : x(i)}
            y={y(p.v) - 16}
            textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'}
            fontSize={17}
            fontFamily={FONT_MONO}
            fill={COLORS.cyanSoft}
          >
            {p.v.toFixed(2)}
          </text>
          <text x={x(i)} y={height - 16} textAnchor="middle" fontSize={16} fill={COLORS.muted}>
            {p.t}
          </text>
        </g>
      ))}
    </svg>
  );
};
