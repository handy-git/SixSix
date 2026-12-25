# 六六识字 · Agent 接手规则

## 先读

- 项目说明、当前进度、目录、验证状态与风险统一放在 `README.md`，接手前先完整阅读。
- 本文件只放 agent 接手时的硬性约束和当前重点，避免和 `README.md` 重复。

## 协作约束

- 始终用中文回复，称呼用户为「彦祖」。
- 需求不明确先澄清；存在多种方案时说明权衡；有更简单方案直接指出。
- 只改与需求直接相关的代码，不顺手重构、不提前设计、不加需求外功能。
- 能用现成开源组件/框架的地方优先用现成的（弹窗/按钮/加载用 `animal-island-ui`、描红用 `hanzi-writer`、状态用 Zustand、标题字体用 `@fontsource/zcool-kuaile`），不要重复造轮子。
- 未明确要求，不主动执行构建、测试；原任务若已明确要求验证，按任务要求执行。
- 完成后必须说明：潜在问题、风险点、性能影响、推荐 GIT 中文提交文本。

## 项目硬性约束

- 横屏优先：手机/平板横屏是主场景；竖屏窄屏要显示“请把设备横过来”的提示，不强行锁定系统方向。
- 学习流程固定为五步：`玩 → 认 → 练 → 写 → 说`；`result` 是五步后的结算页。
- 流程与画面严格按用户的「森林识字乐园学习流程」原型图（`~/Downloads/森林识字乐园学习流程.png`）：首页 → 关卡详情 → 五步学习 + 结算 → 回到关卡详情；画风、文案、布局以原型为准（原型带感叹号，文案按原型保留）。
- 真实开放课程只有 `curriculum.json` 里登记的（当前只有「苹」）；地图后面的锁定石台只画灰色带锁占位，**不要伪造其他开放汉字或伪造课程 JSON**。
- 视觉方向：明亮柔和的卡通森林（自绘 SVG 2.5D 场景 + 小狐狸向导 + 立体红苹果），汉字始终是视觉核心、大字号高对比、保留田字格；不要退回普通网页表单卡片。
- 弹窗、按钮、加载沿用 `animal-island-ui`；图标为 `src/art/icons.tsx` 自绘 SVG（为了和原型一致）。
- 当前已有 Git 基线提交；不要假设可以改写历史，也不要在未要求时主动 commit。

## 当前交接重点

- 技术栈：React 19 + Vite + TypeScript + Zustand + `hanzi-writer@3.7.3` + `animal-island-ui` + `@fontsource/zcool-kuaile`。画面全部是 DOM/SVG（无 Three.js / R3F / GSAP），动画用 CSS keyframes。
- 五步顺序仍是 `PlayStage → LearnStage → PracticeStage → WriteStage → SpeakStage → ResultStage`；页面不再显示五步步骤胶囊，顶部只保留暂停按钮（结算页无暂停）。
- 场景与文件对应：
  - 首页 `HomeScreen.tsx` + `art/backgrounds.tsx` 的 `HomeBackdrop`：木牌 Logo、左侧三木牌按钮（家长中心 / 学习报告 / 设置）、右上星星胶囊、挥手小狐狸、气泡、大黄「开始冒险」按钮。
  - 关卡详情 `MapScreen.tsx` + `MapBackdrop`：返回键、章节木牌、指路小狐狸 + 气泡、1 个发光苹果石台（3 星）+ 3 个带锁石台、右下详情卡（苹 + 苹果 + 苹果 + 喇叭）。点苹果石台或详情卡开始学习；点锁定石台气泡提示「这一关还没开放」。
  - 玩 / 认 / 练 / 写 / 说 / 结算都在 `LessonScreen.tsx`：`PlayBackdrop`（苹果树 + 3 个可点苹果，计数器 0/3）、`LessonBackdrop`（认/练/写/说共用柔焦森林）、`ResultBackdrop`（结算暖光空地）；写环节用 `stages/HanziWriterCard.tsx`。
- 角色与素材：`src/art/Fox.tsx` 提供 `wave / happy / point / cheer / look` 五种姿势；`src/art/Apple.tsx` 立体苹果；`src/art/icons.tsx` 自绘图标；`src/art/backgrounds.tsx` 五张 SVG 场景。没有位图角色/场景素材。
- 课程内容：`public/content/curriculum.json` = `["ping"]`；`lessons/ping.json`（苹，píng，苹果；练 3 轮 × 4 选项，干扰字 果/花/树；写 8 笔）；`hanzi/u82F9.json`（苹）、`u679C.json`（果）、`u82B1.json`（花）、`u6811.json`（树），来自 hanzi-writer-data。
- 玩法与推进：玩环节找 3 个苹果（`play.apples`，默认 3），找齐后 900ms 自动进认；认环节旁白读完 1.5s 自动进练（点卡片也可提前进入）；练答对 3 轮自动进写；写完 1.6s 自动进说；说支持语音识别 + 「我读好了」兜底，完成后 1.3s 自动进结算；结算点「继续学习」记星并回关卡详情。
- 尺寸系统：`.ss-screen` 上定义 `--k: calc(min(100vh, 56.25vw) / 720)`，设计基准 1280×720；新增尺寸用 `calc(N * var(--k))`，位置用百分比锚点。字体变量 `--font-title`（ZCOOL KuaiLe）、`--font-kai`（楷体，汉字与选项）、`--font-body`（正文）。
- 验收视口：`844×390`、`667×375`、`1280×720`；竖屏 `390×844` 必须看到旋转提示。临时视口验证完要 reset。
- 自动化验收：无头 Chromium 在 `/Users/handy/Library/Caches/ms-playwright/chromium_headless_shell-1208/.../chrome-headless-shell`，Playwright 在 `/Users/handy/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs`。带无限循环动画的按钮（开始冒险等）用 `click({ force: true })`；练环节点 `.ss-option-btn`；玩环节点 `.ss-play-apple:not([data-collected="true"])`；描红用 `HanziWriter` 的 Positioner 公式（`padding=12`，`x = padding + charX*scale`，`y = size - padding - (charY + 124)*scale`）沿 `u82F9.json` 的 `medians` 拖拽；DEV 环境暴露 `window.__appStore`。
- 语音识别在 `src/audio/recognizer.ts`，不支持/权限拒绝/失败时必须用“我读好了”兜底；说字不参与扣星。
- 沙箱里 Vite 默认 chokidar 监听可能收不到外部写入，已在 `vite.config.ts` 开启 `watch.usePolling = true`；改完代码若怀疑页面没更新，先 `curl` 对应模块 URL 核对源码。
- 若 `pnpm dev` 报端口占用，先查 `5173` 上是否有残留 vite 进程，避免重复启动。

## 下一步

1. 阅读 `README.md`。
2. 有新需求时先确认是否进入多字课程（往 `curriculum.json` 加真实课时与 hanzi 数据）、正式录音/音效文件（届时可接 Howler）或跨天复习（届时可评估 FSRS）。
3. 若改代码，按任务要求执行 `pnpm typecheck` / `pnpm test` / `pnpm build`，并用横屏视口走一遍完整流程。
