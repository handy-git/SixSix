# 六六识字

面向 3-6 岁孩子的横屏识字小游戏。当前以单字「大」做完整的五步闯关体验，先把第一个字和小岛入口打磨好。

## 当前状态

- 技术栈：React 19.3.1 + Three 0.188 + React Three Fiber 9.8.2 + Drei 10.7.9 + Vite 8.4.6 + TypeScript 7.1.2 + GSAP 3.15.1 + Zustand 5.1.1。
- 学习流程：`玩 → 认 → 练 → 写 → 说`，最后进入结算页；五个步骤不包含结算页。
- 首页：小岛闯关地图，第一个字块是薄荷青色的「大」，卡通小朋友站在字块上轻轻跳动；当前只开放这一个字，不伪造后续开放汉字。
- 视觉：参考卡通儿童游戏的方向，使用高饱和草地、天空、山丘、云朵、花朵、蘑菇、石子和厚边字块；按钮与对话框保持大圆角和清晰的手指热区。
- 横屏优先：手机/平板横屏是主场景；竖屏窄屏会显示“请把设备横过来”的覆盖提示，不强行锁定系统方向。
- 内容、引擎、3D 汉字、五步场景、首页、进度和音频都已落地。
- 本次验证：`pnpm typecheck`、`pnpm test`（4 个测试文件、31 条）、`pnpm build` 全过。

## 产品方向

- 平台：移动端横屏优先，桌面浏览器用于调试和验收。
- 体验：让孩子在卡通小岛上完成一次短小的识字闯关，用有厚度的 3D 笔画认识字、按笔顺描写、从字块中认出目标字、读出来并获得星星。
- 五步职责：
  1. 玩：点击三次，让「大」的三笔依次长出来；不计星。
  2. 认：看拼音、听朗读、看组词；进入下一环节由孩子点按钮。
  3. 练：三轮选字，每轮三个选项；点错只抖动，不扣流程。
  4. 写：在字牌上按笔顺描红，写完后显示 `doneLine`。
  5. 说：使用浏览器中文语音识别读「大」；不支持、权限拒绝或识别失败时可点“我读好了”兜底，不阻断流程。
- 结算：按练习和描红中的失误结算 3/2/1 星，可再学一遍或回小岛。
- 当前范围之外：多字地图与解锁、正式录音素材、字源动画、复习算法、家长设置、PWA/离线、部署。

## 视觉与交互

遵循 `animal-island-ui` 的组件基础，同时把画面做成更像儿童游戏的卡通小岛：

- 主色：薄荷青字块、暖沙色纸面、鲜绿草地；黄色星星和珊瑚色花朵只做点缀。
- 字出现的地方保留田字格签名：首页字块、描红字牌和认字/说字场景都要能看到淡淡网格。
- HUD 文案不使用感叹号和句尾句号，不使用 emoji；图标统一用 `naive-icons`。
- 按钮大、圆、有厚度和按压反馈；首页主按钮放在对话框右侧，横屏可直接点。
- 动效只在有含义时出现：小朋友上下轻跳、笔画长出、答案晃动、完成撒花；不做无意义循环漂浮。
- 首页小朋友站在字块顶部，跳动时头部和手脚有轻微错相，幅度保持克制，避免挡住「大」字。

## 技术栈选型

| 用途 | 选型 | 版本 |
| --- | --- | --- |
| 3D | three.js + React Three Fiber + drei | 0.188.0 / 9.8.2 / 10.7.9 |
| UI 框架 | React | 19.3.1 |
| 构建 | Vite | 8.4.6 |
| 动森风 UI | animal-island-ui | 4.1.1 |
| 状态 | Zustand | 5.1.1 |
| 动画 | GSAP | 3.15.1 |
| 图标 | naive-icons | 1.18.0 |

> 框架评估：当前规模用 Vite + React 19 + React Three Fiber 已经合适，页面 HUD、课程流程和 3D 汉字共用一套组件树，不需要引入 Phaser/Cocos 这类完整 2D 游戏引擎。若后续要做大量独立 2D 小游戏，再把单个小游戏拆到 Phaser 层，避免现在为了“游戏框架”重写整套页面和 3D 笔画。

## 目录与职责

### 内容层：数据驱动

