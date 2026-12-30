export type SceneKind = 'pod' | 'idle' | 'resume';

export type Scene = {
  no: string;
  title: string;
  url: string;
  caption: string;
  kind: SceneKind;
};

// 一个场景 = 一段画面 + 一句字幕。改文案只改这里。
export const SCENES: Scene[] = [
  {
    no: '01',
    title: 'The Idle-Time Paradox',
    url: 'github.com/agent-substrate/substrate',
    caption: '乍一看，给每个智能体分一个 Kubernetes Pod 不就完了吗？',
    kind: 'pod',
  },
  {
    no: '02',
    title: 'Idle Is the Default',
    url: 'github.com/agent-substrate/substrate',
    caption: '可智能体绝大多数时间都在等模型、等工具、等人，Pod 一直在空转。',
    kind: 'idle',
  },
  {
    no: '03',
    title: 'Checkpoint, Then Resume',
    url: 'github.com/agent-substrate/substrate',
    caption: '空闲就快照进对象存储，下一个请求到来时再恢复到空闲 worker 上。',
    kind: 'resume',
  },
];

export const SCENE_DURATION = 300; // 每段 10 秒（30fps）
