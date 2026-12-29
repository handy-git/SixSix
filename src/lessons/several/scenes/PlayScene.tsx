import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Fruit, type FruitKind } from '../art/Fruit'

/** 桌上三颗小果子：左右各一颗，中间一颗；避开顶部计数器遮挡区 */
const FRUITS: { kind: FruitKind; left: string; top: string; label: string }[] = [
  { kind: 'apple', left: '27%', top: '52%', label: '红苹果' },
  { kind: 'pear', left: '73%', top: '54%', label: '黄梨' },
  { kind: 'peach', left: '50%', top: '74%', label: '粉桃子' },
]

const COUNT_WORDS = ['一', '二', '三']

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：数一数桌上的小果子。
 * 依次点过三颗果子，果子开心地蹦一蹦、冒出数字泡泡；每点一颗跟着读一遍「几」，
 * 三颗都数过后一起欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [counted, setCounted] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const fruits = FRUITS.slice(0, goal)
  const nextIndex = fruits.findIndex((_, i) => !counted.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const tapFruit = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || counted.includes(index)) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: BurstFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
    setBurst(fx)
    setCounted((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-several-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍数果子的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-several-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-several-play-counter-icon">
          <Fruit kind="apple" detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-several-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {fruits.map((fruit, i) => {
        const isCounted = counted.includes(i)
        const next = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-several-play-fruit"
            data-counted={isCounted ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            style={{ left: fruit.left, top: fruit.top, '--fruit-delay': `${i * -0.9}s` } as CSSProperties}
            aria-label={next ? `第 ${i + 1} 颗${fruit.label}，点一下数一数` : `第 ${i + 1} 颗${fruit.label}`}
            onClick={(e) => tapFruit(i, e)}
          >
            {next && <span className="ss-several-play-fruit-ring" aria-hidden />}
            {isCounted && (
              <span className="ss-several-play-fruit-badge" aria-hidden>
                {COUNT_WORDS[counted.indexOf(i)]}
              </span>
            )}
            <Fruit kind={fruit.kind} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-several-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-several-play-celebrate" aria-live="polite">
          <span className="ss-several-play-celebrate-text">果子都数过啦！</span>
          <span className="ss-several-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />
    </div>
  )
}
