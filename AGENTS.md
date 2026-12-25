# 六六识字 · 开发说明

本文件只写本项目的开发信息。用户使用说明见 `README.md`。

## 当前状态

- 页面流程：首页 → 地图 → 玩 → 认 → 练 → 写 → 说 → 结算 → 地图。
- 只开放「苹」。地图另外 3 个石台是锁定占位，不要添加假课程。
- 当前课程 id 是 `apple`，完整字包在 `src/lessons/apple/`。
- 字包自动发现，没有 `curriculum.json`，不要恢复课程清单或手工注册表。
- 技术栈：React 19 + Vite + TypeScript + Zustand + `hanzi-writer` + `animal-island-ui` + ZCOOL KuaiLe。
- 目录：页面 `src/screens/`；公共素材 `src/art/`；引擎 `src/engine/`；音频 `src/audio/`；公共样式 `src/ui/hud.css`；字包 `src/lessons/`。
- 字包入口：`src/lessons/types.ts` 定义 `LessonPackage`；`src/lessons/registry.ts` 用 `import.meta.glob` 自动发现 `src/lessons/*/index.ts`。
- 公共舞台：`src/ui/StageShell.tsx`，固定“背景层 + 内容层 + 常驻 HUD + 覆盖层”；页面不要再各自写 `.ss-screen > .ss-stage`。
- 动效底座：`src/ui/motion.css` 提供 `--ss-dur-*`、`--ss-ease-*`、`ss-fx-*`；粒子反馈用 `src/ui/SparkleBurst.tsx`。
- 森林氛围：`src/art/ForestAmbient.tsx` 提供暖光、光束、光点和飘叶；所有页面通过 `StageShell` 的 `ambient` 接入。
- 地图每页 4 个石台，按 `order`、再按英文 id 排序；第 5 个关卡开始自动出现翻页按钮。
- 设计基准 1280×720。验收横屏 `844×390`、`667×375`、`1280×720`；竖屏 `390×844` 要显示旋转提示。

## 新增字包

以后加字，只新增一个目录，不改公共文件：

1. 新建 `src/lessons/<英文名>/index.ts`，默认导出 `LessonPackage`。
2. 目录名必须等于 `content.id`，只能用小写英文、数字和短横线；苹使用 `apple`。
3. 可选 `order` 写数字，越小越靠前；相同或未写时按英文 id 排序。不要用它做重复编号。
4. 文案、笔画、专用素材、场景、样式都放自己的目录；公共层不能出现某个字的名字或专属道具。
5. 包内 CSS 类名要带字包前缀（例如 `.ss-apple-*`），公共结构类只复用、不重复定义。
6. 以 `_` 开头的目录不会当成字包，可放局部共享文件；不要在那里放课程入口。

```text
src/lessons/
  types.ts
  registry.ts
  apple/
    index.ts        # 默认导出 LessonPackage，content.id = apple
    content.ts
    hanzi.json
    art/
    scenes/
    apple.css
```

新增目录后刷新页面即可出现在地图；不需要改 `registry.ts`、`useAppStore.ts`、`MapScreen.tsx` 或测试。

## 已完成

- 第 1 步：`ping` 已迁成 `apple`，文案、笔画、专属素材、六个场景和样式都收在 `src/lessons/apple/`。
- 第 2 步：首页、地图、学习页统一接入 `StageShell`；场景切换有统一入场，动效 token 与粒子反馈已收口。
- 第 3 步：森林场景增加统一暖光、光束、光点、飘叶与前景压边；页面/环节切换带扫光转场。
- 第 4 步：首页狐狸、Logo、开始按钮与菜单徽章完成森林化；家长中心 / 学习报告 / 设置弹窗统一为森林羊皮纸主题。
- 第 5 步：地图石台按近大远小排布，脚印串起小路；开放苹果加大光环与漂浮，锁定石台点击轻晃；详情卡补拼音。
- 第 6 步：玩环节目标苹果放大并强光环漂浮，点击有星点爆发和飞入计数器；3/3 时树冠轻晃、彩叶落下。
- 第 7 步：认字卡放大汉字，接入 hanzi-writer 循环逐笔演示；就绪后金色描边并提示「点一下继续」。
- 第 8 步：练环节改为 2×2 大字牌，3 个苹果槽显示轮次；答对出现印章，答错只抖错误牌。
- 第 9 步：写字页增加宣纸纹理、木框角钉、笔数计数与墨点；支持「看提示」、错笔轻震和完成金印。
- 第 10 步：说环节补拼音、呼吸麦克风与聆听声波；结算页显示 1–3 颗星、持续彩叶和完成庆祝。

十步优化已全部完成。后续进入新增字包或正式音频阶段。

## 本项目规则

- 五步顺序不变：玩 → 认 → 练 → 写 → 说；`result` 是结算页。
- 横屏优先，竖屏显示旋转提示。
- 视觉保持森林、小狐狸、大字和田字格，不要变成普通网页表单。
- 语音识别失败时必须保留「我读好了」兜底；说字不扣星。
- 没有明确收益不换技术栈；弹窗用 `animal-island-ui`，描红用 `hanzi-writer`。

## 验证

- 启动：`pnpm dev`，地址 `http://localhost:5173/`。端口被占用时先确认是否已有进程，不要重复启动。
- 检查：`pnpm typecheck`、`pnpm test`、`pnpm build`。最近一次通过：4 个测试文件、19 条用例。
- 自动化：玩环节点 `.ss-play-apple:not([data-collected="true"])`；练环节点 `.ss-option-btn`；DEV 环境有 `window.__appStore`。
- 页面不更新时，先检查 Vite 是否收到文件变更，再核对模块 URL。

## 已知风险

- 当前是 SVG 2.5D，不是原型图的 3D 质感。
- 语音识别依赖浏览器和麦克风权限。
- 全部字包会在启动时加载；字包很多后再评估轻量清单或按需加载。
- 字包 CSS 仍是全局样式，新增字包必须遵守前缀约定，避免跨字包覆盖。
- `src/ui/hud.css` 仍然较大，后续视觉步骤继续按“公共样式 / 字包样式”边界维护。
- 进度 key 已从 `ping` 改为 `apple`，旧进度不会自动继承。
