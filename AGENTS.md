# 六六识字 · 开发与字包规范

面向 AI 维护者和团队协作者。用户使用说明见 `README.md`。

## 项目边界

- 技术栈：React 19 + Vite + TypeScript + Zustand + `hanzi-writer` + `animal-island-ui`。
- 页面流程：首页 → 地图 → `玩 → 认 → 练 → 写 → 说` → 结算 → 地图。
- 横屏优先；竖屏显示旋转提示，不锁定系统方向。
- 内容由字包驱动：`src/lessons/<id>/` 一个目录就是一节真实的课，`registry.ts` 自动发现。地图只展示真实字包，不要伪造课程数据。
- 公共层负责舞台、导航、音频、通用动效和基础组件；具体汉字的文案、题型、玩法和专属素材必须在字包内。
- 多个成员并行新增字包时，每个人只新增自己的字包目录，不修改公共文件或其他字包，避免在排序表、语音表、地图或测试清单里集中改同一处产生 Git 冲突。

## 架构位置

- 页面：`src/screens/`
- 公共阶段组件：`src/screens/stages/`（`HanziDemo`、`HanziWriterCard`、`SpeakScene`、`WriteScene`、`ResultScene` 等可复用组件）
- 通用素材与森林背景：`src/art/`
- 学习引擎：`src/engine/`
- 音频、预生成旁白与语音识别：`src/audio/`
  - 公共语音入口：`src/audio/voice/index.ts`（自动发现字包语音，不维护字包名单）
  - 跨字包共用语音：`src/audio/voice/system/`
  - 字包语音：`src/lessons/<id>/voice/`
- 公共样式：`src/ui/hud.css`、`src/ui/motion.css`
- 通用舞台：`src/ui/StageShell.tsx`
- 字包：`src/lessons/<id>/`
- 学习进度：`src/progress/progressStore.ts`、`src/progress/cloudSync.ts`、`src/store/useAppStore.ts`
- 云同步后端：`cloud-functions/api/`（接口）、`cloud-functions/_shared.js`（公共逻辑）、`db/migrations/`（幂等建表迁移，由 `edgeone.json` 在部署时执行）

## 新增一个字

目标：新增一个字只新增 `src/lessons/<id>/` 一个自包含目录，不修改公共文件、其他字包、公共测试或公共样式。

```text
src/lessons/<id>/
  index.ts        # 校验内容并默认导出 LessonPackage，content.id = 目录名，自带 order
  content.ts
  hanzi.json      # 该字 strokes + medians（radStrokes 可选）
  art/            # 该字专属插画
  scenes/         # 该字专属玩法场景；可按需覆盖公共阶段场景
  voice/
    index.ts      # 默认导出该字包的 VoiceClip[]
    *.wav         # 该字包预生成语音
  <id>.css        # 所有类名/关键帧必须带 .ss-<id>-* 前缀
```

1. 目录名用小写英文、数字、短横线，必须等于 `content.id`；`_` 开头目录不注册。展示顺序写在字包 `index.ts` 的 `order` 字段里；不写则按目录 id 排在最后。不要再新增公共排序表。
2. 写 `content.ts`：`stages` 固定；`learn.sentence` 4–6 汉字且含本字；`learn.words` 含本字；`write.strokeNames` 数量等于笔画数；`practice.tasks` 的 `kind` 仅 `listen/picture/shape`、干扰字够 `perRound`；`speak.levels` 的 `kind` 仅 `char/word/sentence`；`play.goal ≤ 6`。
3. 写 `scenes/` 的专属玩法场景；玩、认、练必须围绕本字重新设计；写、说、结算默认直接引用 `src/screens/stages/` 的公共组件，只有确有字包差异时才在字包内覆盖。公共层不兜底缺失场景。
4. `index.ts` 先过校验再默认导出 `LessonPackage`，并带上本字包 `order`：

   ```ts
   export const lesson = assertLesson(rawContent)
   export const hanzi = assertHanzi(rawHanzi, lesson.char)
   assertLessonMatchesHanzi(lesson, hanzi)

   export default {
     order: 10,
     content: lesson,
     hanzi,
     art: { preview, backdrops: { play: PlayBackdrop } },
     scenes: { play: PlayScene, learn: LearnScene, practice: PracticeScene, write: WriteScene, speak: SpeakScene, result: ResultScene },
   } satisfies LessonPackage
   ```

