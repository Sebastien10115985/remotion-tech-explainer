import {FrameScene} from '../components/SceneFrame';

export type DentalKind = 'clock' | 'break' | 'hub' | 'steps' | 'qc' | 'cta';

export type DentalScene = FrameScene & {kind: DentalKind};

export const DENTAL_SCENE_DURATION = 210; // 每段 7 秒（30fps）

export const SITE_URL = 'dental-sourcing.yunchengsoft.cn';

export const DENTAL_SCENES: DentalScene[] = [
  {
    no: '01',
    title: 'The 12-Hour Gap',
    url: SITE_URL,
    caption: 'Chinese labs are capable. The gap is distance and timing.',
    kind: 'clock',
  },
  {
    no: '02',
    title: 'Where Cases Break',
    url: SITE_URL,
    caption: 'Spec drift, silent delays, and QC that starts after sealing.',
    kind: 'break',
  },
  {
    no: '03',
    title: 'One Coordinator',
    url: SITE_URL,
    caption: "Not another factory. The link between your case and the right partner.",
    kind: 'hub',
  },
  {
    no: '04',
    title: 'How It Works',
    url: SITE_URL,
    caption: 'Scope, supplier matching, follow-up, and QC before dispatch.',
    kind: 'steps',
  },
  {
    no: '05',
    title: 'QC Before Dispatch',
    url: SITE_URL,
    caption: 'Structured checks, with a report before anything ships.',
    kind: 'qc',
  },
  {
    no: '06',
    title: 'Scope, Fees and Terms',
    url: SITE_URL,
    caption: 'Scope, fees and terms are published. Start with a short call.',
    kind: 'cta',
  },
];
