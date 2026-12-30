import React from 'react';
import {COLORS, FONT_MONO, FONT_SANS} from '../../theme';
import {TABS} from '../../components/Board';
import {COVER_DESC, COVER_SOURCES, COVER_STATS} from '../../data/chinaData';
import {clamp01, useBounce} from '../../components/Anim';

/** 一个页签：按顺序依次"跳"上来（弹性过冲，落地后仍在原位） */
const CoverTab: React.FC<{i: number; t: {name: string; color: string}}> = ({i, t}) => {
  const p = clamp01(useBounce(16 + i * 8, 26));
  return (
    <div style={{flex: 1}}>
      <div
        style={{
          backgroundColor: t.color,
          borderRadius: 5,
          padding: '10px 8px',
          fontSize: 16.5,
          color: '#0A1116',
          fontWeight: 700,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          opacity: Math.min(1, p * 2.2),
          transform: `translateY(${(1 - p) * 30}px) scale(${0.9 + 0.1 * p})`,
          boxShadow: `0 8px 22px ${t.color}55`,
        }}
      >
        {t.name}
      </div>
      <div style={{fontSize: 13.5, color: COLORS.muted, marginTop: 8, lineHeight: 1.45, opacity: Math.min(1, p * 2.2)}}>
        {COVER_DESC[i]}
      </div>
    </div>
  );
};

/** 00 封面：标题 + 数据源 + 四个数字 + 八个页签的目录 */
export const CoverScene: React.FC = () => (
  <div style={{position: 'absolute', top: 146, left: 88, right: 88, fontFamily: FONT_SANS}}>
    <div style={{display: 'flex', gap: 60, alignItems: 'flex-start'}}>
      <div style={{width: 960}}>
        <div style={{fontFamily: FONT_SANS, fontSize: 19, fontWeight: 600, color: COLORS.cyan, letterSpacing: 4}}>
          宏观监测 · {TABS.length} 个页签 · 2026
        </div>
        <div style={{fontSize: 78, lineHeight: 1.16, color: COLORS.text, marginTop: 20}}>
          宏观与行业景气
          <br />
          动态观察看板
        </div>
        <div style={{fontSize: 23, lineHeight: 1.65, color: COLORS.muted, marginTop: 24}}>
          统计局月度数据 → 十五个工业大类 → 申万三级行业 → 成分公司财报
          <br />
          再叠上海关出口、国税、流动性，最后落到一个牛熊判断。
        </div>
      </div>

      <div
        style={{
          flex: 1,
          border: `1px solid ${COLORS.panelLine}`,
          borderRadius: 10,
          backgroundColor: COLORS.panel,
          padding: '20px 26px 14px',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 14, color: COLORS.muted, letterSpacing: 1}}>
          <span>数据来源</span>
          <span>更新频率</span>
        </div>
        {COVER_SOURCES.map(([name, what, freq]) => (
          <div
            key={name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '13px 0',
              borderBottom: `1px solid ${COLORS.panelLine}`,
            }}
          >
            <div>
              <div style={{fontSize: 19.5, color: COLORS.text}}>{name}</div>
              <div style={{fontSize: 14, color: COLORS.muted, marginTop: 3}}>{what}</div>
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                color: COLORS.cyanSoft,
                border: `1px solid ${COLORS.cyan}44`,
                borderRadius: 4,
                padding: '3px 9px',
              }}
            >
              {freq}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div style={{display: 'flex', marginTop: 50}}>
      {COVER_STATS.map((s, i) => (
        <div
          key={s.label}
          style={{
            flex: 1,
            paddingLeft: i === 0 ? 0 : 34,
            marginLeft: i === 0 ? 0 : 34,
            borderLeft: i === 0 ? 'none' : `1px solid ${COLORS.panelLine}`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 44, color: COLORS.cyan, lineHeight: 1.1}}>{s.k}</span>
            <span style={{fontSize: 17, color: COLORS.muted}}>{s.u}</span>
          </div>
          <div style={{fontSize: 15.5, color: COLORS.muted, marginTop: 8}}>{s.label}</div>
        </div>
      ))}
    </div>

    <div style={{display: 'flex', gap: 12, marginTop: 42, alignItems: 'flex-start'}}>
      {TABS.map((t, i) => (
        <CoverTab key={t.name} i={i} t={t} />
      ))}
    </div>
  </div>
);