5. 写 `voice/index.ts`，默认导出 `VoiceClip[]`，每个 clip 的 `texts` 列全运行时实际朗读的原文；音频放在同目录 `voice/`。公共语音入口会自动发现它，不需要改公共文件。
6. 所有专属样式写进 `<id>.css`，类名和 `@keyframes` 都带 `.ss-<id>-` 前缀，禁止向 `src/ui/hud.css`、`src/ui/motion.css`、`src/styles/global.css` 添加字包专属选择器、变量或关键帧。
7. 跑 `pnpm typecheck`、`pnpm test`、`pnpm build`，并按「验证」里的视口走完整五步。

玩法独立（硬性）：

- 玩、认、练三步的玩法、画面、题型、文案和素材必须围绕本字重新设计，禁止复用其他字包的场景与套路。
- 写、说、结算可复用公共阶段组件，但文案、拼音、语音和字形数据必须来自本字包。
- 只共用公共组件和样式 token（`StepProgress`、`HanziDemo`、`HanziWriterCard`、公共阶段场景、`.ss-card`、`.ss-replay-btn`、`Fox`、图标等），不复制其他字包场景，也不从其他字包 import。
- 公共组件只接收 `lesson` / `stage` / `driver` 等通用输入，不在内部出现具体汉字、具体字包名或专属玩法假设。

会超出字包范围、需要改公共层的：新增 Stage/Action、新题型 `kind`、新校验字段、改引擎规则或改公共阶段组件（动 `src/content`、`src/engine`、`src/screens`、`src/audio` 的公共逻辑）。正常新增字包不改 `registry.ts`、`useAppStore.ts`、`MapScreen.tsx`、语音注册入口、语音覆盖测试或公共样式。

## 公共层约束

- 公共代码不能出现具体汉字、专属道具、某个字包的业务文案、字包专属 class/keyframes 或字包专属 design token。
- 公共 CSS 只放跨字包复用的结构类；带 `.ss-<id>-` 前缀的东西必须放回对应字包 CSS。
- 页面统一使用 `StageShell`：背景层 + 内容层 + 常驻 HUD + 覆盖层。
- 动画优先复用 `src/ui/motion.css` 的 token 和 `ss-fx-*` 类，避免重复编写 keyframes。
- 弹窗和按钮优先使用 `animal-island-ui`；描红使用 `hanzi-writer`。
- 没有明确收益不引入新框架、状态库或 3D 引擎。
- 单个字包加载失败时，`registry.ts` 应给出可定位到目录或字段的错误。
- 云同步只走 `cloud-functions/`：前端不直连数据库、不打包 `SIX_SECRET_KEY`；云函数用 `context.env.SIX_URL` / `SIX_SECRET_KEY`；数据库变化写进 `db/migrations/*.sql` 且保持幂等。
- 星星只增不减：登录/同步时同一关取较大星星数；重置记录要连同云端当前用户进度一起清空；云同步失败时静默降级，本机 localStorage 进度必须照常可用。

## 语音与音效

### 旁白生成口径

- 儿童听到的固定旁白统一使用预生成的狐狸老师音频，不允许在场景或引擎里直接调用 `speechSynthesis`。浏览器系统语音只作为音频缺失、解码失败时的兜底。
- 统一音色提示词模板：

  ```text
  儿童识字 App 的狐狸老师配音：温柔亲切的年轻女声，语速稍慢，咬字清晰，语气按场景填写（鼓励 / 开心 / 温和提醒），安静录音，无背景音乐和音效。只朗读下面这句话，不要添加任何其他内容：<最终朗读文本>
  ```

- 单字音频要明确“只朗读这个汉字”，必要时注明声调；答错类提示必须温和、不批评。
- 朗读文本保持简洁，不擅自增加前缀、后缀或解释；产品文案改了，必须同步重新生成对应音频，避免旧音频读旧文案。
- 提交前音频使用 WAV、单声道、44.1kHz、16-bit；可用 ffmpeg 转换：`ffmpeg -i input.wav -ac 1 -ar 44100 -sample_fmt s16 output.wav`。

### 文件与映射

- 字包专属语音放在 `src/lessons/<id>/voice/`，命名为 `<id>-<场景>-<用途>.wav`。
- 跨字包共用语音放在 `src/audio/voice/system/`，命名为 `common-<用途>.wav`。
- 字包 `voice/index.ts` 默认导出 `VoiceClip[]`；`id` 与文件名一致，`texts` 列出所有能命中该音频的运行时原文。
- `src/audio/voice/index.ts` 自动汇总 system 和各字包清单，并用 `voiceKey()` 忽略空白、引号和句末标点；不要新增手工字包 import。不要做模糊包含匹配；动态拼接的长句必须按最终完整字符串生成和登记。
- 同一句话的展示形式和朗读形式不同（如带不带引号、句末标点或空格）时，在同一个 clip 的 `texts` 中列全。
- `src/audio/voice/coverage.test.ts` 自动遍历所有注册字包；修改本字包旁白时只更新本字包 `content.ts` 与 `voice/index.ts`，让覆盖测试自动检查。引擎动态拼出且无法只遍历 `content.ts` 得到的句子，要在测试的通用收集逻辑中补规则，而不是写死字包名。

