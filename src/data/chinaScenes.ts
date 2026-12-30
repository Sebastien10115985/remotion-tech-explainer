import {FrameScene} from '../components/SceneFrame';

export type ChinaKind = 'pair' | 'rank' | 'split' | 'trade' | 'liquidity' | 'statement';

export type ChinaScene = FrameScene & {kind: ChinaKind};

export const CHINA_SCENE_DURATION = 210; // 每段 7 秒

export const CHINA_URL = 'modelscope.cn/studios/SebastienKwg';

export const CHINA_SCENES: ChinaScene[] = [
  {
    no: '01',
    title: 'Boom and Liquidity',
    url: CHINA_URL,
    caption: '行业景气度和流动性，看起来是两张表，其实是同一个问题的两面。',
    kind: 'pair',
  },
  {
    no: '02',
    title: 'Seven of Twelve',
    url: CHINA_URL,
    caption: '12 个行业里有 7 个站在荣枯线上方，创新药最高，地产链最低。',
    kind: 'rank',
  },
  {
    no: '03',
    title: 'The Split',
    url: CHINA_URL,
    caption: '强的是 AI 和出海链条，弱的是地产链，已经连续 8 个月低于 50。',
    kind: 'split',
  },
  {
    no: '04',
    title: 'Trade Check',
    url: CHINA_URL,
    caption: '出口 +6.8%，但结构在分化：船舶 +21.7%，光伏 −8.4%。',
    kind: 'trade',
  },
  {
    no: '05',
    title: 'Cheap Money, Thin Credit',
    url: CHINA_URL,
    caption: '资金价格在下移，曲线在陡峭化，社融却仍低于 M2。',
    kind: 'liquidity',
  },
  {
    no: '06',
    title: 'One Sentence',
    url: CHINA_URL,
    caption: '结论：钱不缺，缺的是愿意借钱的需求。',
    kind: 'statement',
  },
];
