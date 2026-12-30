import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Pop} from '../../components/Pieces';

const ITEMS = [
  {no: '01', label: 'Spec drift', note: 'shade, margin, material quietly differ from the design'},
  {no: '02', label: 'Silent delays', note: 'progress only arrives when you ask'},
  {no: '03', label: 'QC after the fact', note: 'problems are found once the box is already sealed'},
];

/** 02：三种最常见的翻车点 */
export const BreakScene: React.FC = () => (
  <AbsoluteFill
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 26,
    }}
  >
    {ITEMS.map((item, i) => (
      <Pop key={item.no} delay={6 + i * 10} from={1}>
        <div
          style={{
            width: 1180,
            display: 'flex',
            alignItems: 'baseline',
            gap: 36,
            padding: '22px 0',
            borderBottom: `1px solid ${COLORS.line}`,
          }}
        >
          <span style={{fontFamily: FONT_MONO, fontSize: 28, color: COLORS.cyanDim}}>{item.no}</span>
          <span style={{fontFamily: FONT_SANS, fontSize: 42, color: COLORS.text, width: 420}}>
            {item.label}
          </span>
          <span style={{fontFamily: FONT_SANS, fontSize: 26, color: COLORS.muted}}>{item.note}</span>
        </div>
      </Pop>
    ))}
  </AbsoluteFill>
);