### 播放与流程

- 引擎通过 `{ kind: 'say', text }` 效果发旁白；界面重听按钮可以调用 `narrator.say(text)`，其余流程不要另建播放器。
- `Narrator` 优先播放本地 clip，音频 `ended` 后触发语音结束回调；只有系统 TTS 兜底时才依赖浏览器语音事件。需要“说完再推进”的环节（如认完成、说结算）必须等待结束回调或保留无回调超时兜底，不能只用固定短定时器截断长音频。
- 音效（`pop`、`correct`、`wrong`、`strokeDone`、礼花等）继续走 `sfx.play(name)`，不要把短音效生成成人声，也不要把整句旁白塞进音效系统。
- 练环节答错统一播放温和提示人声和 `wrong` 音效；题目木牌仍保留原题提示，但答错时不重复朗读题干。
- 音频二进制直接提交到对应字包目录；前端不保存 TTS 密钥，不在运行时请求第三方 TTS。

## 学习流程

- 五步骨架固定：`play → learn → practice → write → speak`，`result` 是结算页；`lesson.stages` 必须严格等于 `play → learn → practice → write → speak → result`，`assertLesson` 会拒绝调换或缺步。
- 五步在界面上必须始终可见：左上角 `StepProgress` 把 玩/认/练/写/说 五个小圆牌聚成一行，当前一步高亮（不显示「第几步」，也不放到右侧）；字包场景不要绕开这个公共组件。
- 每一步只约定目标，不约定具体玩法：玩（趣味互动引入本字）→ 认（字形与字义）→ 练（巩固辨认）→ 写（笔顺与结构）→ 说（口语输出，可分级）。画面元素、题型、文案、级别数量由各字包自己决定，不要照搬其他字包。
- 只有真实课程可以出现在地图；没有课程数据时不要硬编码开放关卡。
- 说环节只有一颗话筒：点一下开始，显示动态收音动效，3 秒后自动判定通过并进入下一级（目前不依赖真实麦克风/语音识别）；通过撒礼花，不放文字副标题和「我读好了」按钮；说字不扣星。
- 写环节不显示小手提示（不渲染 `HandPointer` / `.ss-hw-hand`），只保留红色起笔点和「看一遍」文字按钮。
- 结算星星按已有计分规则计算，奖励反馈不能阻塞下一步操作。

## 视觉与可用性

- 视觉语言以现有 `src/ui/hud.css` 的变量和组件为准（暖木色、森林绿、奶油底、圆角、厚阴影、pop 动效）；新字包沿用同一套 token，不另建视觉体系。
- 汉字始终是学习画面的第一视觉，狐狸向导第二，主操作第三。
- 保持儿童游戏感（大字、有厚度的按钮、小狐狸向导），不退回普通网页表单。
- 正文最小 16px，儿童关键提示最低 18px；触控目标至少 48×48px。
- 专属插画的光源、材质、边缘规则保持一致；不要直接复制其他字包的专属素材。
- 重听类控件用公共 `.ss-replay-btn`（默认自动朗读，按钮只做安静的重听入口），不要把喇叭做成高饱和橙色主按钮抢操作焦点。

## 验证

- 命令：`pnpm typecheck`、`pnpm test`、`pnpm build`。
- 视口：`1280×720`、`844×390`、`667×375`；`390×844` 必须显示旋转提示。
- 改动学习流程后，用现有字包走完整五步并确认结算星级。
- 改动动效后，确认 `prefers-reduced-motion` 下流程仍可完成。
- 开发环境可通过 `window.__appStore` 检查课程和进度状态。
- 自动化选择器：练环节公共选项按钮 `.ss-option-btn`；字包专属交互按该字包 `scenes/` 里的 `.ss-<id>-` 前缀类名定位，不要把某个字包的选择器当成全局约定。

## 已知风险

- 字包 CSS 仍是全局样式，必须遵守 `.ss-<id>-*` 前缀约定；公共层不得出现字包专属选择器。
- 所有字包会在启动时加载；字包数量明显增加后再评估按需加载。
- 说环节目前是点击后 3 秒模拟收音并自动通过；以后恢复真实识别时再接入 `src/audio/recognizer.ts`。
- 地图每页 4 个石台；新增字包会自动分页，不要手工改关卡数量。