import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { AlarmClock } from '../art/AlarmClock'
import { Bird } from '../art/Bird'
import { MorningSun } from '../art/MorningSun'

/** 三样清晨小物件排在计数器下方安全区：闹钟、鸣鸟、朝阳，左右避开狐狸 */
const TARGETS = [
  { left: '34%', top: '57%', Art: AlarmClock, label: '小闹钟' },
  { left: '51%', top: '64%', Art: Bird, label: '小鸣鸟' },
  { left: '72%', top: '55%', Art: MorningSun, label: '朝阳' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：清晨叫醒。
 * 依次点一点小闹钟、小鸣鸟和朝阳，每点亮一样它就跳一跳、撒花，小太阳慢慢醒来；三样都亮了，天亮起床、撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const targets = TARGETS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const wake = (index: number): void => {
    if (done || collected.includes(index) || index !== stepsDone) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, index })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-early-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-early-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-early-play-speaker"
          aria-label="再听一遍清晨叫醒提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-early-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-early-play-counter-icon">
          <MorningSun detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-early-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {targets.map((target, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        const Art = target.Art
        return (
          <button
            key={i}
            type="button"
            className="ss-early-play-target"
            data-target={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: target.left, top: target.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 个${target.label}，已经点亮` : `第 ${i + 1} 个${target.label}，点一下叫醒`}
            onClick={() => wake(i)}
          >
            <Art />
          </button>
        )
      })}

      {burst && targets[burst.index] && (
        <span
          key={burst.id}
          className="ss-early-play-burst"
          style={{ left: targets[burst.index]!.left, top: targets[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-early-play-celebrate" aria-live="polite">
          <span className="ss-early-play-celebrate-text">天亮啦！早起身体好</span>
          <span className="ss-early-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
