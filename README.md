# Remotion 技术讲解视频 · 最小可运行骨架

一条 30 秒、1920×1080、30fps 的深色技术讲解片，风格参考「代码渲染」类技术视频：
左上编号标题、右上 URL 胶囊、细分隔线、圆角容器 + 标签、底部烧录字幕。

这条骨架后来长成了主项目：**「宏观与行业景气动态观察看板」讲解片**，16 幕、1920×1080/30fps、3546 帧 ≈ 118 秒，带 16 条 AI 旁白，有深色（`ChinaPages`）和浅色暖亮（`ChinaPagesLight`）两版，成片 `out\china-pages.mp4` / `out\china-macro-analysis.mp4`。骨架本身只当模板留着。

已经在这台机器上跑通：`npm install` → 渲染静帧 → 渲染整片。

## 一、需要什么

| 必需 | 说明 |
|---|---|
| Node.js ≥ 18（**本机 v24.24.0**，npm 11.21.3） | Remotion 本质是跑一个 React 项目。18 / 20 / 22 / 24 都能跑，别用 16 |
| npm（或 pnpm / yarn） | 装依赖 |
| Chrome Headless Shell | Remotion 用它逐帧截图再编码，**不用装 Chrome，一条命令自动下**（约 100MB） |
| 中文字体 | 系统里要有 Noto Sans CJK / 苹方 / 微软雅黑之一，否则中文会变方块（Windows 11 自带微软雅黑） |

**渲染视频不需要** ffmpeg、PR、AE、显卡，CPU 够就行（本机 i7-1360P / 12 核 16 线程 / 32 GB，整片 118 秒约 5 分钟，≈ 每帧 0.1 秒）。
**但重做旁白要用 ffmpeg + ffprobe**：`scripts/trim_narration.py` 靠它量出真正的说话起止再精裁静音，量成片时长、抽帧核画面也都用它。

```bash
node -v                        # 本机 v24.24.0；18 以上都行
npx remotion browser ensure    # 首次必做：下载 Headless Shell
```

## 一之补、换一台机器，先装这些

新电脑上做这个项目（或别的 Remotion 项目）要装的东西，按下面的清单一次装完；`winget` 命令在 Windows 11 自带，装完记得**重开一个终端**让 PATH 生效。

| 工具 | 干什么用 | 一条命令装 | 装完验证 |
|---|---|---|---|
| **Node.js 24 LTS** | 跑 Remotion、npm、所有前端工具链 | `winget install OpenJS.NodeJS.24` | `node -v` → v24.x，`npm -v` → 11.x |
| **Git for Windows** | 版本管理、clone gitee/github 仓库（自带 Git Bash） | `winget install Git.Git` | `git --version` |
| **VS Code** | 改代码、看 diff（`code .` 直接开当前目录） | `winget install Microsoft.VisualStudioCode` | `code --version` |
| **ffmpeg（full build）** | 旁白精裁、量音频/视频时长、抽帧查画面 | `winget install Gyan.FFmpeg` | `ffmpeg -version`、`ffprobe -version` |
| **Python 3.13** | 只在要**重新生成 AI 旁白**时才需要（edge-tts） | `winget install Python.Python.3.13` | `py -3.13 --version` |
| （可选）**nvm-windows** | 一台机器要多个 Node 版本时用它切 | `winget install CoreyButler.NVMforWindows` | `nvm version` |

**不用装**：Chrome / Chromium（Remotion 自己下 Headless Shell）、PR / AE / 剪映、显卡驱动以外的任何东西。

装完三步把这个项目跑起来：

```powershell
git clone https://gitee.com/SebastienKwg/remotion-tech-explainer.git
cd remotion-tech-explainer
npm install
npx remotion browser ensure      # 首次：下 Headless Shell，约 100MB
npm run dev                      # 打开 Studio 预览
```

四个容易踩的坑：

