import {FrameScene} from '../components/SceneFrame';

export type PageKind =
  | 'cover'
  | 'boom'
  | 'trend'
  | 'detail'
  | 'pharm'
  | 'watch'
  | 'yang'
  | 'customs'
  | 'tax'
  | 'liq'
  | 'funding'
  | 'bull'
  | 'factor'
  | 'hist'
  | 'futures'
  | 'outro';

export type PageScene = FrameScene & {kind: PageKind; duration: number};

export const PAGE_URL = 'modelscope.cn/studios/SebastienKwg';

/**
 * 一页一个页面，顺序就是成片顺序：
 * 封面 → 景气度 → 单行业 → 行业详情（电子通信 / 创新药）→ 观察库 → 收阳
 *      → 海关 → 国税 → 流动性（指数 / 两融）→ 牛熊（卡尺 / 因子 / 历史 / 期货）→ 结语
 */
export const PAGE_SCENES: PageScene[] = [
  {
    no: '00',
    title: '总览',
    url: PAGE_URL,
    caption: '这是一个经济基本面分析的小程序：用统计局的月度数据估算行业景气度。',
    kind: 'cover',
    duration: 230,
  },
  {
    no: '01',
    title: '行业景气度',
    url: PAGE_URL,
    caption: '2026 年最景气的是 AI 硬件为核心的计算机、电子、通信。',
    kind: 'boom',
    duration: 270,
  },
  {
    no: '02',
    title: '单行业四条线',
    url: PAGE_URL,
    caption: '一个行业拆开看四条线：景气度、营收、利润增速、增加值增速。',
    kind: 'trend',
    duration: 250,
  },
  {
    no: '03',
    title: '行业详情',
    url: PAGE_URL,
    caption:
      '电子通信行业大类拆成 22 个申万三级行业，\n导入成分公司，再批量抓取财报。',
    kind: 'detail',
    duration: 290,
  },
  {
    no: '04',
    title: '行业详情·创新药',
    url: PAGE_URL,
    caption: '重点关注电子通信、创新药、有色金属、国防军工，其余子行业手动拉取。',
    kind: 'pharm',
    duration: 260,
  },
  {
    no: '05',
    title: '观察库',
    url: PAGE_URL,
    caption: '排名靠前的公司进入观察库，37 个三级行业共 217 家。',
    kind: 'watch',
    duration: 270,
  },
  {
    no: '06',
    title: '收阳放量',
    url: PAGE_URL,
    caption: '观察库里再按日线价格和量能，筛出连续收阳并且放量的标的。',
    kind: 'yang',
    duration: 240,
  },
  {
    no: '07',
    title: '海关出口',
    url: PAGE_URL,
    caption:
      '海关 20 项重点出口商品的累计同比：\n集成电路 +104%，印证电子通信的高景气度。',
    kind: 'customs',
    duration: 280,
  },
  {
    no: '08',
    title: '国税数据',
    url: PAGE_URL,
    caption: '再用增值税、企业所得税的累计金额与同比，验证宏观经济状况。',
    kind: 'tax',
    duration: 250,
  },
  {
    no: '09',
    title: '流动性指数',
    url: PAGE_URL,
    caption: 'DR007、两融、十年国债、M1/M2、社融，合成一个流动性指数。',
    kind: 'liq',
    duration: 250,
  },
  {
    no: '10',
    title: '两融与国债',
    url: PAGE_URL,
    caption: '长短期分两组：短端是资金价格和风偏，长端是信用货币与无风险利率。',
    kind: 'funding',
    duration: 250,
  },
  {
    no: '11',
    title: '牛熊估算',
    url: PAGE_URL,
    caption: '股市风险大，所以加了风险提醒和牛熊估算：五个宽基指数，三条均线因子。',
    kind: 'bull',
    duration: 260,
  },
  {
    no: '12',
    title: '因子与权重',
    url: PAGE_URL,
    caption: '每个因子取 1250 日分位，归一化到 -100 至 100 再加权。',
    kind: 'factor',
    duration: 250,
  },
  {
    no: '13',
    title: '历史综合分',
    url: PAGE_URL,
    caption: '再用站上 60 日均线的比例调节置信度，判定熊市、震荡市还是牛市。',
    kind: 'hist',
    duration: 250,
  },
  {
    no: '14',
    title: '股指期货',
    url: PAGE_URL,
    caption: '叠加沪深 300 股指期货的日 K 线与 60 日均线，用来反映牛熊趋势。',
    kind: 'futures',
    duration: 230,
  },
  {
    no: '15',
    title: '小结',
    url: PAGE_URL,
    caption: '',
    kind: 'outro',
    duration: 350,
  },
];

export const PAGE_TOTAL = PAGE_SCENES.reduce((a, s) => a + s.duration, 0);
