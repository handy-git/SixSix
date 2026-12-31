# 六六识字

给 3–6 岁孩子的横屏识字小游戏。跟着小狐狸，一课认识一个字，约 3–5 分钟。

在线体验：[six.handyplus.cn](https://six.handyplus.cn)

## 开始玩

1. 运行 `pnpm install`（首次约 1–2 分钟）。
2. 运行 `pnpm dev`。
3. 打开 `http://localhost:5173/`，横屏后点「开始冒险」。

如果提示 5173 被占用，直接打开网址即可。

## 怎么玩

每节课按 **玩 → 认 → 练 → 写 → 说** 进行，左上角小圆牌显示当前步骤。

1. 玩：和小狐狸互动，每次操作会读目标字。
2. 认：看写字演示，把拆开的句子拼回去。
3. 练：听音、看图或看字形找字。
4. 写：按笔顺描字，可点「看一遍」。
5. 说：从单字读到词、再读到句子，点一下话筒等 3 秒自动通过。

全部完成获得 1–3 颗星，点「继续学习」回地图。

## 一键部署

点击下方按钮，即可将六六识字一键部署到 EdgeOne Makers（腾讯云），国际站与中国站任选其一：

<div align="center">

| EdgeOne Makers · 国际站 | EdgeOne Makers · 中国站 |
| :---: | :---: |
| [![使用 EdgeOne Makers 部署](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?project-name=six-six&repository-url=https%3A%2F%2Fgithub.com%2Fhandy-git%2FSixSix&install-command=pnpm%20install&build-command=pnpm%20run%20build&root-directory=.%2F&output-directory=dist&integrations=postgres) | [![使用 EdgeOne Makers 部署](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://console.cloud.tencent.com/edgeone/makers/new?project-name=six-six&repository-url=https%3A%2F%2Fgithub.com%2Fhandy-git%2FSixSix&install-command=pnpm%20install&build-command=pnpm%20run%20build&root-directory=.%2F&output-directory=dist&integrations=postgres) |

</div>

> [!IMPORTANT]
> 部署链接已声明 `postgres` 集成，平台会绑定托管 PostgreSQL 并自动执行 `db/migrations/` 下的建表脚本；云同步接口的 `SIX_URL`、`SIX_SECRET_KEY` 由数据库集成自动注入。未绑定数据库时游戏仍可正常玩，学习进度只保存在本机。

## 设置与进度

- 左下角「设置」：账号登录与学习进度云同步、声音开关、管理员跳关、重置进度。
- 首页右上角星星：打开学习报告。
- 未登录时进度只保存在本机；设置账号密码并注册后才会保存到云端，换设备登录自动同步。
- 地图左右箭头翻页；带锁石台是未开放关卡。

## 常见问题

- 没声音：检查设备音量，确认设置里声音已开启。
- 说话没反应：点一下话筒，等约 3 秒自动通过。
- 写字没反应：从红点开始沿灰色笔顺拖动。
- 页面卡住：刷新并确认 `pnpm dev` 仍在运行。
- 想重来：到「设置」重置记录。

## 支持项目

如果六六识字对你有帮助，欢迎到 [GitHub](https://github.com/handy-git/SixSix) 点一个 Star，也欢迎在 Issue 里反馈问题和建议，帮助项目持续改进。

## 社区支持

欢迎在 [LINUX DO](https://linux.do/) 交流使用经验、反馈问题或提出建议。