1. **PATH 没生效**：winget 装完不重开终端，`node` 会找不到。自查 `where.exe node`，第一条应该是 `C:\Program Files\nodejs\node.exe`。（顺带一提：我这台机器上如果从某些内嵌运行时里跑，`node -v` 会显示 22，那是别的程序带的 Node，不是系统那个 24。）
2. **Python 别用微软商店别名**：直接敲 `python` 可能跳到应用商店的占位程序。用 `py -3.13` 或写全路径。
3. **装 Python 包一律进 venv**：这台机器上 `pip install --user` 是被系统禁掉的（报 "User site-packages are disabled"），全局 `pip install` 又常撞权限错误。`py -3.13 -m venv .venv` 之后用 `.\.venv\Scripts\pip` 装，最省事。
4. **磁盘要留够**：`node_modules` 约 1.1 GB，Remotion 的 Chromium 缓存几百 MB，成片几十 MB，留 5 GB 富余比较稳。

**换机器时不用带**：`node_modules/`（`npm install` 重建）、`out/`（重渲即可），两者都在 `.gitignore` 里。仓库只有 90 个文件 / 2.7 MB。

本机实测环境（写文档时）：Windows 11 专业版 build 26300 · i7-1360P 12 核 16 线程 · 32 GB · Node v24.24.0 · npm 11.21.3 · Git 2.56.0 · ffmpeg 9.1 full build · Python 3.11.6 / 3.15.3（旁白 venv 建在 3.13 上）。

## 二、目录结构

```
remotion-tech-explainer/
├── package.json
├── tsconfig.json
├── remotion.config.ts          # 渲染参数（图片格式、并发数）
├── public/                     # 放配音、图片等静态素材
├── out/                        # 渲染产物
└── src/
    ├── index.ts                # 入口：registerRoot
    ├── Root.tsx                # 注册片子：id + 组件 + 时长 + 画布尺寸
    ├── theme.ts                # 颜色、字体、边距 —— 改配色只改这里
    ├── data/
    │   ├── scenes.ts           # 每一幕的：编号 / 标题 / URL / 字幕 / 用哪个画面
│   ├── chinaPages.ts       # 「看板」版 16 幕的元数据（标题、字幕、时长、用哪个页面）
│   └── chinaData.ts        # 「看板」版全部数字，改内容只改这里
    ├── components/
    │   ├── SceneFrame.tsx      # 每一幕共用的外框（标题、胶囊、分隔线、字幕）
    │   ├── PageShell.tsx       # 看板版外框：顶部彩色页签 + 内容区
    │   ├── Board.tsx           # 看板组件库：Table / Spark / LineChart / MultiLine / BarLine / Gauge / Kpi / Note / Btn
    │   └── Pieces.tsx          # Chip 标签 / Panel 容器 / Pop 入场动画
    ├── scenes/
    │   ├── PodScene.tsx        # 旧版 01 一个 Pod + 问号
    │   ├── IdleScene.tsx       # 旧版 02 空转比例条
    │   ├── ResumeScene.tsx     # 旧版 03 快照 → 对象存储 → 恢复
    │   └── pages/              # 看板版 16 个页面（CoverScene、BoomPage、TrendPage … TaxPage）
    └── compositions/
        ├── TechExplainer.tsx   # 用 <Series> 把旧三幕串起来
        └── ChinaPages.tsx      # 把看板 16 幕串起来
```

## 三、跑起来

```bash
cd remotion-tech-explainer
npm install

npm run dev        # 打开 Studio（浏览器预览，可拖动时间轴）
npm run still      # 导出一张静帧检查排版
npm run render     # 注意：出的是旧骨架片 out/tech-explainer.mp4，不是看板片
```

Studio 里有四部片子：`TechExplainer`（旧的三幕骨架）、`DentalSourcing`（牙科那条），以及看板片的深浅两版——`ChinaPages`（深色）和 `ChinaPagesLight`（浅色暖亮），各 16 幕。改看板看第七章。

看板两版的真实渲染命令（**`npm run render` 跑不到它们**）：

```powershell
npx remotion render src/index.ts ChinaPages      out\china-pages.mp4
npx remotion render src/index.ts ChinaPagesLight out\china-macro-analysis.mp4
```

只想看某几秒：

```bash
npx remotion render src/index.ts TechExplainer out/clip.mp4 --frames=0-150
```

## 四、怎么改成你自己的内容

