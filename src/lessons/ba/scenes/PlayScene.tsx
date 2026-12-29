import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { LessonArtProps, StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bunny } from '../art/Bunny'
import { Kitty } from '../art/Kitty'
import { Squirrel } from '../art/Squirrel'

/** 三只小动物藏在灌木后面，位置：左、中、右；尾巴露在灌木上方安全区 */
const ANIMALS: Array<{ Art: ComponentType<LessonArtProps>; label: string; tail: 'squirrel' | 'bunny' | 'kitty' }> = [
  { Art: Squirrel, label: '小松鼠', tail: 'squirrel' },
  { Art: Bunny, label: '小白兔', tail: 'bunny' },
  { Art: Kitty, label: '小橘猫', tail: 'kitty' },
]

const SLOTS = [
  { left: '34%', top: '54%' },
  { left: '58%', top: '58%' },
  { left: '82%', top: '54%' },
] as const

interface PopFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：找一找藏起来的小动物。
 * 灌木后面露出三条尾巴，点一条尾巴，小动物就跳出来摇尾巴；三条都找到后撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PopFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const animals = ANIMALS.slice(0, goal)
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pop = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    const rect = event.currentTarget.getBoundingClientRect()
    setBurst({ id: Date.now() + index, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-ba-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-ba-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-ba-play-speaker"
          aria-label="再听一遍找尾巴提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-ba-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-ba-play-counter-icon">
          <Squirrel detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-ba-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <div className="ss-ba-play-stage">
        {animals.map((animal, i) => {
          const isCollected = collected.includes(i)
          const { Art } = animal
          return (
            <div
              key={i}
              className="ss-ba-play-animal"
              style={{ left: SLOTS[i]!.left, top: SLOTS[i]!.top, '--animal-i': i } as CSSProperties}
              data-found={isCollected ? 'true' : 'false'}
            >
              {isCollected && <Art className="ss-ba-play-animal-art" detailed={false} />}
              <button
                type="button"
                className="ss-ba-play-tail"
                data-tail={animal.tail}
                data-found={isCollected ? 'true' : 'false'}
                aria-label={`第 ${i + 1} 条小尾巴，点一下找出${animal.label}`}
                onClick={(e) => pop(i, e)}
              >
                <span className="ss-ba-play-tail-puff" aria-hidden />
              </button>
            </div>
          )
        })}
      </div>

      {burst && (
        <span className="ss-ba-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-ba-play-celebrate" aria-live="polite">
          <span className="ss-ba-play-celebrate-text">找到啦！记住「巴」</span>
          <span className="ss-ba-play-confetti" aria-hidden>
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
