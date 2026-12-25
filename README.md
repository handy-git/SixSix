# 六六识字（森林识字乐园）

面向 3-6 岁孩子的横屏 Low Poly 卡通识字小游戏。当前以单字「大」做完整流程：**森林入口首页 → 关卡详情地图 → 玩 → 认 → 练 → 写 → 说 → 结算 → 回关卡详情**。

## 当前状态

- 技术栈：React 19.3.1 + Three 0.188 + React Three Fiber 9.8.2 + Drei 10.7.9（`useGLTF` / `Clone` / `useAnimations`）+ Vite 8.4.6 + TypeScript 7.1.2 + GSAP 3.15.1 + Zustand 5.1.1 + `hanzi-writer` 3.7.3。
- 学习流程固定五步：`玩 → 认 → 练 → 写 → 说`，最后进结算页；结算页不占五步步骤条（顶部保留由 `stepIndex / stepTotal` 驱动的五步胶囊）。
- 页面流转：`home`（首页）→ `map`（关卡详情）→ `lesson`（五步与结算）→ 结算点「继续学习」回到 `map` 并点亮星星。
- 开源美术资源已全部下载打包成本地 `.glb` 放在 `public/models/`（运行时零外链）：
  - 场景模型来自 Kay Lousberg 官方 CC0 包（KayKit Medieval Hexagon Pack 的树、树丛、岩石、草坡、云朵、睡莲、小旗、木栅栏、红顶小屋、风车、木桥 + City Builder Bits 的灌木、长椅），同一 Low Poly 色板贴图体系。
  - 角色模型 6 个可在「设置 → 人物设置」切换：默认 `fox`（小狐狸，按流程图默认绿围巾小狐狸向导，代码加了绿围巾与小挎包配饰）、`rogue`（绿衣小男孩 KayKit，带原生骨骼 Idle/Jump/Cheer 动画）、`mage`（紫帽小法师）、`knight`（金发小骑士）、`shiba`（柴犬）、`pug`（奶黄小狗）。选择持久化在 `localStorage`（`sixsix.character.v1`）。
  - 模型来源、作者与许可证清单见 `public/models/CREDITS.txt`（正式上线前按该清单统一核对或购买授权；默认狐狸模型原作为 CC-BY Jake Blakeley）。
- 当前只开放课程目录 `curriculum.json` 里的真实课时（现在只有「大」）；关卡详情里后面的 3 个灰色带锁方格只是「未开放占位石台」，**没有伪造其他开放汉字或课程**。
- 横屏优先：`844×390` 主验收；`667×375` 小横屏适配；竖屏窄屏（如 `390×844`）显示「请把设备横过来」覆盖提示，不锁系统方向。

## 本次验证结果

- `pnpm typecheck` 通过（按 AGENTS 约束未主动执行 `pnpm test` / `pnpm build`，旧 `TraceLogic` 和 31 条单元测试代码保留未动）。
- 用无头 Chromium 在真实开发服务器 `http://localhost:5173/` 跑通完整流程，**全程 0 pageerror、0 console error、0 HTTP 失败**：
  - 首页渲染小狐狸（绿围巾+挎包）与 KayKit 森林（圆树、风车、红顶小屋、木桥池塘、白云）；射线遮挡检测确认相机到角色的第一命中就是角色自身网格（无遮挡）。
  - 「设置」里一行 6 个角色卡完整显示不裁切、头像全部加载成功；切换绿衣小男孩后场景实时换人并记忆，再切回小狐狸正常。
  - 关卡详情点下一个方格，角色用 GSAP 跳过去、相机 `x` 从 `0 → 1.8 → 7.2` 平滑跟随；锁定方格显示未开放卡；跳回「大」字块后角色精确落回顶面原像素位置。
  - 五步：玩点三下长笔画 → 认组词与朗读 → 练三轮竖排大按钮点「大」（点对变绿打勾、点错抖动）→ 写用 `hanzi-writer` `quiz()` 真实鼠标沿骨架描完三笔 → 说用「我读好了」兜底 → 结算金绶带与欢呼角色拿 3 星 → 「继续学习」回地图，星星计数变 3 并写入 `localStorage`。
  - `667×375` 下练按钮、写田字格与底部胶囊无重叠；`390×844` 旋转提示正常覆盖。

## 七个界面/流程与设计对应

1. **首页（流程图 1）**：左上木质挂牌 Logo「森林识字乐园」（带小书本）+ 左侧竖排三个木牌按钮（家长中心 / 学习报告 / 设置，全部有真实弹窗功能）+ 右上星星计数胶囊 + 向导站在小路上 + 气泡「和我一起在森林里学习汉字吧」 + 大黄圆角方块「开始冒险」按钮。点「开始冒险」进关卡详情。
   - 家长中心：音效与朗读开关（持久化）、学习记录重置（两步确认）。
   - 学习报告：展示真实本地星星数与每课学会状态。
   - 设置：6 个开源角色一行卡片实时切换并记忆。
