import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Bu } from '../art/Bu'
import { Snack, type SnackKind } from '../art/Snack'

/** 三份摆在桌上的小点心：位置错开，互不遮挡 */
const SNACKS: Array<{ kind: SnackKind; left: string; top: string }> = [
  { kind: 'candy', left: '28%', top: '58%' },
  { kind: 'cookie', left: '50%', top: '55%' },
  { kind: 'cake', left: '72%', top: '58%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：摆手拒绝。
 * 点一点桌上的小点心，给它盖上红色禁止小标记；三份点心都被拒绝后，狐狸开心地跟着摇头说“不”。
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
  const snacks = SNACKS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const refuse = (index: number): void => {
    if (done || collected.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setBurst({ id: Date.now() + index, index })
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    burstTimer.current = window.setTimeout(() => setBurst(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-bu-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-bu-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-bu-play-speaker"
          aria-label="再听一遍摆手提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-bu-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-bu-play-counter-icon">
          <Bu detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-bu-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 点心摆放区：父级层级高于狐狸，禁止标记盖在点心上方 */}
      <div className="ss-bu-play-snacks">
        {snacks.map((snack, i) => {
          const refused = collected.includes(i)
          const next = i === stepsDone && !done
          return (
            <button
              key={i}
              type="button"
              className="ss-bu-play-snack"
              data-snack={i}
              data-refused={refused ? 'true' : 'false'}
              data-next={next ? 'true' : 'false'}
              disabled={done || (!refused && !next)}
              style={{ left: snack.left, top: snack.top } as CSSProperties}
              aria-label={refused ? `第 ${i + 1} 份小点心，已经拒绝` : `第 ${i + 1} 份小点心，点一下摆手拒绝`}
              onClick={() => refuse(i)}
            >
              <span className="ss-bu-play-snack-art" aria-hidden>
                <Snack kind={snack.kind} />
              </span>
              <span className="ss-bu-play-badge" aria-hidden>
                <Bu />
              </span>
            </button>
          )
        })}
      </div>

      {burst && snacks[burst.index] && (
        <span
          key={burst.id}
          className="ss-bu-play-burst"
          style={{ left: snacks[burst.index]!.left, top: snacks[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-bu-play-celebrate" aria-live="polite">
          <span className="ss-bu-play-celebrate-text">摆手说“不”！</span>
          <span className="ss-bu-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
