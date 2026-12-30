/**
 * ChinaPages 全片数据。
 *
 * 说明：
 * - 表格里的数值、指标文字，逐条按你给的截图录入。
 * - 折线用的月度序列，是「按截图里的曲线走势重建的示意数据」——
 *   截图只能看到形状、看不到每个点，所以这些数组负责还原走势，不保证逐月精确。
 * - 想换数据，只改这一支文件，页面排版不用动。
 */

/* ---------------------------------------------------------------- 工具 */

/** 通过若干锚点线性插值成一条 n 点曲线 */
const through = (anchors: [number, number][], n: number): number[] => {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    let a = anchors[0];
    let b = anchors[anchors.length - 1];
    for (let k = 0; k < anchors.length - 1; k++) {
      if (i >= anchors[k][0] && i <= anchors[k + 1][0]) {
        a = anchors[k];
        b = anchors[k + 1];
        break;
      }
    }
    const t = b[0] === a[0] ? 0 : (i - a[0]) / (b[0] - a[0]);
    out.push(a[1] + (b[1] - a[1]) * t);
  }
  return out;
};

/** 确定性伪随机（同一 seed 每次渲染完全一致） */
const lcg = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/** 锚点插值 + 一点噪声，看起来像真实序列 */
const curve = (seed: number, anchors: [number, number][], n: number, noise = 4): number[] => {
  const r = lcg(seed);
  return through(anchors, n).map((v) => v + (r() - 0.5) * noise);
};

const rolling = (data: number[], win: number): number[] =>
  data.map((_, i) => {
    const from = Math.max(0, i - win + 1);
    const slice = data.slice(from, i + 1);
    return slice.reduce((a, b) => a + b, 0) / slice.length;
  });

const ym = (y: number, m: number) => `${String(y).slice(2)}-${String(m).padStart(2, '0')}`;

/** 生成 n 个月的 YY-MM 标签 */
export const monthLabels = (startYear: number, startMonth: number, n: number): string[] => {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = startMonth - 1 + i;
    out.push(ym(startYear + Math.floor(t / 12), (t % 12) + 1));
  }
  return out;
};

/* ---------------------------------------------------------------- 00 封面 */

export const COVER_STATS = [
  {k: '51', u: '个月', label: '统计局月度数据'},
  {k: '1,270', u: '条', label: '行业月度记录'},
  {k: '217', u: '家', label: '已进入观察库'},
  {k: '435', u: '只', label: '收阳扫描标的'},
];

export const COVER_SOURCES: [string, string, string][] = [
  ['国家统计局', '规上工业利润 / 增加值', '月'],
  ['海关总署', '重点商品出口量值', '月'],
  ['巨潮资讯', '上市公司定期报告', '季'],
  ['央行 · 东财', 'DR007 / 两融 / 国债', '日'],
];

export const COVER_DESC = [
  '综合指数与 15 个大类的位置',
  '大类 → 三级行业 → 成分公司',
  '37 个行业 217 家入池',
  '20 项重点商品累计同比',
  '分行业税收增速',
  '一个合成的流动性指数',
  '五个宽基指数定牛熊',
  '新闻与公告的催化线索',
];

/* ---------------------------------------------------------------- 01 行业景气度 */

export const BOOM_NOTE =
  '数据来自国家统计局每月公布的规模以上工业分行业增加值同比增长与利润总额同比增长。景气度只使用官方口径增长率，不做主观评价；每月公布后点更新即可滚动最近 6 个月。';

export const BOOM_KPIS = [
  {label: '本地月度数据', value: '51 个月', note: '2022-05 至 2026-11 · 1,270 记录'},
  {label: '滚动窗口', value: '6 月', note: '横截面标准化'},
  {label: '最景气行业数', value: '5', note: '按景气度排序'},
  {label: '本期更新', value: '2026-11', note: '统计局月度公报'},
];

export type BoomRow = {
  name: string;
  boom: number;
  rev: number;
  revYoy: number | null;
  profitYoy: number | null;
  va: number | null;
  mom: number;
  months: number;
  latest: string;
  note?: string;
  spark: number[];
  revSpark: number[];
};

