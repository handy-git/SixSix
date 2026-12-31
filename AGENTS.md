# 六六识字 · 开发规范

面向 AI 维护者和协作者。用户使用说明见 `README.md`；已经踩过的坑见 `mistakes.md`，改代码前先看。

## 常用命令

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm vitest run src/path/to/file.test.ts   # 单测
```

验证视口：`1280×720`、`844×390`、`667×375`；`390×844` 显示旋转提示。

## 技术架构

```mermaid
flowchart LR
  Root["六六识字"]

  Root --> App["前端<br/>React 19 · Vite · TypeScript · Zustand<br/>StageShell · StepProgress · screens/stages"]
  Root --> Flow["学习流程<br/>玩 → 认 → 练 → 写 → 说 → 结算"]
  Root --> Lesson["字包<br/>src/lessons/&lt;id&gt;/<br/>content · hanzi · art · scenes · voice · css"]
  Root --> Core["公共能力<br/>学习引擎 · 音频 · 素材样式"]
  Root --> Data["数据与同步<br/>localStorage · Cloud Functions · PostgreSQL"]
```

每个模块目录保留 3–5 行 `README.md`，说明职责和边界。

### 边界约束

- 字包只依赖公共层和自身文件，不 import 其他字包；写、说、结算默认引用公共阶段组件，确有差异才在字包内覆盖。
- 公共层禁止出现具体汉字、字包名、业务文案、专属 class/keyframes 或 design token；公共 CSS 只放通用结构类。
- 展示顺序写在各字包 `index.ts` 的 `order` 字段；公共层不维护字包清单、排序表或语音名单。
- 新增字包：只新增自己的 `src/lessons/<id>/`，不改公共文件、其他字包、地图、注册表或测试清单。
- 只有新增 Stage/Action、题型 `kind`、校验字段、引擎规则或公共阶段组件时才修改公共层。

## 新增一个字

1. 新建 `src/lessons/<id>/`：`README.md`、`index.ts`、`content.ts`、`hanzi.json`、`art/`、`scenes/`、`voice/index.ts`、`voice/*.mp3`、`<id>.css`。目录名小写英文/数字/短横线，必须等于 `content.id`。
2. 写 `content.ts`：`stages` 固定；`learn.sentence` 4–6 个汉字且含本字；`learn.words` 含本字；`write.strokeNames` 数量等于笔画数；`practice.tasks` 只用 `listen/picture/shape` 且干扰字足够；`speak.levels` 只用 `char/word/sentence`；`play.goal ≤ 6`。
3. 写专属 `scenes/`：玩、练必须按本字重新设计，禁止复刻其他字包。认默认用 `createLearnScene` 注入本字插画和皮肤；写、说、结算默认直接引用 `src/screens/stages/` 的公共组件，确有差异才在字包内覆盖。
4. `index.ts` 用 `assertLesson`、`assertHanzi`、`assertLessonMatchesHanzi` 校验后默认导出 `LessonPackage`，包含 `order`、`content`、`hanzi`、`art`、`scenes`。`order` 不写则按 id 排在最后。
5. 语音写 `voice/index.ts` 并默认导出 `VoiceClip[]`，`texts` 列全运行时原文。公共入口 `src/audio/voice/index.ts` 自动发现字包语音；覆盖测试自动遍历全部字包。修改本字包旁白只改本字包，不改公共语音文件。

## 语音与音效约束

- 固定旁白只用预生成 MP3 音频，播放器优先本地 clip，缺失或解码失败才降级系统 TTS。场景/引擎不直接调用 `speechSynthesis`。
- 旁白生成模型：豆包 2.2 Turbo；沿用下方音色模板和 MP3 规范，不随意更换模型。
- 音色模板：温柔亲切的年轻女声狐狸老师，语速稍慢，咬字清晰，安静无背景音；语气按场景填写；只朗读指定文本，不加前后解释。单字注明声调和只读一个汉字。
- 音频统一规范：MP3 / MPEG-1 Layer III / Mono / 64kbps / 44100Hz。字包专属音频放 `src/lessons/<id>/voice/`，命名 `<id>-<场景>-<用途>.mp3`；跨字包共用的提示、反馈和笔画播报放 `src/audio/voice/system/`，命名 `common-<用途>.mp3`。不要保留不会被朗读的音频。
- 需要“说完再推进”的环节等待 `speechEnd`，无回调时保留超时兜底。音效走 `sfx.play(name)`，不要生成人声或把旁白放进音效系统。
- 练环节答错统一播放温和提示人声和 `wrong` 音效；题目木牌保留原题文字，但答错不重复读题干。

## 流程与视觉约束

- `StepProgress` 固定左上角显示五步，当前高亮，不显示“第几步”，不放到右侧。
- 说环节只有一颗话筒：点一下显示 3 秒收音动效后自动通过并撒礼花；不加副标题或确认按钮；说字不扣星。
- 写环节不显示小手提示（`HandPointer` / `.ss-hw-hand`），只保留红色起笔点和「看一遍」。
- 视觉沿用 `src/ui/hud.css`、`motion.css` 的暖木色 token 和已有动效类；正文最小 16px，关键提示最低 18px，触控目标至少 48×48px。
- 玩环节的交互目标和提示小手不要压在狐狸、横幅、计数器上；调整站位后在 1280×720、844×390、667×375 下检查无重叠。
- 字包所有类名和 `@keyframes` 必须带 `.ss-<id>-*` 前缀，全部写在自包 CSS；禁止向 `hud.css`、`motion.css`、`global.css` 添加字包专属样式。

## 云同步与进度

- 云同步只走 `cloud-functions/`：前端不直连数据库，不打包 `SIX_SECRET_KEY`；数据库变更用幂等 `db/migrations/*.sql`。
- 未注册用户只存本机，不创建数据库用户也不写进度；数据库只保留明确注册账号密码成功的用户。
- 星星只增不减；重置记录同时清空云端当前用户进度；云同步失败静默降级，localStorage 进度继续可用。