1. **改文案**：只动 `src/data/scenes.ts`，加一条就多一幕，`SCENE_DURATION` 控制每幕 10 秒。
2. **换配色**：动 `src/theme.ts`，`cyan` 一改整片跟着变。
3. **换图形**：在 `src/scenes/` 里新建组件，用普通的 div / SVG 画，然后在 `TechExplainer.tsx` 的 `renderScene` 里挂上。
4. **加长片**：幕数 × 每幕帧数 = 总帧数，`Root.tsx` 会自动算，不用手改。

## 五、配音（AI 旁白）与字幕

`ChinaPages` 每一幕都配了 AI 旁白，**和画面里的烧录字幕同时存在**：字幕不去掉，旁白只是多出来的一条音轨。

- **音频在哪**：`public/audio/<幕号>.mp3`，一页一条，`00.mp3` … `15.mp3`。
- **怎么生成**：`scripts/make_narration.py` 直接读 `src/data/chinaPages.ts` 里的 `caption`，逐条合成，所以改完文案重跑一遍就换音，不用手工对文件。合成完再跑 `scripts/trim_narration.py` 剪掉首尾静音（它先用 `silencedetect` 量出真正的说话起止，再精确裁切，语音前留 0.06 秒、语音后留 0.14 秒，尾音不会被剪断）。
  ```powershell
  py -3.13 -m venv .venv                                # 只第一次；用 py 启动器，别直接敲 python
  .\.venv\Scripts\pip install edge-tts
  .\.venv\Scripts\python scripts\make_narration.py
  .\.venv\Scripts\python scripts\trim_narration.py
  ```
  虚拟环境放项目内的 `.venv/`（已在 `.gitignore` 里，不会进仓库）。**换机器时要重建**，不能照搬：以前本机用的是 `%TEMP%\tts-venv`，那是拿某个内嵌 Python 3.13 建的，路径绑死在别人机器上。
  原始未剪的音频落在 `public/audio/`，进成品前先挪到 `public/audio_raw/`（`trim_narration.py` 就是从这个目录读），干净版再写回 `public/audio/`。
  音色默认 `zh-CN-YunxiNeural`（清亮年轻男声、访谈感），语速 `-4%`；想换成纪录片腔改 `VOICE` 为 `zh-CN-YunjianNeural`，播音腔用 `zh-CN-YunyangNeural`，女声 `zh-CN-XiaoxiaoNeural`。
- **怎么接进画面**：`src/compositions/ChinaPages.tsx` 每幕末尾一句 `<Audio src={staticFile(`audio/${scene.no}.mp3`)} />`，挂在 `<Series.Sequence>` 里，所以旁白永远从本幕第 0 帧开口。
- **时长要对齐**：`duration` 现在按「本幕 mp3 帧数 + 尾巴」写（见 `chinaPages.ts` 顶部注释，每行都标了「音频帧 + 尾巴 = 时长」）。尾巴统一 11–17 帧（0.35–0.55 秒），11–14 幕同属牛熊主题、压到 11–12 帧连成一口气。以前是 230–290 帧一刀切，常出现「语音讲完、画面干等一秒」。改文案重跑 TTS 后，回来按新的 mp3 时长调 `duration` 即可。
- **念不对的符号**：脚本里有个 `SPOKEN` 字典专门做念法替换——`-100` 念「负 100」（负号不然会被 TTS 吞掉）、`+104%` 念「增长 104%」。以后遇到别的符号（`%`、`±`、`℃`）往这里加一条就行。
- **结语那页**没有字幕框，旁白念的是画面上的那几行字（「景气在 AI 硬件…等风来……」+ 下面那句「所以，股票交易…」）——脚本里 `MANUAL = {'15': …}` 写死，改 `OUTRO_LINE` / `OUTRO_PUNCH` 时这边一起改。
- **字幕**：仍然是「一句一幕的烧录字幕」，靠 `caption` 字段。想手动断行就在文案里敲 `\n`（`SceneFrame` 用了 `whiteSpace: pre-line`），两行各 30 字左右最稳；超过 35 字就会自动折成两行，容易落单字。要逐句时间轴字幕才需要 `@remotion/captions` + SRT。

## 六、让 Agent 帮你改

把整个项目目录交给任意 Coding Agent（Claude Code / Codex / Cursor / 豆包工作），说人话即可：

