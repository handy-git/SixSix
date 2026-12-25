# 六六识字 · Agent 接手规则

## 先读

- 项目说明、当前进度、目录、验证状态与风险统一放在 `README.md`，接手前先完整阅读。
- 本文件只放 agent 接手时的硬性约束和当前重点，避免和 `README.md` 重复。

## 协作约束

- 始终用中文回复，称呼用户为「彦祖」。
- 需求不明确先澄清；存在多种方案时说明权衡；有更简单方案直接指出。
- 只改与需求直接相关的代码，不顺手重构、不提前设计、不加需求外功能。
- 能用现成开源组件/框架的地方优先用现成的（模型与骨骼用 Drei、动画补间用 GSAP、描红用 hanzi-writer、弹窗按钮用 animal-island-ui、图标用 naive-icons），不要自己手搓重复实现。
- 未明确要求，不主动执行构建、测试；原任务若已明确要求验证，按任务要求执行。
- 完成后必须说明：潜在问题、风险点、性能影响、推荐 GIT 中文提交文本。

## 项目硬性约束

- 横屏优先：手机/平板横屏是主场景；竖屏窄屏要显示“请把设备横过来”的提示，不强行锁定系统方向。
- 学习流程固定为五步：`玩 → 认 → 练 → 写 → 说`；`result` 是五步后的结算页，不占步骤条。
- 流程结构按用户的「森林识字乐园」流程图：首页（森林入口 + 小狐狸向导）→ 关卡详情（`map` 字块地图）→ 五步学习 + 结算 → 回到关卡详情。
- 真实开放课程只有 `curriculum.json` 里登记的（当前只有「大」）；地图后面的锁定方格只画灰色带锁石台占位，**不要伪造其他开放汉字或伪造课程 JSON**。
- 视觉方向：Low Poly 卡通森林「明亮、柔和、可爱、不过度艳丽」，汉字始终是视觉核心、大字号高对比、保留田字格签名；不要退回普通网页表单卡片。
- UI 遵循 `animal-island-ui` 与 `naive-icons`；文案不使用感叹号、句尾句号或 emoji。
- 当前已有 Git 基线提交；不要假设可以改写历史，也不要在未要求时主动 commit。

## 当前交接重点

- 技术栈：React 19 + Three 0.188 + React Three Fiber + Drei（`useGLTF` / `Clone` / `useAnimations`）+ GSAP + Zustand + `animal-island-ui` + `hanzi-writer@3.7.3`（写环节用它的 `quiz()`，旧 `TraceLogic` 保留未删，通过 `WriteStage` 新增的 `writerMistake` / `writerStrokeDone` 动作桥接）。
- 五步顺序仍是 `PlayStage → LearnStage → PracticeStage → WriteStage → SpeakStage → ResultStage`；`LessonSnapshot` 的 `stepIndex / stepTotal` 驱动五步胶囊。
- 场景与文件名对应关系：`IntroScene` = 认；`LessonScreen` 内的 `PracticeHud`（DOM 竖排胶囊按钮）= 练（原 `ChooseScene` 已删）；`HanziWriterCard.tsx` = 写（原 `TraceScene` 已删）；`PlayScene` / `SpeakScene` / `ResultScene` 保留。
- 首页与向导：`HomeScreen.tsx`（森林入口 + 当前角色站在小路上 + 木Logo + 家长中心/学习报告/设置三木牌弹窗 + 大黄开始冒险按钮）→ `MapScreen.tsx`（关卡详情：字块沿 X 向右排开，点击其他格子 `CharacterModel` 用 GSAP 跳过去，`mapCameraPan.x` 被 GSAP 平滑驱动让镜头自动跟随）。
- 开源模型与角色：`public/models/` 下全部是本地 GLB（Kay Lousberg 的 KayKit 人物与场景模型、Quaternius 动物、Jake Blakeley 小狐狸），来源与授权记录在 `public/models/CREDITS.txt`；`CharacterModel.tsx` 封装 6 个可切换角色，默认 `fox`（绿围巾小狐狸），选择存在 `localStorage` 的 `sixsix.character.v1`，设置弹窗里切换。
- `CameraRig` 按 `screen`（`home` / `map` / `lesson`）切换机位：课程固定用 `CAMERA_POSITION` / `CAMERA_TARGET`；`useStageArea` 只服务课程场景。
- 场景小模型缩放注意：KayKit 的栅栏、桥、扁石头、云等模型长度方向不一定在 X 轴，给 `KayKitModel` 传 `span`（按水平占地最长边缩放），不要按厚度轴缩放成巨型物体。
- 横屏验收视口 `844 x 390`、小横屏 `667 x 375`；竖屏 `390 x 844` 必须看到旋转提示。临时视口验证完要 reset。
- 自动化验收建议用无头 Chromium（宿主机运行避开沙箱 Mach 端口限制）；描红用 `HanziWriter` 的 Positioner 公式换算屏幕坐标（`x = padding + charX*scale`，`y = size - padding - (charY + 124)*scale`）沿 `u5927.json` 的 `medians` 拖拽；练环节直接点 `.ss-option-btn`。DEV 环境暴露了 `window.__appStore`、`window.__scene`、`window.__camera`。
- 语音识别在 `src/audio/recognizer.ts`，不支持/权限拒绝/失败时必须用“我读好了”兜底；说字不参与扣星。
- 沙箱里 Vite 默认 chokidar 监听可能收不到外部写入，已在 `vite.config.ts` 开启 `watch.usePolling = true`；改完代码若怀疑页面没更新，先 `curl` 对应模块 URL 核对源码。
- 若 `pnpm dev` 报端口占用，先查 `5173` 上是否有残留 vite 进程，避免重复启动。

## 下一步

1. 阅读 `README.md`。
2. 有新需求时先确认是否进入多字课程（往 `curriculum.json` 加真实课时）、正式录音/音效文件（届时可接 Howler）或跨天复习（届时可评估 FSRS）。
3. 若改代码，按任务要求执行 `pnpm typecheck` / `pnpm test` / `pnpm build`，并用横屏视口走一遍完整流程。
