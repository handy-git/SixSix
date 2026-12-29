import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { JadePendant } from '../art/JadePendant'
import { JadeStone } from '../art/JadeStone'

/** 三块小石头排在丝布上：都在计数器下方安全区，避开左下角小狐狸 */
const STONES = [
  { left: '38%', top: '66%' },
  { left: '53%', top: '77%' },
  { left: '67%', top: '65%' },
] as const

interface PolishFx {
  id: number
  x: number
  y: number
}

/**
 * 玩：磨亮玉石。
 * 点一点丝布上蒙着灰尘的小石头，火花一闪、尘土退去，露出温润发亮的玉石；
 * 每磨亮一块读一遍「玉」，三块都磨亮后，小玉佩亮出来，狐狸开心喝彩。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PolishFx | null>(null)
  const fxTimer = useRef<number | null>(null)

  const stones = STONES.slice(0, goal)
  const nextIndex = stones.findIndex((_, i) => !collected.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const polish = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    setBurst({ id: Date.now() + index, x, y })
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 760)
  }

  return (
    <div className="ss-jade-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍磨玉石提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-jade-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <JadePendant detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-jade-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {stones.map((stone, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-jade-play-stone"
            data-polished={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: stone.left, top: stone.top, '--float-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={isCollected ? `第 ${i + 1} 块玉石` : `第 ${i + 1} 块小石头，点一点磨亮`}
            onClick={(e) => polish(i, e)}
          >
            {nextIndex === i && <span className="ss-jade-play-stone-ring" aria-hidden />}
            <JadeStone polished={isCollected} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-jade-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {done && (
        <span className="ss-jade-play-celebrate" aria-live="polite">
          <span className="ss-jade-play-celebrate-text">玉石亮啦！记住「玉」</span>
          <span className="ss-jade-play-confetti" aria-hidden>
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
