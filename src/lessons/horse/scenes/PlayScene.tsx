import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Horse } from '../art/Horse'

interface Puff {
  id: number
  x: number
  y: number
}

/**
 * 玩：小马哒哒跑。
 * 点一下小马，它就沿着土路往前跑一步，身后扬起一小团尘土；跑完三步到达栅栏边，开心地撒花。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [puffs, setPuffs] = useState<Puff[]>([])
  const horseRef = useRef<HTMLButtonElement>(null)
  const puffTimer = useRef<number | null>(null)

  const progress = Math.min(steps, goal) / Math.max(1, goal)
  const horseLeft = 18 + progress * 46

  useEffect(
    () => () => {
      if (puffTimer.current) window.clearTimeout(puffTimer.current)
    },
    [],
  )

  const trot = (): void => {
    if (done) return
    sfx.unlock()
    sfx.play('pop')
    const rect = horseRef.current?.getBoundingClientRect()
    if (rect) {
      const puff: Puff = {
        id: Date.now(),
        x: rect.left + rect.width * 0.16,
        y: rect.top + rect.height * 0.72,
      }
      setPuffs((prev) => [...prev.slice(-2), puff])
      puffTimer.current = window.setTimeout(() => {
        setPuffs((prev) => prev.filter((p) => p.id !== puff.id))
      }, 900)
    }
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-horse-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-horse-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-horse-play-speaker"
          aria-label="再听一遍小马跑起来的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-horse-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-horse-play-counter-icon">
          <Horse detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-horse-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <button
        ref={horseRef}
        type="button"
        className="ss-horse-play-horse"
        data-running={!done && steps > 0 ? 'true' : 'false'}
        data-done={done ? 'true' : 'false'}
        style={{ left: `${horseLeft}%` } as CSSProperties}
        aria-label={`小马，点一下往前跑一步，已跑 ${Math.min(steps, goal)} 步`}
        onClick={trot}
      >
        <span className="ss-horse-play-horse-body" aria-hidden>
          <Horse pose={done ? 'happy' : 'look'} />
        </span>
        {!done && steps === 0 && <span className="ss-horse-play-ring" aria-hidden />}
      </button>

      {puffs.map((puff) => (
        <span
          key={puff.id}
          className="ss-horse-play-puff"
          style={{ left: puff.x, top: puff.y }}
          aria-hidden
        >
          <i />
          <i />
          <i />
        </span>
      ))}

      {done && (
        <span className="ss-horse-play-celebrate" aria-live="polite">
          <span className="ss-horse-play-celebrate-text">小马跑过来啦！</span>
          <span className="ss-horse-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}

      {done && (
        <span className="ss-horse-play-burst" aria-hidden>
          <SparkleBurst playKey="horse-done" count={14} />
        </span>
      )}
    </div>
  )
}
