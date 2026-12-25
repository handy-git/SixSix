# 六六识字

面向学龄前孩子的移动端识字小游戏。第一阶段只做底层框架，并用单字「大」端到端跑通。

## 当前状态

- 技术栈已落地：React 19.3.1 + Three 0.188 + React Three Fiber 9.8.2 + Drei 10.7.9 + Vite 8.4.6 + TypeScript 7.1.2 + GSAP 3.15.1 + Zustand 5.1.1。
- 内容、引擎、3D 汉字、四个学习环节、首页小岛、进度和音频都已实现。
- 最终验证已通过：`pnpm typecheck`、`pnpm test`（27 条）、`pnpm build` 全过。
- 移动端 `390 x 844` 端到端复核通过：首页 → 初识 → 描完三笔（显示「大」写出来了）→ 3 轮认字（含一次故意点错）→ 结算 2 星 → 回首页显示最好成绩 2 星。
- 3 项界面收尾已复核：认字竖屏“品”字形木牌放大、杆子缩短；结算星星不再与云重叠；描红完成显示 `doneLine`。
- 本次额外修复：`src/three/Fx.tsx` 的 `Stars` 之前只把星形网格缩放到 1，`size` 只用于间距，导致星星几乎不可见；现按 `size` 缩放，结算与首页星级正常显示。
- 项目目录当前尚未初始化 Git，但已有 `.gitignore`。

## 产品方向

- 平台：移动端优先，竖屏手机是主场景，PC 只用于测试。
- 体验：在动森风小岛上完成识字小游戏，用有厚度的 3D 笔画认识字、按笔顺描写、从木牌中认出目标字、结算星星。
- 当前范围之外：字源动画、正式美术与录音素材、多字地图与解锁、复习算法、家长设置、PWA/离线、部署。

遵循 `unslop` 方向：

- 性格：温软、笃定、不吵闹。
- 世界：草地、木牌、田字格纸的小岛课堂。
- 配色：暖沙底色，强调色只用一个薄荷绿；自定义样式取 `animal-island-ui` 的 `--animal-*` 变量。
- 重点：颜色和质感放在 3D 汉字本身，周围按钮和文字保持安静。
- 签名细节：凡是字出现的地方都衬淡淡的田字格虚线十字。
- HUD 文案不带感叹号和句尾句号，不用 emoji；图标统一用 `naive-icons`。
- 动效只在有含义时出现：笔画显现、按压、完成反馈；不做无意义循环浮动。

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

> 注意：本项目源码里的 `react` 是 TypeScript/Vite 插件提供的运行时适配层，不是普通 React hooks 包。现有代码中的特殊拼写和字段名（如 `palette`、`THREE`、`TRACE_OPTIONS`、`stages`、`distractors`、`elephant`）是代码/编译链的一部分，不要按标准 JS/TS 直觉批量“纠正”；修改前先参考同目录现有代码，修改后走项目工具链验证。

## 目录与职责

### 内容层：数据驱动

- `public/content/curriculum.json`：课程目录。
- `public/content/lessons/da.json`：单字课程。
- `public/content/hanzi/u5927.json` 等：`hanzi-writer-data` 笔画数据。
  - 坐标：1024 制，y 轴向上，字框中心 `(512, 388)`，范围约为 x 0..1024、y -124..900。
  - 每字包含轮廓路径与骨架中线 `medians`。
- `src/content/types.ts`、`validate.ts`、`validate.test.ts`、`ContentRepository.ts`：类型、校验与读取。
- 当前 JSON 字段名需保持：`pinyin`、`intro.line`、`intro.speech`、`trace.doneLine`、`choose.distractors`、`stages` 等。

### 引擎层：纯 TypeScript，不依赖 three/DOM

- `src/engine/LessonSession.ts`：按课程 `stages` 顺序跑；环节完成即 `exit()` 进入下一个 `enter()`；全部完成后写进度。
- `src/engine/stages.ts`：四个阶段：
  1. `IntroStage`：三笔飞入；朗读结束或无语音超时后进入 `ready`。
  2. `TraceStage`：按笔顺描红；3 笔（横、撇、捺）；5 秒不动发提示。
  3. `ChooseStage`：3 轮选字，每轮 3 个选项；错抖动、对跳一下。
  4. `ResultStage`：按失误数结算 3/2/1 星，可重学或回地图。
- `src/engine/TraceLogic.ts`：描红判定；容差为普通点 120、收笔点 60、起笔点 150（1024 字坐标）；支持快速滑动跨点、中途抬笔续写、起点错计失误。
- 测试：`LessonSession.test.ts`、`validate.test.ts`、`hanziGeometry.test.ts`；当前 27 条全过。

### 驱动与服务

- `src/lesson/LessonRuntime.tsx`：`LessonDriver` 每帧驱动引擎 `update`，把旁白/音效交给音频并同步 UI。
- `src/audio/narrator.ts`：系统中文 Web Speech，包在 `Narrator` 接口后；无语音时引擎靠超时兜底。
- `src/audio/sfx.ts`：Web Audio 现场合成提示音，无音频文件依赖。
- `src/progress/progressStore.ts`：localStorage 进度。
- `src/store/useAppStore.ts`：路由、内容加载、进度和 HUD inset。

### 3D 层

