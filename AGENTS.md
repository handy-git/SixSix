# 六六识字 · 开发说明

本文件只写本项目的开发信息。用户使用说明见 `README.md`。

## 当前状态

- 页面流程：首页 → 地图 → 玩 → 认 → 练 → 写 → 说 → 结算 → 地图。
- 只开放「苹」。地图另外 3 个石台是锁定占位，不要添加假课程。
- 当前课程 id 是 `ping`：`public/content/curriculum.json`、`public/content/lessons/ping.json`、`public/content/hanzi/u82F9.json`。
- 技术栈：React 19 + Vite + TypeScript + Zustand + `hanzi-writer` + `animal-island-ui` + ZCOOL KuaiLe。
- 页面：`src/screens/`。素材：`src/art/`。引擎：`src/engine/`。音频：`src/audio/`。样式：`src/ui/hud.css`。
- 设计基准 1280×720。验收横屏 `844×390`、`667×375`、`1280×720`；竖屏 `390×844` 要显示旋转提示。

## 目标：一个字一个包

目标：以后加新字，不改公共页面。

1. 字包放在 `src/lessons/<英文名>/`，不用拼音。苹使用 `apple`。
2. 字包放：文案、笔画、专属素材、场景、样式。玩法不同时才加自己的 Stage。
3. 公共层只放：通用 Stage、页面壳、按钮、狐狸、背景、音频、动效。
4. 公共层不能出现某个字的名字或专属道具。
5. 课程 id、`curriculum.json`、进度 key 都用同一个英文名。苹统一用 `apple`。

```text
src/lessons/
  types.ts
  registry.ts
  apple/
    index.ts
    content.ts
    hanzi.json
    art/
    scenes/
    apple.css
```

当前代码还没有迁移到字包结构。第 1 步先把 `ping` 迁成 `apple`，行为保持不变。

## 10 步顺序

1. `apple` 字包迁移
2. 通用 Stage 与动效底座
3. 森林场景与转场
4. 首页与弹窗
5. 关卡地图
6. 玩：摘苹果
7. 认：字卡与逐笔展示
8. 练：2×2 字牌与苹果进度
9. 写：纸面与笔顺反馈
10. 说、结算与全项目收尾

每步做完后再进入下一步。

## 本项目规则

- 五步顺序不变：玩 → 认 → 练 → 写 → 说；`result` 是结算页。
- 横屏优先，竖屏显示旋转提示。
- 视觉保持森林、小狐狸、大字和田字格，不要变成普通网页表单。
- 语音识别失败时必须保留「我读好了」兜底；说字不扣星。
- 没有明确收益不换技术栈；弹窗用 `animal-island-ui`，描红用 `hanzi-writer`。

## 加新字

第 1 步完成前，仍按当前 `public/content/` 方式加课程。

第 1 步完成后：

1. 新建 `src/lessons/<英文名>/`，导出 `LessonPackage`。
2. 在 `src/lessons/registry.ts` 注册。
3. 在 `public/content/curriculum.json` 登记同一个英文 id。
4. 按需添加场景，验收后才显示到地图。

## 验证

- 启动：`pnpm dev`，地址 `http://localhost:5173/`。端口被占用时先确认是否已有进程，不要重复启动。
- 检查：`pnpm typecheck`、`pnpm test`、`pnpm build`。最近一次通过：3 个测试文件、18 条用例。
- 自动化：玩环节点 `.ss-play-apple:not([data-collected="true"])`；练环节点 `.ss-option-btn`；DEV 环境有 `window.__appStore`。
- 页面不更新时，先检查 Vite 是否收到文件变更，再核对模块 URL。

## 已知风险

- 当前是 SVG 2.5D，不是原型图的 3D 质感。
- 语音识别依赖浏览器和麦克风权限。
- `src/ui/hud.css` 较大，字包迁移时要拆成公共样式和字包样式。
- 第 1 步会修改课程 id、进度 key 和素材路径，旧 `ping` 进度默认不保留。
