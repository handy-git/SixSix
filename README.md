# 六六识字（森林识字乐园）

面向 3-6 岁孩子的横屏卡通识字小游戏。按「森林识字乐园学习流程」原型图重做：**森林入口首页 → 关卡详情地图 → 玩 → 认 → 练 → 写 → 说 → 结算 → 回关卡详情**，当前以「苹」字（苹果）做完整流程。

## 当前状态

- 技术栈：React 19.3.1 + Vite 8.4.6 + TypeScript 7.1.2 + Zustand 5.1.1 + `hanzi-writer` 3.7.3 + `animal-island-ui` 4.1.1（弹窗 / 按钮 / 加载）+ `@fontsource/zcool-kuaile`（标题圆体）。
- 画面：全部是自绘 SVG 2.5D 插画 + DOM/CSS，无 Three.js / R3F / GSAP；动画用 CSS keyframes。
  - `src/art/Fox.tsx`：绿围巾小狐狸向导，5 种姿势 `wave / happy / point / cheer / look`。
  - `src/art/Apple.tsx`：带高光、果柄、绿叶的立体红苹果。
  - `src/art/icons.tsx`：星星、喇叭、暂停、返回、挂锁、树、书、柱状图、齿轮、爪印、对勾、播放、麦克风、小手等自绘 SVG。
  - `src/art/backgrounds.tsx`：`HomeBackdrop`（风车、红顶小屋、木桥小溪、小路）、`MapBackdrop`（城堡、小路）、`PlayBackdrop`（苹果树、栅栏）、`LessonBackdrop`（柔焦森林）、`ResultBackdrop`（暖光空地）。
- 课程内容：`public/content/curriculum.json` 只登记真实课时 `ping`；`public/content/lessons/ping.json`（苹 · píng · 苹果）；`public/content/hanzi/` 放 `u82F9.json`（苹，8 笔）、`u679C.json`（果）、`u82B1.json`（花）、`u6811.json`（树），来自 hanzi-writer-data。
- 玩法：
  - 玩：苹果树上 3 个苹果，点完 3 个（计数器 0/3 → 3/3）自动进认；当前目标苹果带金色光环。
  - 认：大卡片「苹 + 苹果」+ 喇叭，旁白「这是：苹果」，读完自动进练（点卡片可提前进入）。
  - 练：3 轮，每轮 4 个竖排胶囊选项（苹 / 果 / 花 / 树，每轮打乱），点对变绿打勾、点错抖动，全部答完自动进写。
  - 写：`hanzi-writer` 的 `quiz()` 做笔顺描红判定，本地 `u82F9.json` 通过 `charDataLoader` 离线喂给库；田字格带虚线十字与对角线、红色起笔圆点、指向小手；写完自动进说。
  - 说：浏览器中文语音识别跟读「苹果」，不支持 / 失败时可点「我读好了」兜底；完成后自动进结算。
  - 结算：金色绶带「太棒了！」+「你已经认识了 苹果！」、欢呼小狐狸、旋转光芒、飘浮星星、喇叭重听、「继续学习」记星并回关卡详情。
- 横屏优先：`844×390`、`667×375` 主验收，`1280×720` 桌面验收；竖屏窄屏（如 `390×844`）显示「请把设备横过来」覆盖提示，不锁系统方向。
- 首页三个木牌按钮都有真实弹窗：家长中心（声音开关、进度重置二次确认）、学习报告（本地星星与每课状态）、设置（声音开关、横屏说明）。

## 本次验证结果

- `pnpm typecheck` 通过；`pnpm test` 通过（3 个测试文件、18 条用例）；`pnpm build` 通过。
- 用无头 Chromium 在真实开发服务器 `http://localhost:5173/` 跑通完整流程，**全程 0 pageerror、0 console error**：
  - 首页（1280×720、844×390、667×375）：Logo、三木牌菜单、星星胶囊、小狐狸、气泡、开始冒险按钮、背景风车 / 小屋 / 木桥 / 小溪显示正常；三个弹窗均可打开关闭。
  - 关卡详情：点锁定石台气泡提示「这一关还没开放 先认识「苹」字吧！」；点苹果石台进入课程。
  - 玩：依次点 3 个苹果，计数 0/3 → 3/3，苹果弹出消失并自动进入认。
  - 认 / 练 / 写 / 说 / 结算：认自动推进；练 3 轮点「苹」变绿打勾；写按 `u82F9.json` 的 `medians` 真实鼠标拖完 8 笔；说用「我读好了」兜底；结算点「继续学习」回到关卡详情，`localStorage` 记录星星，首页星星胶囊显示 3。
  - `390×844` 竖屏旋转提示正常覆盖。

## 七个界面与原型图对应

