import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { OpenFlower } from '../art/OpenFlower'

/** 三朵小花苞在草地上排成一排：第一朵最先亮起光环 */
const BUDS = [
  { left: '34%', top: '63%' },
  { left: '50%', top: '58%' },
  { left: '70%', top: '63%' },
] as const

interface BloomFx {
  id: number
  index: number
}

/**
 * 玩：花园开花。
 * 依次点开花苞，每点开一朵，花瓣展开并撒星点，引擎读一遍「开」；三朵都开了就撒花庆祝。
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
  const buds = BUDS.slice(0, goal)
  const nextIndex = buds.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const openBud = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBloom({ id: Date.now() + index, index })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBloom(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-open-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-open-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-open-play-speaker"
          aria-label="再听一遍开花提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-open-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-open-play-counter-icon">
          <OpenFlower detailed={false} open={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-open-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-open-play-fox" />

      {buds.map((bud, i) => {
        const openFlower = collected.includes(i)
        const next = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-open-play-bud"
            data-open={openFlower ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!openFlower && !next)}
            style={{ left: bud.left, top: bud.top, '--bud-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={openFlower ? `第 ${i + 1} 朵小花，已经开了` : `第 ${i + 1} 个花苞，点一下打开它`}
            onClick={() => openBud(i)}
          >
            {next && <span className="ss-open-play-ring" aria-hidden />}
            <OpenFlower detailed={false} open={openFlower} />
          </button>
        )
      })}

      {!done && stepsDone === 0 && buds[0] && (
        <span
          className="ss-open-play-hint"
          style={{
            left: `calc(${buds[0].left} - 24 * var(--k))`,
            top: `calc(${buds[0].top} - 3 * var(--k))`,
          } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {bloom && buds[bloom.index] && (
        <span
          className="ss-open-play-burst"
          style={{ left: buds[bloom.index]!.left, top: buds[bloom.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={bloom.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-open-play-celebrate" aria-live="polite">
          <span className="ss-open-play-celebrate-text">花都开啦！</span>
          <span className="ss-open-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
