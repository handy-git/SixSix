import type { StageEffect } from '@/engine/types'
import { Narrator } from './narrator'
import { Sfx } from './sfx'

export const sfx = new Sfx()
export const narrator = new Narrator()

/** 把引擎吐出的旁白/音效请求真正播出来 */
export function playEffects(effects: StageEffect[], onSpeechEnd?: () => void): void {
  let hadSay = false
  let speaking = false
  for (const effect of effects) {
    if (effect.kind === 'sfx') sfx.play(effect.name)
    else {
      hadSay = true
      speaking = narrator.say(effect.text, onSpeechEnd)
    }
  }
  // 静音、无语音引擎或没有可用音频时不会触发结束回调，补一次 speechEnd 让流程继续
  if (hadSay && !speaking) queueMicrotask(() => onSpeechEnd?.())
}

/** 首次触摸时解锁音频，并让所有按钮按下都有一声轻响 */
export function installAudioUnlock(): () => void {
  const onPointerDown = (event: PointerEvent): void => {
    sfx.unlock()
    const target = event.target as Element | null
    if (target?.closest?.('button:not(:disabled)')) sfx.play('tap')
  }
  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    const target = event.target as Element | null
    if (target?.closest?.('button:not(:disabled)')) {
      sfx.unlock()
      sfx.play('tap')
    }
  }
  document.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('keydown', onKeyDown)
  return () => {
    document.removeEventListener('pointerdown', onPointerDown)
    document.removeEventListener('keydown', onKeyDown)
  }
}