2. **关卡详情（流程图 2）**：左上圆木返回键 + 顶部木牌「第一章：森林探险」+ 右上星星胶囊；缩小的方格田字格字块沿小路向右排开（字块宽约 90px，不再用大巨块），当前格有金色光环、角色站在顶面；后面是灰色带锁方格。点击任意格子或左右圆形切格按钮，角色跳到对应格、镜头自动向右跟随；底部详情卡显示「大」+ 组词图标 + 拼音 + 3 星记录 + 喇叭发音按钮 + 「开始闯关」（锁定格显示未开放说明）。
3. **玩（流程图 3）**：左侧伙伴陪伴，右侧田字格 3D 字牌，点 3 下让「大」三笔依次长出（沿用 `PlayStage`），伙伴随每次点击跳动、完成欢呼；底部棕框米白对话框带「点一下 / 去认一认」黄按钮。
4. **认（流程图 4）**：左侧伙伴陪伴，右侧田字格三笔飞入合成「大」，顶部拼音 `dà`，底部对话框带组词胶囊（大象/大人/大小）、黄圆喇叭按钮与「去练一练」。
5. **练（流程图 5）**：左侧伙伴陪伴，右侧米白棕框大卡 + 木牌「请选择正确的汉字」+ **竖排大胶囊选项按钮**（点对变绿打勾、点错抖动），直接派发引擎 `choose` 动作，不改判定逻辑。
6. **写（流程图 6）**：使用开源 **`hanzi-writer`** 的 `quiz()` 做笔顺描红与判定，本地 `u5927.json` 通过 `charDataLoader` 离线喂给库；外面套暖木色厚框 + 珊瑚色田字格十字虚线 + 精确计算的**红色起笔圆点**；顶部喇叭字音牌、左下笔画进度胶囊、右下「看演示」（触发库自带笔画高亮提示）与完成后的「去读一读」。失误回调同步 `WriteStage.mistakes` 参与星级结算。
7. **结算（流程图 7）**：顶部金色绶带「太棒了」+ 学会字与星数，左侧伙伴欢呼跳动（KayKit 角色播 `Cheer`，动物角色 GSAP 跳起）+ 金色星星，右侧立体「大」字 + 星星 + 撒花；底部喇叭重听奖励语音、「再学一遍」、「继续学习」（结算星星并回关卡详情）。
   - 「说」作为第 5 步保留在结算前：沿用浏览器中文语音识别 + 「我读好了」兜底，伙伴在读完时欢呼。

## 选型核对（与用户建议清单的关系）

- **已采用并跑通**：Three.js（R3F + Drei）、本地汉字数据（hanzi-writer 同源 1024 JSON）、**Hanzi Writer**（写环节）、GSAP（统一驱动 3D/DOM 位移、跳格弧线、镜头跟随与角色动作，不再额外引 Motion）。
- **本次未引入（避免重写已跑通流程或无素材空转）**：
  - Phaser：不引入第二个 2D 渲染器与画布，R3F 与 DOM 已覆盖五步与流程图交互。
  - `cnchar` / `pinyin-pro`：当前课程拼音与组词是精编离线 JSON；以后支持任意自定义汉字时再加 `pinyin-pro`。
  - FSRS：跨天间隔重复算法，等有多字长期复习计划表时再接。
  - `sherpa-onnx`：本地 ASR 需下载 WASM 和几十 MB 模型，测试阶段用浏览器中文识别 + 兜底已跑通；要求离线识别时再评估。
  - Howler.js：当前音效是 Web Audio 合成、语音是 TTS，没有 mp3/ogg 文件；接入正式录音素材时再接 Howler。
  - Lottie：有设计师提供的 Lottie JSON 素材时再接，当前用星星和撒花粒子。

## 目录与职责

