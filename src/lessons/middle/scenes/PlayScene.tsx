import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { MiddleFrame } from '../art/MiddleFrame'
import { PalFriend, type PalFriendKind } from '../art/PalFriend'

/** 舞台上的三个站位：从左到右排好队 */
const SPOTS: { kind: PalFriendKind; left: string; top: string }[] = [
  { kind: 'rabbit', left: '34%', top: '53%' },
  { kind: 'bear', left: '50%', top: '50%' },
  { kind: 'chick', left: '66%', top: '53%' },
] as const

const MIDDLE_INDEX = 1

interface BurstFx {
  id: number
}

/**
 * 玩：找一找正中间。
 * 三个小伙伴排队站好，点一站在正中间的小熊，每点一下跳一跳、撒星花；三次都找到后一起欢呼。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const burstTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const middle = SPOTS[MIDDLE_INDEX]!

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const tapMiddle = (): void => {
    if (done) return
    sfx.unlock()
    setBurst({ id: Date.now() })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 620)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-middle-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-middle-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-middle-play-speaker"
          aria-label="再听一遍找正中间提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-middle-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-middle-play-counter-icon">
          <MiddleFrame detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-middle-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {SPOTS.map((spot, i) => {
        const isMiddle = i === MIDDLE_INDEX
        if (!isMiddle) {
          return (
            <span
              key={spot.kind}
              className="ss-middle-pal"
              style={{ left: spot.left, top: spot.top } as CSSProperties}
              aria-hidden
            >
              <PalFriend kind={spot.kind} />
            </span>
          )
        }
        return (
          <button
            key={spot.kind}
            type="button"
            className="ss-middle-pal ss-middle-pal--center"
            data-done={done ? 'true' : 'false'}
            style={{ left: spot.left, top: spot.top } as CSSProperties}
            aria-label="站在正中间的小熊，点一下"
            onClick={tapMiddle}
          >
            <span className="ss-middle-pal-ring" aria-hidden />
            <PalFriend kind={spot.kind} detailed={false} className="ss-middle-pal-center-art" />
          </button>
        )
      })}

      {!done && stepsDone === 0 && (
        <span
          className="ss-middle-play-hint"
          style={{ left: middle.left, top: middle.top } as CSSProperties}
          aria-hidden
        >
          <HandPointer size={54} />
        </span>
      )}

      {burst && (
        <span
          key={burst.id}
          className="ss-middle-burst"
          style={{ left: middle.left, top: middle.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-middle-play-celebrate" aria-live="polite">
          <span className="ss-middle-play-celebrate-text">找到正中间啦！</span>
          <span className="ss-middle-play-confetti" aria-hidden>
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