- `public/content/curriculum.json`：课程目录。
- `public/content/lessons/da.json`：单字「大」课程。
- `public/content/hanzi/u5927.json`：汉字笔画数据。
  - 坐标：1024 制，y 轴向上，字框中心 `(512, 388)`，范围约为 x 0..1024、y -124..900。
  - 每字包含轮廓路径与骨架中线 `medians`。
- 当前 JSON 字段名要一起维护：`play`、`learn`、`practice`、`write`、`speak`、`result`、`stages`。
- `src/content/types.ts`、`validate.ts`、`validate.test.ts`、`ContentRepository.ts`：课程类型、校验和读取。

### 引擎层：纯 TypeScript，不依赖 three/DOM

- `src/engine/LessonSession.ts`：按课程 `stages` 顺序执行；环节完成即进入下一个环节；返回 `index/total` 和五步用的 `stepIndex/stepTotal`。
- `src/engine/stages.ts`：
  1. `PlayStage`：三次 `playTap`，每次长出一笔；完成后延迟 `TIMING.playAdvanceMs` 自动进入认字，不计星。
  2. `LearnStage`：三笔按笔顺飞入；朗读结束或无语音超时后进入 `ready`。
  3. `PracticeStage`：三轮选字；错选增加失误并触发抖动，正确后轮换下一组。
  4. `WriteStage`：按笔顺描红；三笔（横、撇、捺）；久不动自动演示。
  5. `SpeakStage`：`prompt/listening/done`；语音成功或“我读好了”兜底都可以进入完成态，不计星。
  6. `ResultStage`：按练习和描红的综合失误结算 3/2/1 星，可重学或回地图。
- `src/engine/TraceLogic.ts`：描红判定；容差为普通点 120、收笔点 60、起笔点 150（1024 字坐标）；支持快速滑动跨点、中途抬笔续写、起点错计失误。
- 测试：`LessonSession.test.ts`、`TraceLogic` 相关测试、`validate.test.ts`、`hanziGeometry.test.ts`；当前 31 条。

### 驱动与服务

- `src/lesson/LessonRuntime.tsx`：每帧驱动引擎 `update`，把旁白/音效交给音频并同步 UI。
- `src/audio/narrator.ts`：系统中文 Web Speech，包在 `Narrator` 接口后；没有语音时由引擎超时兜底。
- `src/audio/recognizer.ts`：浏览器中文 `SpeechRecognition` 适配层；向外提供支持检测、文本匹配和启动/清理函数。
- `src/audio/sfx.ts`：Web Audio 合成提示音，无音频文件依赖。
- `src/progress/progressStore.ts`：localStorage 进度。
- `src/store/useAppStore.ts`：路由、内容加载、进度、HUD inset 和干扰字笔画预加载。

### 3D 层

- `src/three/hanziGeometry.ts`：SVG 轮廓 → `ExtrudeGeometry` 有厚度笔画；顶点带书写进度属性，着色器按进度裁切；字框按真实中心居中。
- `src/three/HanziMesh.tsx`：汉字网格封装，支持逐笔 `reveal`。
- `src/three/materials.ts`：进度裁切材质，未写部分以底稿色显示。
- `src/three/Board.tsx`：薄荷青田字格字牌与纸面。
- `src/three/CharacterCard.tsx`：练习选字用的卡通字块，热区比字块大一圈。
- `src/three/HomeKid.tsx`：首页「大」字块、卡通小朋友、通往字块的石子路。
- `src/three/IslandScene.tsx`：天空、海、岛、山丘、太阳、树、花草、蘑菇和云。
- `src/three/Fx.tsx`：星星与撒花粒子；星星网格按传入 `size` 缩放。
- `src/three/useTracePointer.ts`：指针射线投到纸面并换算到 1024 字坐标。
- `src/three/useStageArea.ts`、`useGsap.ts`、`palette.ts`、`toon.ts`：舞台区域、GSAP、配色与卡通明暗。

### 界面层