- `public/models/`：全部本地 GLB 角色与 KayKit 场景模型 + `CREDITS.txt` 授权来源说明。
- `public/characters/*.png`：用生产同款 `<CharacterModel>` 离线渲染的 6 张角色头像（设置卡片与家长中心按钮用）。
- `src/three/characters.ts`：6 个可切换角色的注册表（id、名称、GLB 路径、是否骨骼角色、朝向、默认高度、头像路径）与预加载。
- `src/three/CharacterModel.tsx`：Drei `useGLTF` + `<Clone>` + `useAnimations` 的角色封装，GSAP 驱动跳跃与欢呼，狐狸带绿围巾与挎包配饰；局部原点为脚底中心。
- `src/three/KayKitModel.tsx`：场景 GLB 组件（`height` / `width` / `span` 三种缩放模式；`span` 按水平最长边缩放，防止把厚度方向放大成巨型物体）。
- `src/three/IslandScene.tsx`：共享森林场景（椭圆草地岛、弯曲泥土路 `DirtPath`、池塘木桥 `Pond`、KayKit 树/房/风车/栅栏/岩石/云）与三机位 `CameraRig`（`mapCameraPan` 供 GSAP 驱动镜头横向跟随）。
- `src/three/HomeKid.tsx`：关卡地图用的厚边田字格 `WordStone` 与顶面高度比例常量。
- `src/screens/HomeScreen.tsx`：首页 3D 角色与 HUD（木Logo、三木牌菜单、星星胶囊、气泡、开始冒险按钮）。
- `src/screens/HomeModals.tsx`：人物设置、学习报告、家长中心三个弹窗。
- `src/screens/MapScreen.tsx`：关卡详情 3D 节点/锁定方格、GSAP 跳格与镜头跟随、底部详情卡。
- `src/screens/LessonScreen.tsx`：五步与结算的场景装配、左侧伙伴陪伴、各步 HUD（含练的竖排按钮卡、写的容器、结算金绶带）。
- `src/screens/stages/HanziWriterCard.tsx`：hanzi-writer 实例创建、`quiz()` 回调桥接、红色起笔点定位、尺寸自适应与销毁清理。
- `src/engine/stages.ts`：`WriteStage` 新增 `writerMistake` / `writerStrokeDone` 动作分支（原 `TraceLogic` 与旧动作保留兼容）。
- `src/store/useAppStore.ts`：路由（`home | map | lesson`）、课程与笔画加载、进度、角色选择、音效开关、地图选中格 `mapIndex`。

## 加一个新字

1. 在 `public/content/hanzi/` 加该字的 1024 制笔画 JSON（`strokes` + `medians`）。
2. 在 `public/content/lessons/` 写对应课程 JSON。
3. 在 `public/content/curriculum.json` 的 `lessons` 里登记该课程 id——`init()` 会自动加载 `lessons` 数组，`MapScreen` 会把它排成向右延展的真实字块节点，角色点击即可跳过去。未登记的格子保持灰色带锁占位，不要伪造开放汉字。

## 运行与验证

- 脚本：`pnpm dev`、`pnpm preview`、`pnpm typecheck`、`pnpm test`、`pnpm build`。
- 开发服务器：`http://localhost:5173/`。`vite.config.ts` 已配置 `server.watch.usePolling = true`（400ms 轮询），避免沙箱内文件变更不触发 HMR；若新加的 `public/` 文件返回 HTML，重启一次 dev server 即可。
- 验收视口：横屏 `844×390`、小横屏 `667×375`、桌面 `1280×720`；竖屏 `390×844` 应看到「请把设备横过来」提示。
- 自动化提示：无头 Chromium 在 macOS 沙箱里会因 Mach 端口权限启动失败，需在宿主机执行；写环节按 `u5927.json` 的 `medians` 用 Positioner 公式（`y = size - padding - (charY + 124)*scale`）转屏幕坐标后真实拖拽。
- 控制台可能只剩 `THREE.Clock` 弃用提示，应用本身应无报错。

## 已知风险与注意点

- 三个 KayKit 骨骼角色 GLB 各约 2.3MB（保留 5 段动画、未做 meshopt 压缩，求稳优先），场景 GLB 每个约 18~157KB；本地测试加载无感，上线前可用 `@gltf-transform` 的 `meshopt`（注意 `keepLeaves: true` 且保留 Skin，或专用 pipeline 验证蒙皮）与 CDN 压缩减小体积。
- `fox.glb` 是静态四足模型（CC-BY Jake Blakeley），绿围巾和小挎包是代码挂的简单几何配饰，和定制原画稿会有差距；若后续买了原画定制小狐狸模型，只需替换 `public/models/fox.glb`（保持命名或改 `characters.ts` 路径）。
- 语音识别仍依赖浏览器能力，保留「我读好了」兜底。
- 练习 `PracticeHud` 改成了 DOM 竖排按钮（每轮 3 个最合适；若未来把 `perRound` 改成 4 个以上要复核卡片高度）。
- 未触碰工作区中非本任务产生的 `.dumate/`、`.qoder-input-images/`、`docs/` 目录。

## 推荐 GIT 提交文本

`按森林识字乐园流程图重做首页与关卡地图，接入开源角色场景模型与 hanzi-writer 描红`