export const BOOM_ROWS: BoomRow[] = [
  {
    name: '计算机、通信和其他电子设备制造业',
    boom: 91.9,
    rev: 168467.3,
    revYoy: 21.4,
    profitYoy: 100.9,
    va: 21.9,
    mom: -2.4,
    months: 6,
    latest: '2026-11',
    spark: curve(11, [[0, 52], [5, 44], [10, 56], [15, 66], [19, 72], [23, 88]], 24, 5),
    revSpark: curve(12, [[0, 40], [6, 50], [12, 47], [18, 62], [23, 76]], 24, 4),
  },
  {
    name: '石油和天然气开采业',
    boom: 75,
    rev: 11208.8,
    revYoy: 17.6,
    profitYoy: 22.8,
    va: 9,
    mom: 4.18,
    months: 6,
    latest: '2026-11',
    spark: curve(21, [[0, 48], [6, 40], [12, 55], [18, 58], [23, 72]], 24, 5),
    revSpark: curve(22, [[0, 30], [6, 46], [12, 38], [18, 52], [23, 58]], 24, 5),
  },
  {
    name: '化学纤维制造业',
    boom: 71.9,
    rev: 8859,
    revYoy: 4.4,
    profitYoy: 87,
    va: null,
    mom: -10.22,
    months: 5,
    latest: '2026-10',
    note: '工业增加值未',
    spark: curve(31, [[0, 62], [6, 52], [12, 60], [18, 66], [23, 70]], 24, 5),
    revSpark: curve(32, [[0, 54], [6, 44], [12, 50], [18, 42], [23, 48]], 24, 5),
  },
  {
    name: '铁路、船舶、航空航天和其他运输设备制造业',
    boom: 71.9,
    rev: 15591.3,
    revYoy: 11.7,
    profitYoy: 9.1,
    va: 11.7,
    mom: -1.98,
    months: 6,
    latest: '2026-11',
    spark: curve(41, [[0, 40], [6, 52], [12, 66], [18, 72], [23, 84]], 24, 5),
    revSpark: curve(42, [[0, 36], [6, 48], [12, 44], [18, 58], [23, 66]], 24, 4),
  },
  {
    name: '燃气生产和供应业',
    boom: 69.4,
    rev: 18995.9,
    revYoy: 5.1,
    profitYoy: 16.8,
    va: null,
    mom: 5,
    months: 6,
    latest: '2026-10',
    note: '工业增加值未',
    spark: curve(51, [[0, 46], [6, 54], [12, 48], [18, 60], [23, 68]], 24, 5),
    revSpark: curve(52, [[0, 44], [6, 52], [12, 46], [18, 55], [23, 50]], 24, 4),
  },
];

/* ---------------------------------------------------------------- 02 单行业趋势 */

export const TREND_NAME = '计算机、通信和其他电子设备制造业';

const TREND_N = 53; // 2022-07 → 2026-11
export const TREND_LABELS = monthLabels(2022, 7, TREND_N);

const revenueCumulative = (() => {
  const out: number[] = [];
  let acc = 0;
  for (let i = 0; i < 59; i++) {
    // 2022-01 起，每年 1 月重新累计
    const m = (i % 12) + 1;
    if (m === 1) acc = 0;
    const base = 13400 + i * 38;
    const season = m <= 2 ? 0.82 : 1;
    acc += base * season;
    out.push(Math.round(acc));
  }
  return out;
})();

export const TREND = {
  boom: curve(101, [[0, 66], [3, 64], [6, 66], [9, 30], [12, 32], [15, 45], [18, 44], [20, 85], [23, 88], [26, 80], [28, 66], [31, 74], [34, 86], [37, 98], [39, 88], [43, 90], [46, 95], [52, 95]], TREND_N, 2.4),
  revenue: revenueCumulative.slice(6),
  profitYoy: curve(102, [[0, -4], [3, -12], [5, -52], [8, -18], [10, -2], [11, 0], [13, 210], [15, 78], [17, 14], [19, 2], [22, 0], [24, 6], [26, 242], [28, 90], [30, 38], [32, 10], [35, 0], [38, 8], [40, 96], [44, 92], [48, 100], [52, 100.9]], TREND_N, 6),
  valueAdd: curve(103, [[0, 11], [3, 6], [6, 0], [9, 2], [12, 10], [15, 9], [18, 14], [20, 9], [24, 13], [28, 9], [31, 9], [34, 13], [37, 14], [40, 15], [43, 18], [47, 16], [50, 22], [52, 21.9]], TREND_N, 1.1),
};

/* ---------------------------------------------------------------- 03 行业详情 · 电子通信 */

