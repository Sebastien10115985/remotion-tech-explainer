import {Config} from '@remotion/cli/config';

// 渲染图片格式用 jpeg，体积小、速度快
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// 并发数按机器核数调，机器弱就设成 2
// Config.setConcurrency(4);
