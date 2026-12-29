# cloud-functions

六六识字云端接口与公开数据访问。

- `api/session/` 处理注册和登录（未注册用户不写入数据库），`api/progress/` 处理进度同步与重置
- `_shared.js` 放数据库、认证、错误处理等公共工具
- 只使用云函数环境变量连接 PostgreSQL，不把密钥打包进前端