export const DETAIL_TABS = ['电子通信', '创新药', '有色金属', '国防军工', '化工', '机械设备', '房地产', '其它行业'];

export const CHIP_HEAD = '计算机、通信和其他电子设备制造业：景气度 91.9，利润增长 100.9%，对应 22 个申万三级行业';

export const CHIP_SUB = '数字芯片设计（850814）· 报告期 2026-09-30 · 成长型行业';

export const CHIP_KPIS = [
  {label: '成份公司', value: '41'},
  {label: '进入观察库', value: '20'},
  {label: '完整度不足', value: '0'},
  {label: '市值合计（亿元）', value: '55,684'},
];

export type Company = {
  rank: number;
  code: string;
  name: string;
  mcap: number;
  rev: number;
  np: number;
  revYoy: number;
  npYoy: number;
  gross: number;
  score: number;
  ipo: string;
};

export const CHIP_COMPANIES: Company[] = [
  {rank: 1, code: '688825.SH', name: '长鑫科技', mcap: 28748.92, rev: 26902.41, np: 13204.01, revYoy: 738.51, npYoy: 200, gross: 86.85, score: 94.38, ipo: '2026-07-27'},
  {rank: 2, code: '603986.SH', name: '兆易创新', mcap: 1884.18, rev: 2029.74, np: 1106.57, revYoy: 197.11, npYoy: 921.55, gross: 66.22, score: 93.12, ipo: '2016-08-18'},
  {rank: 3, code: '688525.SH', name: '佰维存储', mcap: 634.37, rev: 2171.72, np: 876.78, revYoy: 230.3, npYoy: 28728.12, gross: 51.42, score: 88.12, ipo: '2022-12-30'},
  {rank: 4, code: '688110.SH', name: '东芯股份', mcap: 343.83, rev: 329.23, np: 148.94, revYoy: 475.03, npYoy: 200, gross: 74.01, score: 87, ipo: '2021-12-10'},
  {rank: 5, code: '688766.SH', name: '普冉股份', mcap: 409.23, rev: 700.97, np: 155.49, revYoy: 389.05, npYoy: 2533.23, gross: 52.89, score: 86.75, ipo: '2021-08-23'},
  {rank: 6, code: '688256.SH', name: '寒武纪', mcap: 5458.83, rev: 952.64, np: 371.45, revYoy: 106.76, npYoy: 131.49, gross: 56.53, score: 79.75, ipo: '2020-07-20'},
  {rank: 7, code: '688802.SH', name: '沐曦股份', mcap: 1835.66, rev: 282.38, np: 63.9, revYoy: 128.45, npYoy: 200, gross: 54.99, score: 76.5, ipo: '2025-12-17'},
  {rank: 8, code: '688008.SH', name: '澜起科技', mcap: 2013.16, rev: 541.44, np: 323.71, revYoy: 33.44, npYoy: 98.32, gross: 66.17, score: 73.88, ipo: '2019-07-22'},
  {rank: 9, code: '688385.SH', name: '复旦微电', mcap: 384.1, rev: 356.4, np: 106.05, revYoy: 17.84, npYoy: 221.08, gross: 59.34, score: 73.75, ipo: '2021-08-04'},
  {rank: 10, code: '688795.SH', name: '摩尔线程', mcap: 1513.02, rev: 328.86, np: 3.77, revYoy: 319.15, npYoy: 200, gross: 53.71, score: 72.12, ipo: '2025-12-05'},
];

/* ---------------------------------------------------------------- 04 观察库 */

export const WATCH_NOTE =
  '当前使用巨潮资讯正式定期报告的本地提取缓存。观察库口径：命中行业排名，且综合得分严格大于 60。';

export const WATCH_KPIS = [
  {label: '三级行业', value: '37'},
  {label: '本期已公告公司', value: '702'},
  {label: '符合完整度要求', value: '699'},
  {label: '进入观察库', value: '217'},
];

export type WatchRow = {
  ind: string;
  code: string;
  name: string;
  model: string;
  rank: number;
  score: number;
  cover: string;
  mcap: number;
  rev: number;
  np: number;
  revYoy: number;
  npYoy: number;
  gross: number;
};

