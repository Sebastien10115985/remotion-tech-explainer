import React from 'react';
import {AbsoluteFill, Audio, Series, staticFile} from 'remotion';
import {PAGE_SCENES, PageKind} from '../data/chinaPages';
import {setPalette, COLORS} from '../theme';
import {SceneFrame} from '../components/SceneFrame';
import {CoverScene} from '../scenes/pages/CoverScene';
import {BoomPage} from '../scenes/pages/BoomPage';
import {TrendPage} from '../scenes/pages/TrendPage';
import {DetailPage} from '../scenes/pages/DetailPage';
import {WatchPage} from '../scenes/pages/WatchPage';
import {PharmPage} from '../scenes/pages/PharmPage';
import {YangPage} from '../scenes/pages/YangPage';
import {CustomsPage} from '../scenes/pages/CustomsPage';
import {TaxPage} from '../scenes/pages/TaxPage';
import {LiquidityPage} from '../scenes/pages/LiquidityPage';
import {FundingPage} from '../scenes/pages/FundingPage';
import {RiskPage} from '../scenes/pages/RiskPage';
import {FactorPage} from '../scenes/pages/FactorPage';
import {HistPage} from '../scenes/pages/HistPage';
import {FuturesPage} from '../scenes/pages/FuturesPage';
import {OutroPage} from '../scenes/pages/OutroPage';

const renderPage = (kind: PageKind) => {
  switch (kind) {
    case 'cover':
      return <CoverScene />;
    case 'boom':
      return <BoomPage />;
    case 'trend':
      return <TrendPage />;
    case 'detail':
      return <DetailPage />;
    case 'watch':
      return <WatchPage />;
    case 'pharm':
      return <PharmPage />;
    case 'yang':
      return <YangPage />;
    case 'customs':
      return <CustomsPage />;
    case 'tax':
      return <TaxPage />;
    case 'liq':
      return <LiquidityPage />;
    case 'funding':
      return <FundingPage />;
    case 'bull':
      return <RiskPage />;
    case 'factor':
      return <FactorPage />;
    case 'hist':
      return <HistPage />;
    case 'futures':
      return <FuturesPage />;
    case 'outro':
      return <OutroPage />;
  }
};

/** 一页页介绍这条片子：十六幕，沿着截图里的页签走一遍 */
export type ChinaPagesProps = {theme?: 'dark' | 'light'};

export const ChinaPages: React.FC<ChinaPagesProps> = ({theme = 'dark'}) => {
  /* 换肤在渲染最开始做：下面的组件读的是 COLORS 代理，拿到的就是这一套 */
  setPalette(theme);
  return (
    /* 外层也要铺一层底色：Series 里为了把内容整体上提，用了 translate -27.4px，
       底下会露出约 27px 的缝。不铺色的话，视频渲染出来这条缝是纯黑（浅色版特别刺眼）。 */
    <AbsoluteFill style={{backgroundColor: COLORS.bgBottom}}>
      <Series>
        {PAGE_SCENES.map((scene) => (
          <Series.Sequence
            key={scene.no}
            durationInFrames={scene.duration}
            style={{
              translate: '0px -27.4px'
            }}
          >
            <SceneFrame scene={scene}>{renderPage(scene.kind)}</SceneFrame>
            {/* 旁白：每幕一条，文件名对齐幕号；没有文件时会静音，不影响画面 */}
            <Audio src={staticFile(`audio/${scene.no}.mp3`)} volume={1.8} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
