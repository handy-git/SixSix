import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Drum } from '../art/Drum'

/** 小木舞台上的四只小鼓：从左到右排开，避开左下方的狐狸 */
const DRUMS = [
  { left: '38%', top: '62%' },
  { left: '51%', top: '59%' },
  { left: '64%', top: '59%' },
  { left: '77%', top: '62%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：敲响四只小鼓。
 * 点一只小鼓，它就蹦一下、鼓面亮起来并撒出星光；四只都敲响后，一起鼓乐庆祝。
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
  const drums = DRUMS.slice(0, goal)
  const nextIndex = drums.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const beatDrum = (index: number): void => {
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
    <div className="ss-four-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-four-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-four-play-speaker"
          aria-label="再听一遍敲小鼓提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-four-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-four-play-counter-icon">
          <Drum detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-four-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {drums.map((drum, i) => {
        const lit = collected.includes(i)
        const next = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-four-play-drum"
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: drum.left, top: drum.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 只小鼓，已经敲响` : `第 ${i + 1} 只小鼓，点一下敲响它`}
            onClick={() => beatDrum(i)}
          >
            <Drum />
          </button>
        )
      })}

      {burst && drums[burst.index] && (
        <span
          key={burst.id}
          className="ss-four-play-burst"
          style={{ left: drums[burst.index]!.left, top: drums[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-four-play-celebrate" aria-live="polite">
          <span className="ss-four-play-celebrate-text">四只小鼓都响啦！</span>
          <span className="ss-four-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
