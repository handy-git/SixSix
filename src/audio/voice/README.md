# audio/voice

预生成语音的统一入口，负责把运行时文案匹配到 MP3 clip。

- 自动发现 `src/lessons/<id>/voice/index.ts`，不维护字包名单
- 使用 `voiceKey()` 忽略空白、引号和标点后匹配原文
