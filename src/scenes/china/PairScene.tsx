import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {Chip, Panel, Pop} from '../../components/Pieces';

/** 01：景气度与资金价格，同一枚硬币 */
export const PairScene: React.FC = () => (
  <AbsoluteFill
    style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}
  >
    <Pop delay={2}>
      <Panel label="Industry boom" width={420} height={250}>
        <div style={{textAlign: 'center', fontFamily: FONT_MONO}}>
          <div style={{fontSize: 82, color: COLORS.cyanSoft}}>51.8</div>
          <div style={{fontSize: 18, color: COLORS.muted, marginTop: 6, fontFamily: FONT_SANS}}>
            12 个行业中 7 个扩张
          </div>
        </div>
      </Panel>
    </Pop>

    <div style={{width: 240, display: 'flex', justifyContent: 'center'}}>
      <Pop delay={14} from={1}>
        <div style={{fontFamily: FONT_MONO, fontSize: 46, color: COLORS.cyanDim}}>↔</div>
      </Pop>
    </div>

    <Pop delay={8}>
      <Panel label="DR007" width={420} height={250}>
        <div style={{textAlign: 'center', fontFamily: FONT_MONO}}>
          <div style={{fontSize: 82, color: COLORS.cyan}}>1.82%</div>
          <div style={{fontSize: 18, color: COLORS.muted, marginTop: 6, fontFamily: FONT_SANS}}>
            银行间资金价格
          </div>
        </div>
      </Panel>
    </Pop>
  </AbsoluteFill>
);
