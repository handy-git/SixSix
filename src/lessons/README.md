# lessons

字包公共入口与约定。

- `registry.ts` 自动发现 `src/lessons/<id>/index.ts`，并读取各字包 `order`
- `types.ts` 定义 `LessonPackage`，`chapter.ts` 定义章节文案
- 新增字包只新增自己的 `<id>/` 目录，不在这里维护清单
