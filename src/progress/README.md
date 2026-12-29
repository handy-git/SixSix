# progress

学习进度本地存储与云端同步。

- `progressStore.ts` 管理本机星星记录、合并规则和云端条目转换
- `cloudSync.ts` 负责已登录账号会话、进度同步、账号注册登录和重置；未登录不请求云端