export const WATCH_ROWS: WatchRow[] = [
  {ind: '钴', code: '301219.SZ', name: '腾远钴业', model: '周期型行业', rank: 1, score: 100, cover: '100%', mcap: 122.85, rev: 957.29, np: 61.49, revYoy: 66.43, npYoy: -18.14, gross: 22.71},
  {ind: '其他生物制品', code: '688331.SH', name: '荣昌生物', model: '创新药行业（对称利润增长）', rank: 1, score: 97.76, cover: '100%', mcap: 489.8, rev: 676.38, np: 527.32, revYoy: 293.28, npYoy: 200, gross: 93.95},
  {ind: '化学制剂', code: '688192.SH', name: '迪哲医药', model: '创新药行业（对称利润增长）', rank: 1, score: 96.19, cover: '100%', mcap: 263.75, rev: 476.96, np: 363.88, revYoy: 713.5, npYoy: 200, gross: 99.22},
  {ind: '印制电路板', code: '600183.SH', name: '生益科技', model: '通用行业', rank: 1, score: 94.79, cover: '100%', mcap: 1991.3, rev: 3320.75, np: 672.74, revYoy: 61.1, npYoy: 175.36, gross: 35.36},
  {ind: '军工电子III', code: '002414.SZ', name: '高德红外', model: '通用行业', rank: 1, score: 94.71, cover: '100%', mcap: 419.81, rev: 587.59, np: 184.52, revYoy: 91.52, npYoy: 217.07, gross: 54.55},
  {ind: '数字芯片设计', code: '688825.SH', name: '长鑫科技', model: '成长型行业', rank: 1, score: 94.38, cover: '100%', mcap: 28748.92, rev: 26902.41, np: 13204.01, revYoy: 738.51, npYoy: 200, gross: 86.85},
  {ind: '数字芯片设计', code: '603986.SH', name: '兆易创新', model: '成长型行业', rank: 2, score: 93.12, cover: '100%', mcap: 1884.18, rev: 2029.74, np: 1106.57, revYoy: 197.11, npYoy: 921.55, gross: 66.22},
  {ind: '机器人', code: '688836.SH', name: '宇树科技', model: '通用行业', rank: 1, score: 92.65, cover: '100%', mcap: 2410.61, rev: 181.73, np: 38.67, revYoy: 55.71, npYoy: 270.54, gross: 54.02},
  {ind: '水泥制造', code: '600801.SH', name: '华新水泥', model: '规模型行业', rank: 1, score: 91.92, cover: '100%', mcap: 530.35, rev: 2968.95, np: 282.63, revYoy: 18.6, npYoy: 41.05, gross: 31.77},
  {ind: '钾肥', code: '000792.SZ', name: '盐湖股份', model: '周期型行业', rank: 1, score: 91.67, cover: '100%', mcap: 1133.98, rev: 1898.52, np: 894.03, revYoy: 58.37, npYoy: 90.09, gross: 72.64},
];

/* ---------------------------------------------------------------- 05 行业详情 · 创新药 */

export const PHARM_HEAD = '医药制造业：景气度 56.9，利润增长 3.3%，对应 6 个申万三级行业';

export const PHARM_SUBS: [string, string, string, string, string][] = [
  ['851511', '原料药', '化学制药', '医药生物', '42'],
  ['851512', '化学制剂', '化学制药', '医药生物', '108'],
  ['851521', '中药III', '中药II', '医药生物', '66'],
  ['851522', '血液制品', '生物制品', '医药生物', '7'],
  ['851523', '疫苗', '生物制品', '医药生物', '12'],
  ['851524', '其他生物制品', '生物制品', '医药生物', '33'],
];

export type PharmRow = {
  indId: string;
  ind: string;
  code: string;
  name: string;
  score: number;
  mcap: number;
  rev: number;
  np: number;
  revYoy: number;
  npYoy: number;
  gross: number;
  overseas?: string;
};

