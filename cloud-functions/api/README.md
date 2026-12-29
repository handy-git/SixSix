# cloud-functions/api

云函数 HTTP 路由入口。

- `session/guest.js`、`register.js`、`login.js` 处理账号会话
- `progress/sync.js`、`reset.js` 处理学习进度
- 每个文件导出 `onRequestPost`，公共逻辑集中在上级 `_shared.js`
