import { systemVoiceClips } from './system'
import type { VoiceClip } from './types'

export type { VoiceClip } from './types'

/**
 * 运行时文案只用于匹配语音资源。
 * 去掉空白、标点和界面引号后，“有空格/句末标点”的不同展示可以共用同一段音频。
 */
export function voiceKey(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[\s\u3000「」“”‘’"'：:，,。！？!?、…—·+\-]/g, '')
}

type LessonVoiceModule = { default: VoiceClip[] }

/** 自动发现所有字包的 voice/index.ts，新增字包不需要改公共语音入口 */
const lessonVoiceModules = import.meta.glob<LessonVoiceModule>('../../lessons/*/voice/index.ts', {
  eager: true,
})

const clips: VoiceClip[] = [
  ...systemVoiceClips,
  ...Object.keys(lessonVoiceModules)
    .sort()
    .flatMap((path) => lessonVoiceModules[path]?.default ?? []),
]
const clipByKey = new Map<string, string>()

for (const clip of clips) {
  for (const text of clip.texts) {
    clipByKey.set(voiceKey(text), clip.src)
  }
}

/** 找到一段预生成语音；没有时返回 null，由 Narrator 降级到系统 TTS */
export function findVoiceClip(text: string): string | null {
  return clipByKey.get(voiceKey(text)) ?? null
}