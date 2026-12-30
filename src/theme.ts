/**
 * 两套配色：dark（原始深色电影感）和 light（浅色暖亮，配官网浅底内嵌播放）。
 *
 * 组件里一律只写 `COLORS.xxx`，不要写死色值；切主题时由 `setPalette()` 换掉整张调色板，
 * 所有页面会在同一帧里换肤，不需要改任何页面代码。
 */

const DARK = {
  bg: '#080F15',
  bgBottom: '#040A0E',
  cyan: '#4FD1C5',
  cyanSoft: '#8FE3DA',
  cyanDim: '#2B6E6A',
  line: '#1B3742',
  text: '#E8F3F6',
  muted: '#7C97A4',
  amber: '#F5B942',

  /* 看板专用：面板、表线、涨跌色，以及页签的八个颜色（对标截图） */
  panel: 'rgba(17,28,37,0.72)',
  panelSoft: 'rgba(79,209,197,0.035)',
  panelLine: '#1D3644',
  red: '#E0584C',
  redDim: '#8C3A34',
  green: '#6BA97C',
  blue: '#4A8FD6',
  violet: '#8B6BD9',
  gold: '#D2B03C',

  /* 主题相关的小件：亮底芯片上的深字、提示条正文、字幕框底、浮层底、结语补白 */
  ink: '#0A1116',
  noteText: 'rgba(232,243,246,0.86)',
  captionBg: 'rgba(8,16,22,0.92)',
  punch: '#B7CDD6',
  tooltipBg: '#0C141B',
};

/** 浅色暖亮：背景跟官网的浅青白走，卡片用白，重色压到青绿+琥珀上 */
const LIGHT: typeof DARK = {
  bg: '#F5FBFC',
  bgBottom: '#E8F5F6',
  cyan: '#0E9187',
  cyanSoft: '#123E48',
  cyanDim: '#7BAFB1',
  line: '#D6E8EA',
  text: '#12313C',
  muted: '#69838C',
  amber: '#C97A12',

  panel: 'rgba(255,255,255,0.94)',
  panelSoft: 'rgba(14,145,135,0.05)',
  panelLine: '#DBEAEC',
  red: '#CF4B41',
  redDim: '#E3B0AA',
  green: '#2E8B57',
  blue: '#2F72BE',
  violet: '#7A57C8',
  gold: '#A8811A',

  ink: '#0A1116',
  noteText: 'rgba(18,49,60,0.88)',
  captionBg: 'rgba(255,255,255,0.96)',
  punch: '#3D6570',
  tooltipBg: '#FFFFFF',
};

export type Palette = typeof DARK;
export type PaletteName = 'dark' | 'light';

let active: Palette = DARK;

/** 换肤：组件在渲染时读 COLORS，所以只要在页面渲染前调一次就够 */
export const setPalette = (name: PaletteName) => {
  active = name === 'light' ? LIGHT : DARK;
};

export const currentPalette = (): PaletteName => (active === LIGHT ? 'light' : 'dark');
export const PALETTES = {dark: DARK, light: LIGHT};

/** 直接读 COLORS.xxx 时，永远取当前这套调色板 */
export const COLORS: Palette = new Proxy({} as Palette, {
  get: (_t, key: string) => (active as unknown as Record<string, string>)[key],
});

/** 给十六进制色加透明度，替代到处写 rgba(...) 的硬编码 */
export const alpha = (hex: string, a: number): string => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export const FONT_MONO =
  '"Noto Sans Mono CJK SC", "JetBrains Mono", "SFMono-Regular", Menlo, Consolas, monospace';

export const FONT_SANS =
  '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif';

export const LAYOUT = {
  width: 1920,
  height: 1080,
  padX: 88,
  headerY: 58,
  ruleY: 132,
};