> 我要一条 3 分钟的 XX 产品讲解片，16:9，深色青色风格，分 12 幕，每幕一句字幕，按 `src/data/scenes.ts` 的格式给我加场景。

它改代码 → `npm run dev` 看效果 → `npm run render` 出片。Remotion 官方也提供 Agent Skills，可以让 Agent 直接读官方写法。

## 七、改「宏观与行业景气看板」这条片子的内容

片子 id：`ChinaPages`，1920×1080 / 30fps / 3546 帧 ≈ 118 秒，16 幕（封面 → 12 个看板页 → 结语）。
右上角胶囊是项目主页链接，左上编号后面那行标题已全部改成中文（`title` 字段），`SceneFrame` 会自动对中文标题切中文字体、放宽字距。结语那页：`OUTRO_LINE` 是两行大字（敲 `\n` 换行，66px、整段居中，第一行琥珀、第二行青），`OUTRO_PUNCH` 是细线下面那句 34px 的「所以，股票交易不能只看基本面，还有资金博弈。」，卡片左上角那颗小字写死在 `OutroPage.tsx` 里（现在是「A股熊了」）。结语页不放字幕——把 `caption` 写成空字符串，`SceneFrame` 就不会画字幕框。
画面照着小程序截图里的组件重做：彩色页签、KPI 条、密集表格 + 迷你趋势线、折线 / 多线、柱线双轴、卡尺、提示条、红按钮。

三个入口，按「改什么」选：

| 想改什么 | 改哪个文件 |
|---|---|
| 第几幕、标题、**字幕**、每幕多长 | `src/data/chinaPages.ts` |
| 表格里的数字、KPI、图上的走势 | `src/data/chinaData.ts`（一个文件管全片数据） |
| 版式、间距、字号、图表尺寸 | `src/scenes/pages/*.tsx` |
| 颜色、字体 | `src/theme.ts` |
| 组件本身（表格、折线、卡尺…） | `src/components/Board.tsx` |

16 幕与数据导出名：

| 幕 | kind | 画面 | 主要数据导出名 |
|---|---|---|---|
| 00 | cover | 封面：页签配色 + 四个统计 + 数据源 | `COVER_STATS`、`COVER_SOURCES`、`COVER_DESC` |
| 01 | boom | 行业景气度：提示条 + 更新按钮 + 5 行行业表 | `BOOM_NOTE`、`BOOM_KPIS`、`BOOM_ROWS` |
| 02 | trend | 单行业四图（景气度 / 营收 / 利润 / 增加值） | `TREND_NAME`、`TREND`、`TREND_LABELS` |
| 03 | detail | 行业详情·电子通信：KPI + 10 家公司表 | `CHIP_HEAD`、`CHIP_SUB`、`CHIP_KPIS`、`CHIP_COMPANIES` |
| 04 | pharm | 行业详情·创新药：三级行业表 + 6 家公司表 | `PHARM_HEAD`、`PHARM_SUBS`、`PHARM_COMPANIES` |
| 05 | watch | 观察库：KPI 37/702/699/217 + 10 行 | `WATCH_NOTE`、`WATCH_KPIS`、`WATCH_ROWS` |
| 06 | yang | 收阳放量观察：筛选口径 + 8 只标的 | `YANG_FILTERS`、`YANG_KPIS`、`YANG_ROWS`、`YANG_STRONG` |
| 07 | customs | 海关：9 条商品多线 + 集成电路 +104% | `CUSTOMS_NOTE`、`CUSTOMS_SERIES`、`CUSTOMS_LABELS`、`CUSTOMS_FOOT` |
| 08 | tax | 国税：增值税 / 企业所得税两张「累计金额柱 + 累计同比线」双轴图 | `TAX_KPIS`、`TAX_VAT`、`TAX_EIT`、`TAX_LABELS`、`TAX_XLABELS`、`TAX_VAT_FOOT`、`TAX_EIT_FOOT` |
| 09 | liq | 流动性指数：4 个 KPI + 分位带曲线 | `LIQ_KPIS`、`LIQ_INDEX`、`LIQ_LABELS`、`LIQ_FOOT`、`LIQ_METHOD` |
| 10 | funding | 两融余额柱线双轴 + 十年期国债 | `MARGIN`、`MARGIN_LABELS`、`CGB10Y`、`CGB_LABELS` |
| 11 | bull | A 股牛熊估算：KPI + 卡尺 + 广度明细 | `BULL_BEAR`、`GAUGE_ZONES`、`GAUGE_NOTE`、`BULL_NOTE` |
| 12 | factor | 三因子口径 + 指权重 + 四步算法 | `FACTORS`、`INDEX_WEIGHTS`、`BULL_BEAR` |
| 13 | hist | 历史综合分曲线（2020→2026 月度） | `HIST_SCORE`、`HIST_LABELS` |
| 14 | futures | 沪深 300 股指期货日 K + 60 日均线 | `FUTURES`、`FUT_LABELS` |
| 15 | outro | 一句话 + 三个数字 | `OUTRO_LINE`、`OUTRO_CHIPS`、`OUTRO_FOOT` |