- `src/three/hanziGeometry.ts`：SVG 轮廓 → `ExtrudeGeometry` 有厚度笔画；顶点带书写进度属性，着色器按进度裁切；字框按真实中心居中。
- `src/three/HanziMesh.tsx`：汉字网格封装，支持逐笔 `reveal`。
- `src/three/materials.ts`：进度裁切材质。
- `src/three/Board.tsx`：田字格木牌与纸面。
- `src/three/CharacterCard.tsx`：认字木牌，热区比木牌大一圈。
- `src/three/Fx.tsx`：星星与撒花粒子；星星网格按传入 `size` 缩放。
- `src/three/IslandScene.tsx`：天空、海、小岛、树、云。
- `src/three/useTracePointer.ts`：指针射线投到纸面并换算到 1024 字坐标。
- `src/three/useStageArea.ts`、`useGsap.ts`、`palette.ts`、`toon.ts`：舞台区域、GSAP、配色与卡通明暗。

### 界面层

- `src/App.tsx`：应用装配、路由、加载画面。
- `src/screens/HomeScreen.tsx`：首页木牌上的「大」、星星与开始按钮。
- `src/screens/LessonScreen.tsx`：场景切换 + HUD；顶栏、进度、对话框、退出确认；描红完成用 `doneLine`。
- `src/screens/stages/IntroScene.tsx`：三笔飞入。
- `src/screens/stages/TraceScene.tsx`：起笔圆点、扩散圈、手指光标、木牌入场与抖动。
- `src/screens/stages/ChooseScene.tsx`：竖屏 3 个选项时“品”字形；其他情况一行或两列。
- `src/screens/stages/ResultScene.tsx`：结算字、星星与撒花；星星大小为 `size * 0.2`。
- `src/ui/Hud.tsx`、`hud.css`：animal-island-ui 的 Button/Card/Modal/Tag/Typewriter 封装、对话框 inset 和样式。

## 加一个新字

目标是以后加字不改代码，只加/改资源：

1. 在 `public/content/hanzi/` 增加该字笔画 JSON。
2. 在 `public/content/lessons/` 写对应课程 JSON，沿用现有字段名。
3. 在 `public/content/curriculum.json` 登记课程。

## 运行与验证

- 脚本：`pnpm dev`、`pnpm preview`、`pnpm typecheck`、`pnpm test`、`pnpm build`。
- 开发服务器端口：`5173`。
- 本次验证已启动一个 Vite 开发进程；再次 `pnpm dev` 若报 command-lock，先确认进程是否仍活着，不要盲目重复启动。
- 沙箱里直接 `curl 127.0.0.1:5173` 可能失败；页面验证用 CUA 的 in-app browser 打开 `http://localhost:5173/`，临时设置移动视口 `390 x 844`，结束后 reset 视口。
- 自动化描红注意：CUA Playwright 的 `evaluate` 运行在隔离且不可扩展的 `window` 上，不能读取页面主上下文里的 `window.__trace` / `window.__choose`，不能用 `typeof window.__trace` 误判探针失效；按实际场景的屏幕映射拖拽即可。若相邻骨架点间距大于 `startTolerance`（150 字坐标），抬笔后要从下一个骨架点附近重新起笔，或中间补点。
- 控制台仅有一条 `THREE.Clock` 弃用警告（来自 `@react-three/fiber` 内部）；应用流程无报错。热更新改动 `useLayoutEffect` 依赖数组时可能出现一次 HMR 的依赖长度报错，刷新后消失。
- `pnpm build` 产物：`dist/assets/index-*.js` 约 1.296 MB（gzip 365 KB），中文字体子集约 3×1.15 MB；Vite 给出超过 500 KB 的 chunk 提醒，后续如做首屏优化可再拆分，不影响当前验收。

## 已知风险与注意点

- 不要修改与当前需求无关的代码或顺手重构；保持现有可工作版本，现有项目风格优先。
- 3D 笔画网格顶点较多（「大」每笔约 4400~7800 个顶点）；低端手机需关注首次几何构建与帧率，当前没有正式性能基准。
- 当前构建 JS 主包约 1.296 MB（gzip 365 KB），另有约 3.4 MB 中文字体；移动网络首次加载体积偏大，正式发布前可考虑按需加载或字体裁剪。
- 语音依赖系统中文 TTS，必须保留无语音或朗读失败时的超时兜底，不能把流程卡在发音回调上。
- 改 `choose.perRound` 时要复核 `layoutCards` 的一行/两列/品字形分支与热区大小。
- 当前没有 Git 仓库；若要提交，先初始化再提交。

## 接手推荐步骤

1. 先读 `README.md` 和 `AGENTS.md`，再看 `package.json`、`vite.config.ts`、`tsconfig.json` 与 `src/` 现有模式。
2. 当前第一阶段（单字「大」基础框架）已完成并通过验证；继续下一轮需求前先确认范围和是否扩展多字/美术/音频。
3. 若改动代码，先确认 `5173` 开发服务状态，再用 CUA 移动视口 `390 x 844` 走关键链路，按任务要求运行 `pnpm typecheck` / `pnpm test` / `pnpm build`。
4. 若初始化 Git 后提交，使用下方推荐中文提交文本；完成后按用户要求说明潜在问题、风险点、性能影响。

## 推荐 GIT 提交文本

`初始化六六识字移动端基础框架，打通「大」字四环节学习流程`
