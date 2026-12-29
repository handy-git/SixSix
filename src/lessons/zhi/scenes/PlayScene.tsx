import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bird } from '../art/Bird'

/** 三只睡在横树枝上的小鸟：按从左到右的顺序一只只叫醒 */
const BIRDS = [
  { left: '30%', top: '50%' },
  { left: '50%', top: '46%' },
  { left: '70%', top: '50%' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：叫醒树枝上的小鸟。
 * 点一点正在睡觉的小鸟，它就睁开眼睛、拍拍翅膀；叫醒三只，一起唱歌。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const birds = BIRDS.slice(0, goal)
  const nextIndex = birds.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const wake = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: PickFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
    setBurst(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
  }

  return (
    <div className="ss-zhi-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍叫醒小鸟提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-zhi-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Bird detailed={false} pose="awake" />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-zhi-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {birds.map((bird, i) => {
        const awake = collected.includes(i)
        const isNext = nextIndex === i
        return (
          <button
            key={i}
            type="button"
            className="ss-zhi-play-bird"
            data-awake={awake ? 'true' : 'false'}
            data-next={isNext ? 'true' : 'false'}
            style={{ left: bird.left, top: bird.top, '--bird-delay': `${i * -0.7}s` } as CSSProperties}
            aria-label={awake ? `第 ${i + 1} 只小鸟，已经醒啦` : `第 ${i + 1} 只小鸟，点一点叫醒它`}
            onClick={(e) => wake(i, e)}
          >
            {isNext && <span className="ss-zhi-play-bird-ring" aria-hidden />}
            <Bird pose={awake ? 'awake' : 'sleep'} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-zhi-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-zhi-play-celebrate" aria-live="polite">
          <span className="ss-zhi-play-celebrate-text">小鸟都醒啦！记住「只」</span>
          <span className="ss-zhi-play-confetti" aria-hidden>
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