export const PHARM_COMPANIES: PharmRow[] = [
  {indId: '851524', ind: '其他生物制品', code: '688331.SH', name: '荣昌生物', score: 97.76, mcap: 489.8, rev: 676.38, np: 527.32, revYoy: 293.28, npYoy: 200, gross: 93.95},
  {indId: '851512', ind: '化学制剂', code: '688192.SH', name: '迪哲医药', score: 96.19, mcap: 263.75, rev: 476.96, np: 363.88, revYoy: 713.5, npYoy: 200, gross: 99.22},
  {indId: '851512', ind: '化学制剂', code: '688266.SH', name: '泽璟制药', score: 90.19, mcap: 204.65, rev: 153.65, np: 63.83, revYoy: 158.91, npYoy: 200, gross: 93.04},
  {indId: '851512', ind: '化学制剂', code: '688428.SH', name: '诺诚健华', score: 90.03, mcap: 405.44, rev: 209.91, np: 65.57, revYoy: 88.21, npYoy: 200, gross: 91.19},
  {indId: '851524', ind: '其他生物制品', code: '688336.SH', name: '三生国健', score: 75.44, mcap: 282.22, rev: 139.25, np: 58.75, revYoy: 24.77, npYoy: 38.24, gross: 81.19},
  {indId: '851524', ind: '其他生物制品', code: '301080.SZ', name: '百普赛斯', score: 75.21, mcap: 148.56, rev: 80.06, np: 16.16, revYoy: 30.61, npYoy: 19.84, gross: 90.28, overseas: '63.76%(5.34亿)'},
];

/* ---------------------------------------------------------------- 06 收阳观察 */

export const YANG_FILTERS =
  '筛选口径：近 40 个交易日（约两个月）未创 250 日新低；近 15 个交易日收阳线占比 > 55%；近 10 个交易日收阳日成交额均值 > 收阴日均值 15% 以上；近 3 日成交额均值 > 前 3 日均值。';

export const YANG_KPIS = [
  {label: '收阳放量标的', value: '8'},
  {label: '扫描标的', value: '435 只'},
  {label: '数据日期', value: '2026-12-28'},
];

export const YANG_ROWS: {code: string; name: string; ind: string; model: string; score: number; ratio: number; amt: number; vol: number}[] = [
  {code: '688265.SH', name: '南模生物', ind: '医疗研发外包', model: '创新药行业（对称利润增长）', score: 51.03, ratio: 73.3, amt: 2.27, vol: 2.6},
  {code: '603298.SH', name: '杭叉集团', ind: '工程机械整机', model: '规模型行业', score: 72.78, ratio: 60, amt: 1.29, vol: 1.47},
  {code: '000408.SZ', name: '藏格矿业', ind: '钾肥', model: '周期型行业', score: 58.33, ratio: 60, amt: 1.35, vol: 1.43},
  {code: '600562.SH', name: '国睿科技', ind: '军工电子III', model: '通用行业', score: 75.7, ratio: 60, amt: 1.5, vol: 1.32},
  {code: '000528.SZ', name: '柳工', ind: '工程机械整机', model: '规模型行业', score: 66.11, ratio: 80, amt: 1.68, vol: 1.24},
  {code: '301333.SZ', name: '诺思格', ind: '医疗研发外包', model: '创新药行业（对称利润增长）', score: 43.12, ratio: 66.7, amt: 1.31, vol: 1.23},
  {code: '603115.SH', name: '海星股份', ind: '电子化学品III', model: '通用行业', score: 52.97, ratio: 66.7, amt: 1.25, vol: 1.12},
  {code: '603132.SH', name: '金徽股份', ind: '铅锌', model: '周期型行业', score: 62.78, ratio: 66.7, amt: 1.18, vol: 1.05},
];

export const YANG_STRONG: {code: string; name: string; ind: string; model: string; score: number; days: number}[] = [
  {code: '603259.SH', name: '药明康德', ind: '医疗研发外包', model: '创新药行业（对称利润增长）', score: 90.73, days: 12},
  {code: '000425.SZ', name: '徐工机械', ind: '工程机械整机', model: '规模型行业', score: 79.72, days: 12},
];

/* ---------------------------------------------------------------- 07 海关数据 */

export const CUSTOMS_NOTE =
  '数据源：海关总署月度公报「重点出口商品量值（人民币值）」，单位亿元；同比为累计金额比上年同期（±%）。自动更新优先走月报正式版，失败时回退英文站。';

export const CUSTOMS_FOOT =
  '重点出口商品累计金额同比走势（1–N 月累计，跨年 2 月重新累计；固定展示集成电路、光电技术、印刷电路、生命科学技术、医疗仪器及器械、变压器、蓄电池、汽车、通用机械设备）。';

const CUS_N = 27; // 2024-08 → 2026-10，每月一点
export const CUSTOMS_LABELS = monthLabels(2024, 8, CUS_N);

