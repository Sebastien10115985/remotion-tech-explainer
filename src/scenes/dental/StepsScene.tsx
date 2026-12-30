import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Pop} from '../../components/Pieces';

const STEPS = [
  {no: '01', title: 'Discovery', desc: 'range, materials, volume, quality bar'},
  {no: '02', title: 'Supplier Matching', desc: 'qualification and capacity'},
  {no: '03', title: 'Technical Follow-up', desc: 'specs, samples, production tracking'},
  {no: '04', title: 'Pre-shipment QC', desc: 'checks and report before dispatch'},
];

/** 04：四步流程 */
export const StepsScene: React.FC = () => (
  <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{display: 'flex'}}>
      {STEPS.map((step, i) => (
        <Pop key={step.no} delay={4 + i * 9} from={1}>
          <div
            style={{
              width: 330,
              padding: '0 34px',
              borderLeft: i === 0 ? 'none' : `1px solid ${COLORS.line}`,
              minHeight: 230,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{fontFamily: FONT_MONO, fontSize: 22, color: COLORS.cyanDim}}>{step.no}</div>
            <div style={{fontFamily: FONT_SANS, fontSize: 40, color: COLORS.text, lineHeight: 1.2}}>
              {step.title}
            </div>
            <div style={{fontFamily: FONT_SANS, fontSize: 24, color: COLORS.muted, lineHeight: 1.5}}>
              {step.desc}
            </div>
          </div>
        </Pop>
      ))}
    </div>
  </AbsoluteFill>
);
