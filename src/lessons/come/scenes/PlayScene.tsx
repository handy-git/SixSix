import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Chime } from '../art/Chime'
import { GuestHead, type GuestVariant } from '../art/GuestHead'

/** 三只风铃挂在门檐横梁下：左右错开，都在计数器下方安全区 */
const CHIMES = [
  { left: '27%', top: '39%', variant: 0, guest: 'bunny' as GuestVariant },
  { left: '50%', top: '35%', variant: 1, guest: 'bird' as GuestVariant },
  { left: '73%', top: '39%', variant: 2, guest: 'bear' as GuestVariant },
] as const

/** 小客人在栅栏后探头的站位，和风铃一一对应 */
const GUESTS = CHIMES.map((chime) => ({ left: chime.left, guest: chime.guest }))

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：风铃迎客。
 * 依次点门檐下的小风铃，风铃一摇，栅栏后就探出一位小客人；三只风铃都响过，小客人一起招手庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const stepOn = (index: number): void => {
    if (done || index !== stepsDone) return
    sfx.unlock()
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-come-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-come-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-come-play-speaker"
          aria-label="再听一遍风铃迎客提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-come-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-come-play-counter-icon">
          <Chime variant={0} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-come-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <span className="ss-come-play-fox-wrap" aria-hidden>
        <Fox pose={done ? 'happy' : 'look'} className="ss-come-play-fox" />
      </span>

      {CHIMES.map((chime, i) => {
        const lit = i < stepsDone
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-come-play-chime"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: chime.left, top: chime.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 只风铃，已经响过` : `第 ${i + 1} 只风铃，点一下迎接小客人`}
            onClick={() => stepOn(i)}
          >
            <Chime variant={chime.variant} />
          </button>
        )
      })}

      {GUESTS.map((guest, i) => {
        const shown = i < stepsDone
        return (
          <span
            key={i}
            className="ss-come-play-guest"
            data-shown={shown ? 'true' : 'false'}
            style={{ left: guest.left, top: '47%' } as CSSProperties}
            aria-hidden
          >
            <GuestHead variant={guest.guest} />
          </span>
        )
      })}

      {!done && stepsDone === 0 && (
        <span
          className="ss-come-play-hint"
          style={{ left: CHIMES[0]!.left, top: CHIMES[0]!.top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {spark && CHIMES[spark.index] && (
        <span
          key={spark.id}
          className="ss-come-play-spark"
          style={{ left: CHIMES[spark.index]!.left, top: CHIMES[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-come-play-celebrate" aria-live="polite">
          <span className="ss-come-play-celebrate-text">小客人都来啦！</span>
          <span className="ss-come-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
