export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TRANSITION_FRAMES = 15; // 0.5s smooth transition between scenes

export interface SubtitleCue {
  /** Relative start in seconds within the scene */
  fromSec: number;
  /** Relative end in seconds within the scene */
  toSec: number;
  text: string;
}

export interface SceneMeta {
  id: string;
  index: number;
  title: string;
  durationFrames: number;
  audioOffsetFrames: number;
  audioFile: string;
  narration: string;
  cues: SubtitleCue[];
}

export const SCENES: SceneMeta[] = [
  {
    id: "scene-01",
    index: 1,
    title: "痛点引入与产品定位",
    durationFrames: 440, // 14.67s (audio 13.82s + offset 0.20s + 0.65s pad)
    audioOffsetFrames: 6,
    audioFile: "audio/scene-01.mp3",
    narration:
      "每次看病后，报告、病历和发票总散落在各家医院的公众号和小程序里，复诊报销很难找。MedArchive 能帮你把它们自动归档到电脑，生成一份随时可查的离线医疗档案。",
    cues: [
      { fromSec: 0.2, toSec: 7.4, text: "每次看病后，报告、病历和发票总散落在各家医院的公众号和小程序里，复诊报销很难找" },
      { fromSec: 7.6, toSec: 14.1, text: "MedArchive 能帮你把它们自动归档到电脑，生成一份随时可查的离线医疗档案" },
    ],
  },
  {
    id: "scene-02",
    index: 2,
    title: "多 Agent 通用适配",
    durationFrames: 132, // 4.40s raw (~3.40s net visible, audio 3.53s)
    audioOffsetFrames: 10,
    audioFile: "audio/scene-02.mp3",
    narration: "支持 ChatGPT、WorkBuddy、豆包等主流 Agent，开箱即用。",
    cues: [
      {
        fromSec: 0.3,
        toSec: 4.0,
        text: "支持 ChatGPT / Codex、WorkBuddy、豆包、Copilot CLI、Claude Code 等主流 Agent，开箱即用",
      },
    ],
  },
  {
    id: "scene-03",
    index: 3,
    title: "五步工作流全景",
    durationFrames: 325, // 10.83s (audio 9.86s)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-03.mp3",
    narration:
      "全流程只需五步：连上手机、本人安全登录、把原件传到电脑、自动提炼核对，最后生成本地离线档案，全程清晰可控。",
    cues: [
      { fromSec: 0.4, toSec: 5.5, text: "全流程只需五步：连上手机 → 本人安全登录 → 把原件传到电脑" },
      { fromSec: 5.7, toSec: 10.3, text: "→ 自动提炼重点与核对金额 → 生成本地离线档案，全程清晰可控" },
    ],
  },
  {
    id: "scene-04",
    index: 4,
    title: "步骤一：手机调试连接与环境准备",
    durationFrames: 345, // 11.50s (audio 10.56s)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-04.mp3",
    narration:
      "第一步，在安卓或鸿蒙手机开启调试，连上电脑并点一次允许。确认连接后，选定你电脑上的本地文件夹，准备工作就完成了。",
    cues: [
      { fromSec: 0.4, toSec: 5.6, text: "第一步：在安卓或鸿蒙手机开启调试，连上电脑并点一次「允许」" },
      { fromSec: 5.8, toSec: 11.0, text: "确认连接后，选定你电脑上的本地文件夹，准备工作就完成了" },
    ],
  },
  {
    id: "scene-05",
    index: 5,
    title: "步骤二：微信采集、安全接管与传到电脑",
    durationFrames: 610, // 20.33s (audio 19.32s)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-05.mp3",
    narration:
      "第二步开始采集。进入医院公众号后，遇到登录、验证码或人脸识别，助手会暂停交由你本人完成。随后在浏览器里保存高清原件，自动从手机上传到电脑，按日期和医院分类放好；还没出的报告也会记在待补采清单里，不会漏掉。",
    cues: [
      { fromSec: 0.4, toSec: 6.8, text: "进入医院公众号后，遇到登录、验证码或人脸识别，助手会暂停交由你本人完成" },
      { fromSec: 7.0, toSec: 14.3, text: "随后在浏览器保存高清原件，自动从手机上传到电脑，按日期和医院分类放好" },
      { fromSec: 14.5, toSec: 19.7, text: "还没出结果的报告也会记在「待补采」清单里，下次一键补齐、不会漏掉" },
    ],
  },
  {
    id: "scene-06",
    index: 6,
    title: "步骤三：自动整理重点与发票金额核对",
    durationFrames: 545, // 18.17s (audio 17.21s)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-06.mp3",
    narration:
      "第三步整理与核对。原件传到电脑后，不管是电子报告还是照片，助手都会帮你提炼重点内容；发票会自动验算医保、个账和现金之和。如果有模糊或对不上的地方，会标黄提醒你对照原件核对，绝不乱改。",
    cues: [
      { fromSec: 0.4, toSec: 6.8, text: "原件传到电脑后，不管是电子报告还是照片，助手都会帮你提炼重点内容" },
      { fromSec: 7.0, toSec: 11.8, text: "电子发票会自动验算医保统筹、个人账户和现金自付之和，防止算错看漏" },
      { fromSec: 12.0, toSec: 17.6, text: "有模糊或对不上的地方，会标黄提醒你对照原件核对，绝不乱改数据" },
    ],
  },
  {
    id: "scene-07",
    index: 7,
    title: "结果展示一：离线多 Tab 就医时间轴",
    durationFrames: 560, // 18.67s (audio 17.64s)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-07.mp3",
    narration:
      "最后会生成一个本地网页，断网也能双击打开。首页按时间和医院聚合每次看病的全部资料，不同类型用不同颜色一眼区分。上方还能按类型切换独立时间轴，点查看原件，就能在新窗口直接看原始文件。",
    cues: [
      { fromSec: 0.4, toSec: 4.5, text: "最后会生成一个独立的本地网页文件，不联网也能直接双击打开" },
      { fromSec: 4.7, toSec: 11.8, text: "首页按时间和医院聚合每次看病的全部资料，不同类型用不同颜色一眼区分" },
      { fromSec: 12.0, toSec: 18.1, text: "上方支持按类型切换独立时间轴；点「查看原件」，在新窗口直接打开原始文件" },
    ],
  },
  {
    id: "scene-08",
    index: 8,
    title: "结果展示二：一键切换类 Excel 表格与发票统计",
    durationFrames: 520, // 17.33s (audio 16.39s)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-08.mp3",
    narration:
      "复盘费用或报销时，点右上角就能切换到类 Excel 表格视图。每一列都支持多选筛选、区间过滤和排序；电子票据页还能按医院自动算出小计和总金额，并一键导出表格，方便直接用 Excel 对账。",
    cues: [
      { fromSec: 0.4, toSec: 5.4, text: "复盘费用或报销时，点右上角即可一键切换到类 Excel 表格视图" },
      { fromSec: 5.6, toSec: 10.6, text: "每一列都像 Excel 一样支持多选筛选、日期与金额区间过滤和排序" },
      { fromSec: 10.8, toSec: 16.8, text: "电子票据页可按医院自动算出小计和总金额，并一键导出表格用 Excel 对账" },
    ],
  },
  {
    id: "scene-09",
    index: 9,
    title: "总结与快速开始",
    durationFrames: 300, // 10.00s (audio 8.50s + gentle outro hold)
    audioOffsetFrames: 12,
    audioFile: "audio/scene-09.mp3",
    narration:
      "开源免费，适配多种智能助手。复制一行安装命令，几分钟就能搭建属于自己的本地个人医疗档案。",
    cues: [
      { fromSec: 0.4, toSec: 4.0, text: "开源免费 · 多 Agent 通用 · 原件完整留存 · 纯离线交互档案" },
      { fromSec: 4.2, toSec: 9.2, text: "复制一行安装命令，几分钟就能搭建属于自己的本地个人医疗档案" },
    ],
  },
];

// Total duration = sum(durationFrames) - (SCENES.length - 1) * TRANSITION_FRAMES
// = 3777 - 8 * 15 = 3657 frames = 121.90 seconds (2:01.9) at 30fps
export const TOTAL_DURATION_FRAMES =
  SCENES.reduce((acc, s) => acc + s.durationFrames, 0) -
  (SCENES.length - 1) * TRANSITION_FRAMES;