export const CUSTOMS_SERIES: {name: string; color: string; data: number[]}[] = [
  {name: '集成电路', color: '#4C8FE0', data: curve(201, [[0, -20], [4, -4], [8, 6], [10, 3], [12, 30], [14, 26], [16, 22], [18, 44], [20, 70], [22, 86], [24, 96], [26, 104]], CUS_N, 4)},
  {name: '光电技术', color: '#67B7E8', data: curve(202, [[0, -4], [6, 9], [12, 8], [18, 6], [26, 7]], CUS_N, 2)},
  {name: '印刷电路', color: '#E0584C', data: curve(203, [[0, -2], [5, -24], [10, 14], [12, 22], [14, 30], [18, 26], [22, 30], [26, 34]], CUS_N, 3)},
  {name: '生命科学技术', color: '#E79AA8', data: curve(204, [[0, -42], [6, -22], [12, -8], [18, 0], [22, 6], [26, 10]], CUS_N, 3)},
  {name: '医疗仪器及器械', color: '#57B2A6', data: curve(205, [[0, -2], [6, 10], [12, 16], [18, 10], [22, 14], [26, 12]], CUS_N, 2.5)},
  {name: '变压器', color: '#8FCB8B', data: curve(206, [[0, 10], [5, 26], [10, 33], [14, 28], [18, 32], [22, 30], [26, 30]], CUS_N, 2)},
  {name: '蓄电池', color: '#E89A4B', data: curve(207, [[0, 80], [5, 62], [9, 30], [12, 26], [16, 20], [20, 28], [23, 30], [26, 32]], CUS_N, 4)},
  {name: '汽车', color: '#D8C34A', data: curve(208, [[0, 76], [3, 120], [5, 110], [8, 80], [10, 44], [12, 50], [14, 56], [17, 44], [20, 50], [23, 38], [26, 42]], CUS_N, 4)},
  {name: '通用机械设备', color: '#8E7BD8', data: curve(209, [[0, 4], [4, 0], [8, 2], [11, 36], [13, 22], [16, 2], [19, 4], [22, 8], [26, 10]], CUS_N, 3)},
];

/* ---------------------------------------------------------------- 08 国税数据 */

const TAX_N = 56; // 2022-04 → 2026-11，按月
export const TAX_LABELS = monthLabels(2022, 4, TAX_N);

/** X 轴只标年初（YY-01），其余留空，避免 56 个标签挤在一起 */
export const TAX_XLABELS = TAX_LABELS.map((lb) => (lb.slice(3) === '01' ? lb : ''));

/** 年内逐月累加、跨年归零：annual 为当年全年合计，ramp 为到该月末的累计比例 */
const TAX_RAMP = [0.09, 0.17, 0.25, 0.33, 0.41, 0.49, 0.57, 0.65, 0.73, 0.81, 0.9, 1];

const cumSeries = (annual: Record<number, number>): number[] =>
  TAX_LABELS.map((lb) => {
    const y = 2000 + Number(lb.slice(0, 2));
    const m = Number(lb.slice(3, 5));
    return Math.round((annual[y] ?? 0) * TAX_RAMP[m - 1]);
  });

export const TAX_VAT = {
  bars: cumSeries({2022: 45000, 2023: 68000, 2024: 67500, 2025: 70700, 2026: 74442}),
  line: curve(601, [[0, 14], [4, 4], [8, -18], [9, -20], [11, 100], [14, 92], [17, 60], [20, 20], [24, 10], [29, 4], [33, 9], [38, 5], [41, 3], [45, 6], [47, 13], [50, 16], [53, 12], [55, 5.3]], TAX_N, 1.6),
};

export const TAX_EIT = {
  bars: cumSeries({2022: 36000, 2023: 42000, 2024: 42680, 2025: 44684, 2026: 47142}),
  line: curve(602, [[0, 9], [4, 3], [8, -2], [11, 9], [14, 10], [17, 2], [20, -7], [24, -6], [27, -2], [30, 2], [33, 5], [36, 1], [39, 3], [42, -3], [44, 2], [47, 6], [50, 7], [53, 6], [55, 5.5]], TAX_N, 1.1),
};

export const TAX_KPIS = [
  {label: '最新累计同比（2026-11）', value: '+5.3%', note: '国内增值税', color: '#CF4B41'},
  {label: '最新累计金额（2026-11）', value: '66,998 亿元', note: '国内增值税'},
  {label: '最新累计同比（2026-11）', value: '+5.5%', note: '企业所得税', color: '#CF4B41'},
  {label: '最新累计金额（2026-11）', value: '42,428 亿元', note: '企业所得税'},
];

