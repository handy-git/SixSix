import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Flower } from '../art/Flower'

/** 三朵小花苞分散在花园中部安全区，避开顶部步骤牌与计数器 */
const BUDS = [
  { left: '30%', top: '54%', tone: 0 as const },
  { left: '52%', top: '66%', tone: 1 as const },
  { left: '72%', top: '52%', tone: 2 as const },
]

interface BloomFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：花园开花。
 * 点一朵花苞，它就绽开成小花；三朵都开了，花园里开满许多小花，小狐狸开心地欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [bloom, setBloom] = useState<BloomFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, target: EventTarget | null): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    const box = (target as Element | null)?.closest?.('[data-bud]') as HTMLElement | null
    const rect = box?.getBoundingClientRect()
    if (rect) {
      setBloom({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    }
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBloom(null), 620)
  }

  return (
    <div className="ss-many-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-many-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-many-play-speaker"
          aria-label="再听一遍开花提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-many-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-many-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {BUDS.map((bud, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-many-play-bud"
            data-bud={i}
            data-collected={isCollected ? 'true' : 'false'}
            style={{ left: bud.left, top: bud.top, '--bud-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={isCollected ? `第 ${i + 1} 朵小花已经开放` : `点一点第 ${i + 1} 个花苞，让它开花`}
            disabled={done || isCollected}
            onClick={(e) => pick(i, e.currentTarget)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !done && !isCollected) {
                e.preventDefault()
                pick(i, e.currentTarget)
              }
            }}
          >
            <Flower pose={isCollected ? 'bloom' : 'bud'} tone={bud.tone} />
          </button>
        )
      })}

      {!done && steps === 0 && (
        <span className="ss-many-play-hint" aria-hidden>
          <HandPointer size={54} />
        </span>
      )}

      {bloom && (
        <span className="ss-many-play-burst" style={{ left: bloom.x, top: bloom.y }} aria-hidden>
          <SparkleBurst playKey={bloom.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-many-play-celebrate" aria-live="polite">
          <span className="ss-many-play-celebrate-text">花儿开得多多的！</span>
          <span className="ss-many-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