改的时候容易踩的五个坑：

1. **字幕一行最多 35 字**。字幕框在 `SceneFrame` 里，1 行时框顶约 898（内容可以到 880），2 行时框顶约 842。字幕一超 35 字就会占两行、把可用高度压掉 56px，长表格页（观察库、电子、创新药）会撞到字幕框。
2. **表格高度 = 表头 + 行数 × rowH**。内容区从 `BODY.top = 146` 开始，到约 836 为止。10 行的表用 `rowH = 35`（约 382px）刚好；行数一多就要压 `rowH` 或拆页。
3. **y 轴刻度别取怪数**。`yMin / yMax / yTicks` 要满足 `(yMax − yMin) / yTicks` 是整数，否则刻度会变成 98 / 56 / 14 / −28 这种。例：海关 `−60 → 140` 配 `yTicks = 5`，得 −60/−20/20/60/100/140。`BarLine` 的左轴固定 5 档（`barMin/barMax` 除 4 要整），右轴档数用 `lineTicks` 调（增值税 −20→100 配 `lineTicks = 6` 才是 20 一格的 −20/0/20/…/100）。
4. **图上的折线是「按截图走势重建的示意数据」**，不是真实历史序列。走势由 `curve(seed, anchors, n)` 用锚点插值生成，改走势只改 `anchors`（`[第几个点, 数值]`），同一 `seed` 每次渲染完全一致。国税两张图的柱是「年内累计、跨年归零」：`cumSeries(年度合计)` 按 `TAX_RAMP` 逐月摊，改年度合计即可，2026-11 的末值要正好落在 66,998 / 42,428。
5. **当前高亮哪个页签** 由每页传给 `PageShell` 的 `active` 决定（索引见 `Board.tsx` 的 `TAB_INDEX`：risk 0 / watch 1 / boom 2 / detail 3 / customs 4 / tax 5 / liquidity 6 / news 7）。

改完自查：先出静帧看排版，再整片渲染。

```bash
npx remotion still src/index.ts ChinaPages out/x.png --frame=1170   # 第 1170 帧 ≈ 创新药
npx remotion render src/index.ts ChinaPages out/china-pages.mp4
```

`frame` 与幕的对应：每幕起始帧 = 前面所有幕 `duration` 之和（00 起 0、01 起 210、02 起 408、03 起 622、04 起 854、05 起 1082、06 起 1264、07 起 1458、08 起 1736、09 起 1936、10 起 2172、11 起 2380、12 起 2607、13 起 2791、14 起 3010、15 起 3206）。

### 七之补：浅色暖亮版（嵌浅色网页用）

第二条片子 id 是 **`ChinaPagesLight`**，内容和旁白与 `ChinaPages` 完全同一套，只是换了一套浅色调色板，输出 `out/china-macro-analysis.mp4`：

```bash
npx remotion still  src/index.ts ChinaPagesLight out/x.png --frame=1900
npx remotion render src/index.ts ChinaPagesLight out/china-macro-analysis.mp4
```

