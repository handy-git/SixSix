# db

PostgreSQL 数据库迁移目录。

- `migrations/` 下每个 `*.sql` 保持幂等，可重复执行
- 由 `edgeone.json` 配置部署时执行迁移
