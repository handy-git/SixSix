# 六六识字 · 开发说明

本文件只写本项目的开发信息。用户使用说明见 `README.md`。

## 当前状态

- 页面流程：首页 → 地图 → 玩 → 认 → 练 → 写 → 说 → 结算 → 地图。
- 只开放「苹」。地图另外 3 个石台是锁定占位，不要添加假课程。
- 当前课程 id 是 `apple`：`src/lessons/curriculum.json` 只登记它，字包在 `src/lessons/apple/`。
- 课程内容全部在 `src/lessons/`；`public/content/` 已移除，不再从 `public/` 导入 JSON。
- 技术栈：React 19 + Vite + TypeScript + Zustand + `hanzi-writer` + `animal-island-ui` + ZCOOL KuaiLe。
- 目录：页面 `src/screens/`；公共素材 `src/art/`；引擎 `src/engine/`；音频 `src/audio/`；公共样式 `src/ui/hud.css`；字包 `src/lessons/`。
- 字包入口：`src/lessons/types.ts` 定义 `LessonPackage`，`src/lessons/registry.ts` 按课程 id 动态加载字包。
- 公共舞台：`src/ui/StageShell.tsx`，固定“背景层 + 内容层 + 常驻 HUD + 覆盖层”；页面不要再各自写 `.ss-screen > .ss-stage`。
- 动效底座：`src/ui/motion.css` 提供 `--ss-dur-*`、`--ss-ease-*`、`ss-fx-*`；粒子反馈用 `src/ui/SparkleBurst.tsx`。
- 森林氛围：`src/art/ForestAmbient.tsx` 提供暖光、光束、光点和飘叶；所有页面通过 `StageShell` 的 `ambient` 接入。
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

第 1 步已完成：`ping` 已迁成 `apple`，文案、笔画、专属素材、六个场景和样式都收在 `src/lessons/apple/`，行为保持不变。

第 2 步已完成：首页、地图、学习页统一接入 `StageShell`；场景切换有统一入场，动效 token 与粒子反馈已收口。

第 3 步已完成：森林场景增加统一暖光、光束、光点、飘叶与前景压边；页面/环节切换带扫光转场。

第 4 步已完成：首页狐狸、Logo、开始按钮与菜单徽章完成森林化；家长中心 / 学习报告 / 设置弹窗统一为森林羊皮纸主题，适配 844×390 与 667×375。

第 5 步已完成：地图石台按近大远小排布，脚印串起小路；开放苹果加大光环与漂浮，锁定石台点击轻晃；详情卡补拼音并且整卡可点；星星改为逐颗点亮。

第 6 步已完成：玩环节目标苹果放大并强光环漂浮，点击有星点爆发和飞入计数器；3/3 时树冠轻晃、彩叶落下并出现「苹果摘完啦」庆祝，随后再进认环节。

第 7 步已完成：认字卡放大汉字，补充拼音与「苹果」词语层级，接入 hanzi-writer 循环逐笔演示；就绪后金色描边、字格轻弹并出现「点一下继续」，气泡移到左上方不再压卡片。

第 8 步已完成：练环节改为 2×2 大字牌，顶部 3 个苹果槽实时显示轮次进度；答对出现「对啦」印章并点亮苹果，答错只抖错误牌；667×375 下按钮高度 61px，满足 48px 触控。

第 9 步已完成：写字页增加宣纸纹理、木框角钉、`0/8 笔` 计数与 8 个墨点；新增「看提示」调用 `hint` 高亮当前笔画；错笔纸面轻震、正确落笔有星光，写完盖「写出来啦」金印。

## 10 步顺序

1. `apple` 字包迁移（已完成）
2. 通用 Stage 与动效底座（已完成）
3. 森林场景与转场（已完成）
4. 首页与弹窗（已完成）
5. 关卡地图（已完成）
6. 玩：摘苹果（已完成）
7. 认：字卡与逐笔展示（已完成）
8. 练：2×2 字牌与苹果进度（已完成）
9. 写：纸面与笔顺反馈（已完成）
10. 说、结算与全项目收尾

每步做完并验证后再进入下一步；当前下一步是第 10 步。

## 本项目规则

- 五步顺序不变：玩 → 认 → 练 → 写 → 说；`result` 是结算页。
- 横屏优先，竖屏显示旋转提示。
- 视觉保持森林、小狐狸、大字和田字格，不要变成普通网页表单。
- 语音识别失败时必须保留「我读好了」兜底；说字不扣星。
- 没有明确收益不换技术栈；弹窗用 `animal-island-ui`，描红用 `hanzi-writer`。

## 加新字

1. 新建 `src/lessons/<英文名>/`，导出 `LessonPackage`。
2. 在 `src/lessons/registry.ts` 注册同一个英文 id。
3. 在 `src/lessons/curriculum.json` 登记同一个英文 id。
4. 按需添加场景，验收后才显示到地图。

## 验证

- 启动：`pnpm dev`，地址 `http://localhost:5173/`。端口被占用时先确认是否已有进程，不要重复启动。
- 检查：`pnpm typecheck`、`pnpm test`、`pnpm build`。最近一次通过：4 个测试文件、18 条用例。
- 自动化：玩环节点 `.ss-play-apple:not([data-collected="true"])`；练环节点 `.ss-option-btn`；DEV 环境有 `window.__appStore`。
- 页面不更新时，先检查 Vite 是否收到文件变更，再核对模块 URL。

## 已知风险

- 当前是 SVG 2.5D，不是原型图的 3D 质感。
- 语音识别依赖浏览器和麦克风权限。
- `src/ui/hud.css` 仍然较大，后续视觉步骤继续按“公共样式 / 字包样式”边界维护。
- 进度 key 已从 `ping` 改为 `apple`，旧进度不会自动继承。
