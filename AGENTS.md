# 六六识字 · 开发与字包规范

面向 AI 维护者。用户使用说明见 `README.md`。

## 项目边界

- 技术栈：React 19 + Vite + TypeScript + Zustand + `hanzi-writer` + `animal-island-ui`。
- 页面流程：首页 → 地图 → `玩 → 认 → 练 → 写 → 说` → 结算 → 地图。
- 横屏优先；竖屏显示旋转提示，不锁定系统方向。
- 内容由字包驱动：`src/lessons/<id>/` 一个目录就是一节真实的课，`registry.ts` 自动发现；现有字包只有 `src/lessons/apple`。地图只展示真实字包，其余石台只是占位，不要伪造课程数据。
- 公共层负责舞台、导航、音频、通用动效和基础组件；具体汉字内容（文案、题型、玩法）必须在字包内。

## 架构位置

- 页面：`src/screens/`
- 通用素材与森林背景：`src/art/`
- 学习引擎：`src/engine/`
- 音频与语音识别：`src/audio/`
- 公共样式：`src/ui/hud.css`、`src/ui/motion.css`
- 通用舞台：`src/ui/StageShell.tsx`
- 字包：`src/lessons/`

## 新增字包

目标：新增一个汉字时，只增加一个自包含目录，不改公共文件。

1. 新建 `src/lessons/<英文名>/index.ts`，默认导出 `LessonPackage`。
2. 目录名必须等于 `content.id`，只能使用小写英文、数字和短横线。
3. 可选 `order` 写非负整数；越小越靠前，相同或未写时按英文 id 排序。
4. 文案、笔画、专属素材、场景、样式全部放在自己的目录。
5. 包内 CSS 类名必须带字包前缀（如 `.ss-<id>-*`）；公共结构类只复用，不重复定义。
6. 以 `_` 开头的目录不会自动注册，可放字包内部的局部共享文件。
7. 正常新增字包不需要修改 `registry.ts`、`useAppStore.ts`、`MapScreen.tsx` 或测试。
8. 每个字包的画面、互动、题型、朗读级别都可以完全不同：在 `scenes/` 里自由设计，不要求沿用其他字包的玩法；只需守住五步骨架和下面的公共约定。

标准结构：

```text
src/lessons/
  types.ts
  registry.ts
  <英文名>/
    index.ts        # 默认导出 LessonPackage，content.id = 目录名
    content.ts
    hanzi.json
    art/
    scenes/
    <英文名>.css
```

字包入口必须使用现有内容校验：

```ts
export const lesson = assertLesson(rawContent)
export const hanzi = assertHanzi(rawHanzi, lesson.char)
assertLessonMatchesHanzi(lesson, hanzi)
```

## 公共层约束

- 公共代码不能出现具体汉字、专属道具或某个字包的业务文案。
- 页面统一使用 `StageShell`：背景层 + 内容层 + 常驻 HUD + 覆盖层。
- 动画优先复用 `src/ui/motion.css` 的 token 和 `ss-fx-*` 类，避免重复编写 keyframes。
- 弹窗和按钮优先使用 `animal-island-ui`；描红使用 `hanzi-writer`。
- 没有明确收益不引入新框架、状态库或 3D 引擎。
- 单个字包加载失败时，`registry.ts` 应给出可定位到目录或字段的错误。

## 学习流程

- 五步骨架固定：`play → learn → practice → write → speak`，`result` 是结算页；`lesson.stages` 必须严格等于 `play → learn → practice → write → speak → result`，`assertLesson` 会拒绝调换或缺步。
- 五步在界面上必须始终可见：左上角 `StepProgress` 把 玩/认/练/写/说 五个小圆牌聚成一行，当前一步高亮（不显示「第几步」，也不放到右侧）；字包场景不要绕开这个公共组件。
- 每一步只约定目标，不约定具体玩法：玩（趣味互动引入本字）→ 认（字形与字义）→ 练（巩固辨认）→ 写（笔顺与结构）→ 说（口语输出，可分级）。画面元素、题型、文案、级别数量由各字包自己决定，不要照搬其他字包。
- 只有真实课程可以出现在地图；没有课程数据时不要硬编码开放关卡。
- 语音识别失败必须保留「我读好了」兜底；说字不扣星。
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
- 自动化选择器：练环节公共选项按钮 `.ss-option-btn`；字包专属交互按该字包 `scenes/` 里的前缀类名定位，不要把某个字包的选择器当成全局约定。

## 已知风险

- 当前所有字包会在启动时加载；字包数量明显增加后再评估按需加载。
- 字包 CSS 仍是全局样式，必须遵守字包前缀约定。
- 语音识别依赖浏览器和麦克风权限。
- 地图每页 4 个石台；新增字包会自动分页，不要手工改关卡数量。