export const TAX_VAT_FOOT =
  '蓝色柱为财政部《财政收支情况》中的国内增值税累计金额（亿元，左轴），红色曲线为累计同比（%，右轴）。与生产经营活动和工业景气度相关性较强，仅作原始观察，不参与流动性指数合成。口径提示：2022 年 4–11 月的官方同比为「扣除留抵退税因素后」口径——当年集中退还以前积存进项税，财政账面税收少一截，剔除后的同比更能反映真实经营变化。';

export const TAX_EIT_FOOT =
  '蓝色柱为企业所得税累计金额（亿元，左轴），红色曲线为累计同比（%，右轴）。与企业盈利、工业利润总额相关性较强，同样只作原始观察；跨年 1 月重新累计，年初的低柱是口径重置，不是断崖。';

/* ---------------------------------------------------------------- 09 流动性指数 */

export const LIQ_N = 32; // 2024-05 → 2026-12
export const LIQ_LABELS = monthLabels(2024, 5, LIQ_N);

const LIQ_CORE = curve(301, [[0, -0.1], [3, 0.1], [5, 0.55], [7, 0.8], [9, 0.55], [11, 0.15], [13, -0.05], [15, -0.25], [17, 0.05], [19, 0.3], [21, 0.0], [23, 0.35], [25, 0.1], [27, -0.3], [29, -0.45], [30, -0.35], [31, -0.2]], LIQ_N, 0.05);

const LIQ_MEAN = rolling(LIQ_CORE, 8);

/** 52 周 10%–90% 分位带：以滚动均值为中心，带宽从 0 逐步张开到 ±0.5 */
const bandW = (i: number) => (i < 5 ? 0.04 : i < 14 ? 0.04 + (0.46 * (i - 5)) / 9 : 0.5);

export const LIQ_INDEX = {
  data: LIQ_CORE,
  band: {
    lo: LIQ_MEAN.map((v, i) => v - bandW(i)),
    hi: LIQ_MEAN.map((v, i) => v + bandW(i)),
  },
  mean: LIQ_MEAN,
};

export const LIQ_KPIS = [
  {label: '最新值', value: '-0.20'},
  {label: '较上期', value: '-0.02'},
  {label: '近一年分位', value: '27%'},
  {label: '数据截至', value: '2026-12-25'},
];

export const LIQ_FOOT =
  '趋势：较上期基本持平。指数是同向化指标的加权 z 分，0 代表近一年均值水平，越大越宽松；灰带为过去 52 周 10%–90% 分位区间，虚线为同期滚动均值。';

export const LIQ_METHOD =
  '口径：先按指标同向化（宽松 = 数值变大），再按滚动窗口做 z 分标准化，最后分组加权。短端：DR007、两融余额及其同比，反映银行间短端资金价格与场内杠杆；长端：信用货币长期利率与增速，纳入 M1-M2 同比剪刀差、M2 同比、社融存量同比与十年期国债收益率。';

/* ---------------------------------------------------------------- 09 两融与国债 */

export const MARGIN_N = 36; // 2024-01 → 2026-12
export const MARGIN_LABELS = monthLabels(2024, 1, MARGIN_N);

export const MARGIN = {
  bars: curve(401, [[0, 1.55], [6, 1.47], [12, 1.72], [18, 1.9], [21, 2.35], [24, 2.72], [28, 2.78], [31, 2.75], [33, 2.4], [35, 2.2]], MARGIN_N, 0.03),
  line: curve(402, [[0, 4], [9, 6], [13, 20], [15, 14], [17, 12], [20, 45], [22, 62], [23, 74], [24, 45], [26, 26], [28, 22], [30, 18], [31, 10], [32, -8], [34, -18], [35, -20]], MARGIN_N, 1.4),
};

export const CGB_N = 36;
export const CGB_LABELS = monthLabels(2024, 1, CGB_N);

export const CGB10Y = {
  data: curve(403, [[0, 2.56], [3, 2.32], [6, 2.24], [9, 2.02], [12, 1.68], [15, 1.62], [18, 1.85], [21, 1.8], [24, 1.72], [27, 1.68], [30, 1.72], [33, 1.6], [35, 1.52]], CGB_N, 0.02),
  ref: 1.5,
};

/* ---------------------------------------------------------------- 10-12 牛熊估算 */

export const BULL_BEAR = {
  score: -46.8,
  state: '熊市',
  breadth: '0%',
  value: -47.1,
  growth: -84.2,
  asOf: '2026-12-28',
};