1. **首页（流程图 1）**：左上木质挂牌 Logo「森林识字乐园」+ 小书本、左侧三个木牌按钮（家长中心 / 学习报告 / 设置）、右上星星计数胶囊、挥手小狐狸、气泡「和我一起在森林里学习汉字吧！」+ 爪印、大黄圆角「开始冒险」按钮（白色播放三角）。
2. **关卡详情（流程图 2）**：左上圆木返回键、顶部木牌「第一章：森林探险」、左下指路小狐狸 + 气泡「采集苹果，认识“苹”字吧！」、沿小路排开的 1 个发光苹果石台（3 星）+ 3 个带锁灰石台、右下米白棕框详情卡（苹 + 苹果 + 苹果 + 橙色喇叭）。
3. **玩（流程图 3）**：左上暂停、顶部木牌「找到所有的苹果吧！」、下方苹果计数胶囊「0/3」、苹果树与 3 个苹果（右侧最大带光环）、左下侧身望树的小狐狸。
4. **认（流程图 4）**：左上暂停、居中偏右米白棕框大卡（左上胶带、右上橙色喇叭、大号楷体「苹」、立体苹果）、左下挥手小狐狸、底部气泡「这是：苹果」。
5. **练（流程图 5）**：顶部木牌「请选择正确的汉字」、棕框大卡（苹果图片 + 4 个竖排胶囊选项，点对变绿打勾）、左下开心小狐狸。
6. **写（流程图 6）**：左上暂停、顶部小卡（喇叭 + 苹）、大田字格木框卡片（灰色字迹、红色起笔点、指向小手）。
7. **说 / 结算（流程图 7）**：金色双层绶带「太棒了！」「你已经认识了 苹果！」、欢呼小狐狸 + 旋转光芒 + 飘浮星星、橙色喇叭按钮与「继续学习」木质胶囊按钮。

## 目录与职责

- `public/content/`：`curriculum.json`、`lessons/ping.json`、`hanzi/*.json`。
- `src/art/`：`Fox.tsx`、`Apple.tsx`、`icons.tsx`、`backgrounds.tsx`（纯 SVG 素材与场景）。
- `src/screens/HomeScreen.tsx`：首页布局与 Logo / 开始按钮 SVG。
- `src/screens/HomeModals.tsx`：家长中心、学习报告、设置弹窗。
- `src/screens/MapScreen.tsx`：关卡详情石台、详情卡、锁定提示。
- `src/screens/LessonScreen.tsx`：五步与结算的全部界面组件。
- `src/screens/stages/HanziWriterCard.tsx`：hanzi-writer 实例、`quiz()` 回调桥接、红色起笔点定位、田字格、尺寸自适应与销毁清理。
- `src/engine/`：`PlayStage / LearnStage / PracticeStage / WriteStage / SpeakStage / ResultStage` 与 `LessonSession`；`PlayState.taps/total` 表示已找到苹果数 / 总数（`play.apples` 默认 3）；`TIMING.learnAdvanceMs / speakAdvanceMs` 控制自动推进。
- `src/audio/`：`narrator`（系统 TTS）、`sfx`（Web Audio 合成提示音）、`recognizer`（浏览器语音识别）。
- `src/store/useAppStore.ts`：路由（`home | map | lesson`）、课程加载、进度、声音开关。
- `src/ui/hud.css`：全部界面样式（`--k` 缩放系统、木牌、气泡、卡片、各步布局、动画）。
- `src/ui/Hud.tsx`：退出确认弹窗 `ExitModal`。

## 加一个新字

1. 在 `public/content/hanzi/` 加该字的 1024 制笔画 JSON（`strokes` + `medians`，文件名按 Unicode 码位，如 `u82F9.json`）。
2. 在 `public/content/lessons/` 写对应课程 JSON（`play.apples` 可省略，默认 3；`write.strokeNames` 数量需与笔画数一致；`learn.words` 需包含目标字）。
3. 在 `public/content/curriculum.json` 的 `lessons` 里登记该课程 id。未登记的格子保持灰色带锁占位，不要伪造开放汉字。
4. 若新字不是「苹果」主题，需要同步调整 `LessonScreen.tsx` 里的玩环节文案 / 苹果素材与 `PlayBackdrop` 场景。

## 运行与验证

- 脚本：`pnpm dev`、`pnpm preview`、`pnpm typecheck`、`pnpm test`、`pnpm build`。
- 开发服务器：`http://localhost:5173/`。`vite.config.ts` 已配置 `server.watch.usePolling = true`（400ms 轮询），避免沙箱内文件变更不触发 HMR；若新加的 `public/` 文件返回 HTML，重启一次 dev server 即可。
- 验收视口：横屏 `844×390`、小横屏 `667×375`、桌面 `1280×720`；竖屏 `390×844` 应看到「请把设备横过来」提示。
- 自动化提示：无头 Chromium 在 macOS 沙箱里会因 Mach 端口权限启动失败，需在宿主机执行；带无限循环动画的按钮用 `click({ force: true })`；写环节按 `u82F9.json` 的 `medians` 用 Positioner 公式（`padding=12`，`y = size - padding - (charY + 124)*scale`）转屏幕坐标后真实拖拽。

## 已知风险与注意点

- 原型图是 3D 渲染质感的插画，本项目用自绘 SVG 做 2.5D 还原：构图、配色、元素、文案、玩法与原型一致，但光影细腻度与 3D 体积感属于矢量风格，不是逐像素一致。
- 「说」环节原型图没有单独画面，当前按同一画风设计（苹果 + 苹果词卡 + 话筒 + 兜底按钮）。
- 标题字体 `ZCOOL KuaiLe` 由 fontsource 按 unicode-range 切片按需加载；`animal-island-ui` 自带 Noto Sans SC 字体切片，构建产物字体文件较多但运行时只加载用到的子集。
- 语音识别仍依赖浏览器能力，保留「我读好了」兜底。
- 首页 / 地图的自动推进依赖引擎计时，测试里可注入 `random` 与 `now` 精确控制。

## 推荐 GIT 提交文本

`按森林识字乐园原型重做「苹」字全流程：SVG 卡通场景、小狐狸向导与找苹果玩法`