换肤靠 `src/theme.ts` 里的 `DARK` / `LIGHT` 两套色板 + `setPalette()`，`COLORS` 是个代理，读当前活动的那一套；`ChinaPages.tsx` 收一个 `theme?: 'dark' | 'light'` 属性，`Root.tsx` 里用 `defaultProps` 分别注册成 `ChinaPages`（dark）和 `ChinaPagesLight`（light）。要改浅色版配色只动 `LIGHT` 那一块，深色版不受影响。两版共用的发光/压暗参数会读 `currentPalette()`：浅色底上海关那条主角线的光晕只给一半、其余线透明度从 0.22 提到 0.42，免得糊成一片雾。

## 八、动画都在哪

所有动效都基于 `useCurrentFrame()`，工具函数集中在 `src/components/Anim.tsx`：`useIn(delay, dur)` 是 0→1 的弹性进度，`useBounce()` 带过冲（"跳一下"用这个），`useStagger(i, delay, step)` 做逐项错开，`lin(frame, start, dur)` 给循环里算线性进度（不能在里面用 hook）。每幕 184–340 帧，入场动画最晚的是 11 幕的卡尺（第 112 帧落定）、03 幕的刷新按钮（第 104 帧停），都留了余量。

| 动效 | 在哪 | 怎么调 |
|---|---|---|
| 封面 8 个页签依次"跳"上来 | `scenes/pages/CoverScene.tsx` 的 `CoverTab` | `useBounce(16 + i * 8)`，改 `8` 就是节奏 |
| 所有表格逐行弹出（上浮 + 一条淡青底光） | `Board.tsx` 的 `TableRow` / `Table` 的 `enter` | 默认 `{delay:14, step:3.5}`；收阳页故意放慢成 `{delay:30, step:6}`，传 `enter={false}` 可关掉 |
| KPI 从左到右依次浮起 | `Board.tsx` 的 `KpiCell` | `useIn(10 + i * 3, 22)` |
| 折线 / 多线从左往右"画"出来 | `LineChart` 的 `reveal / revealDelay / revealDur` | 默认 `delay 10 / dur 30`；海关页给 `16 / 54` 放慢 |
| 多线里高亮一条（其余压暗 + 主角发光 + 末端呼吸点） | `MultiLine` 的 `focus` | 海关页 `focus="集成电路"` |
| 柱子从底部长出来 + 折线跟着画 | `BarLine` 的 `revealDelay` | 每根柱子错开 1.1 帧 |
| 「刷新最新财报」扭一下、红变琥珀再变回 | `scenes/pages/DetailPage.tsx` 的 `RefreshBtn` | `pulse(frame, 34, 104, 12)` 控制起止帧 |
| 卡尺游标从高位牛飞过去、荡到左端、再落定 | `Board.tsx` 的 `Gauge` | 两段 spring：`frame-10` 起 52 帧冲向左端，`frame-64` 起 38 帧落到 `value`；`animate={false}` 可关 |
| 海关 +104% 数字跟着数上去 | `scenes/pages/CustomsPage.tsx` | `lin(frame, 40, 52)`，改这两个数就是起止 |
| 结语逐行浮上来 + 字距收紧 + 细线从中间长出 + chips 依次弹 | `scenes/pages/OutroPage.tsx` | `OutroLine` 的 `14 + i * 26`，细线 `useIn(96, 40)` |

想让一页"安静"：给它传 `enter={false}`（表格）、`reveal={false}`（折线）、`revealDelay` 调大（柱线），或在页面里不套 `useIn`。

## 九、改了源码，为什么 mp4 没变

`out/*.mp4` 是**渲染产物**，改 `src/**` 不会自动回写影片——VS Code 里保存完，重新打开那个 mp4 当然还是旧的。三条路各管一件事：

| 你想看 | 跑什么 | 会不会跟着改 |
|---|---|---|
| 边改边预览 | `npx remotion studio src/index.ts`，浏览器里拖时间轴 | 会，保存即热更新 |
| 只看某一帧排版 | `npx remotion still src/index.ts ChinaPages out/qc/x.png --frame=805` | 每次重新出图 |
| 出成片 | `npx remotion render src/index.ts ChinaPages out/china-pages.mp4` | 必须重跑，约 4–8 分钟 |

所以正确顺序是：改文案 → Studio 里确认 → `npx remotion render …` 重出 mp4。渲染期间别同时用播放器打开同一个文件，容易读到写了一半的片子。

