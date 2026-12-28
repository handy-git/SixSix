import { appleVoiceClips } from '@/lessons/apple/voice'
import { waterVoiceClips } from '@/lessons/water/voice'
import { systemVoiceClips } from './system'
import type { VoiceClip } from './types'

export type { VoiceClip } from './types'

/**
 * 运行时文案只用于匹配语音资源。
 * 去掉空白、标点和界面引号后，“请说 水”和“请说 水。”可以共用同一段音频。
 */
export function voiceKey(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[\s\u3000「」“”‘’"'：:，,。！？!?、…—·+\-]/g, '')
}

const clips: VoiceClip[] = [...systemVoiceClips, ...appleVoiceClips, ...waterVoiceClips]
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