- `src/App.tsx`：应用装配、路由、加载画面、横竖屏提示。
- `src/screens/HomeScreen.tsx`：首页小岛字块、星星、五步预览和开始按钮。
- `src/screens/LessonScreen.tsx`：五步场景切换 + HUD；玩/认/练/写/说的文案、按钮、语音识别和进度。
- `src/screens/stages/PlayScene.tsx`：点击让三笔依次长出，带撒花反馈。
- `src/screens/stages/IntroScene.tsx`：认字阶段三笔飞入（文件名保留，逻辑对应 `LearnStage`）。
- `src/screens/stages/ChooseScene.tsx`：练字阶段字块选项与选错/选对反馈（文件名保留，逻辑对应 `PracticeStage`）。
- `src/screens/stages/TraceScene.tsx`：写字阶段起笔点、描红、手指光标与完成反馈（文件名保留，逻辑对应 `WriteStage`）。
- `src/screens/stages/SpeakScene.tsx`：说字阶段的大字、发声光圈与完成撒花。
- `src/screens/stages/ResultScene.tsx`：结算字、星星与撒花。
- `src/ui/Hud.tsx`、`hud.css`：animal-island-ui 的 Button/Card/Modal/Tag/Typewriter 封装、五步条、对话框和横屏紧凑布局。

## 加一个新字

目标是后续加字只改资源，不复制页面逻辑：

1. 在 `public/content/hanzi/` 增加该字笔画 JSON。
2. 在 `public/content/lessons/` 写对应课程 JSON，沿用五步字段。
3. 在 `public/content/curriculum.json` 登记课程。
4. 首页目前只显示第一个字；增加多字地图时要先设计解锁和节点布局，不要伪造未开放课程。

## 运行与验证

- 脚本：`pnpm dev`、`pnpm preview`、`pnpm typecheck`、`pnpm test`、`pnpm build`。
- 开发服务器：`http://localhost:5173/`。若报 Vite `command-lock`，先确认已有进程是否还活着，不要盲目重复启动。
- 横屏验收视口：`844 x 390`；竖屏验收视口：`390 x 844`，应看到“请把设备横过来”提示。临时视口结束后要 reset。
- 当前构建产物：JS 约 1.316 MB（gzip 约 370 KB），中文字体子集约 3×1.15 MB；Vite 会给出大 chunk 提醒，不影响本地验收。
- 沙箱里直接 `curl 127.0.0.1:5173` 可能失败，不代表服务不可用；页面验证用 CUA 的 in-app browser。
- 语音识别：支持 `SpeechRecognition` / `webkitSpeechRecognition` 的浏览器显示“开始读”；不支持、权限拒绝或识别失败时使用“我读好了”兜底，不阻断结算。
- 自动化描红注意：CUA Playwright 的 `evaluate` 运行在隔离且不可扩展的 `window` 上，不能读取页面主上下文的 `window.__trace` / `window.__choose`；应按屏幕坐标拖拽，并从当前起笔圆点附近续写。拖拽跨骨架点时，先读取当前进度/圆点位置再从对应骨架点继续，不能从笔画起点反复重试。
- 控制台仍可能看到依赖内部的 `THREE.Clock` 弃用警告；只要没有应用报错即可。

## 已知风险与注意点

- 语音识别依赖浏览器能力和用户麦克风授权；一旦不支持或拒绝，必须保留“我读好了”兜底，不能卡住五步流程。
- 3D 笔画网格顶点较多（「大」每笔约 4400~7800 个顶点）；低端手机需关注首次几何构建与帧率，当前没有正式性能基准。
- 当前构建主包较大，字体和 3D 依赖在移动网络首次加载时可能偏慢；正式发布前可做按需加载、字体裁剪和资源压缩。
- 练习卡片的 `layoutCards` 同时支持竖屏“品”字形和横屏一行布局；改 `practice.perRound` 时要复核热区和字号。
- 手机横屏安全区、刘海和底部手势条通过 `--ss-safe-*` 处理；新增顶部/底部 HUD 时要继续用 `useInset` 让 3D 内容避让。
- 当前只有一个字「大」，不要提前把其他汉字节点当作已开放功能。

## 接手推荐步骤

1. 先读本文件和 `AGENTS.md`，再看 `package.json`、`src/screens/LessonScreen.tsx`、`src/engine/stages.ts` 和 `src/three/HomeKid.tsx`。
2. 确认当前开发服务状态和视口；先跑 `pnpm typecheck`、`pnpm test`，再按需 `pnpm build`。
3. 用横屏 `844 x 390` 走一遍：首页小朋友 → 玩三次 → 认字 → 三轮练习 → 描三笔 → 说字兜底 → 结算 → 回首页。
4. 改视觉时保持“字块/田字格/大圆角/卡通小岛”的统一语言，不要把首页做成普通网页卡片。

## 推荐 GIT 提交文本

`打磨横屏卡通小岛首页，打通「大」字玩认练写说五步流程`