export const GAUGE_ZONES = [
  {from: -100, to: -30, label: '熊市', color: '#2C7A4B'},
  {from: -30, to: 70, label: '震荡市', color: '#44535D'},
  {from: 70, to: 100, label: '牛市', color: '#B23A2E'},
];

export const GAUGE_NOTE = '卡尺色带按目标占比划分：熊市 35%（70 格）、震荡 50%（100 格）、牛市 15%（30 格）。';

export const BULL_NOTE = `数据截至 ${BULL_BEAR.asOf}：上证 50、沪深 300、中证 500、创业板指、科创 50；三因子按 1250 日滚动分位标准化，广度以乘法调节置信度，状态基于量化信号。`;

export const FACTORS: {k: string; v: string; note: string}[] = [
  {k: '偏离度', v: '收盘 / 60 日均线 − 1', note: '短期位置，太快就扣分'},
  {k: '60 日均线方向', v: '均线斜率', note: '中期趋势，决定加减仓节奏'},
  {k: '120 日均线方向', v: '长周期斜率', note: '大方向，过滤掉反弹噪声'},
];

export const INDEX_WEIGHTS: {name: string; weight: number; role: string}[] = [
  {name: '上证 50', weight: 0.2, role: '大盘价值'},
  {name: '沪深 300', weight: 0.24, role: '大盘价值'},
  {name: '中证 500', weight: 0.18, role: '中盘'},
  {name: '创业板指', weight: 0.19, role: '成长'},
  {name: '科创 50', weight: 0.19, role: '成长'},
];

export const HIST_N = 84; // 2020-01 → 2026-12
export const HIST_LABELS = monthLabels(2020, 1, HIST_N);

export const HIST_SCORE = curve(501, [[0, 0], [6, -2], [9, -58], [12, -45], [15, -20], [18, -5], [20, 48], [22, 12], [24, -40], [27, -55], [30, -45], [33, 20], [36, 48], [38, -15], [40, -40], [43, 45], [45, 60], [47, 40], [49, 98], [51, 100], [53, 55], [55, 30], [57, 72], [59, 100], [61, 60], [63, 100], [65, 62], [67, 60], [69, 20], [71, 40], [73, 30], [75, 0], [77, -30], [79, -40], [81, -60], [83, -46.8]], HIST_N, 5).map((v) => Math.max(-100, Math.min(100, v)));

/* ---------------------------------------------------------------- 13 沪深 300 期货 */

export const FUT_N = 104; // 2025-01 → 2026-12，按周
export const FUT_LABELS = (() => {
  const out: string[] = [];
  for (let i = 0; i < FUT_N; i++) {
    const m = 1 + Math.floor((i / FUT_N) * 24);
    out.push(ym(2025 + Math.floor(m / 12), (m % 12) + 1));
  }
  return out;
})();

const FUT_CLOSE = curve(601, [[0, 3980], [8, 4120], [16, 3900], [24, 4020], [30, 4150], [36, 3880], [44, 4010], [52, 4230], [60, 3950], [68, 3820], [76, 3900], [84, 3700], [92, 3620], [96, 3560], [104, 3640]], FUT_N, 26);

export const FUTURES = {
  close: FUT_CLOSE,
  ma: rolling(FUT_CLOSE, 12),
  last: 3640,
  maLast: Math.round(rolling(FUT_CLOSE, 12)[FUT_N - 1]),
};

/* ---------------------------------------------------------------- 14 结语 */

export const OUTRO_CHIPS = [
  {k: '景气度 91.9', v: 'AI 硬件', color: '#6BA97C'},
  {k: '流动性 -0.20', v: '偏紧', color: '#E08A3C'},
  {k: '牛熊综合分', v: '-46.8', color: '#CF4B41'},
];

/** 结语那句话：写 "\n" 就换行（第一行是主句，后面的行自动变小、变青） */
export const OUTRO_LINE = '景气在 AI 硬件，钱被汪汪队割走了。\n等风来……';
/** 下面那句补充，原来删掉过，改成一句"所以" */
export const OUTRO_PUNCH = '所以，股票交易不能只看基本面，还有资金博弈。';
export const OUTRO_FOOT =
  '口径：数据为 2026 年 11–12 月快照，表格数值取自小程序截图；曲线为按截图走势重建的示意数据。不构成任何投资建议。';
