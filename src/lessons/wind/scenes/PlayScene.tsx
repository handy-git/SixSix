import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Windmill } from '../art/Windmill'

/** 三只小风车站在草地上：中间一只最大、优先高亮 */
const WINDMILLS = [
  { left: '27%', top: '52%', big: false },
  { left: '50%', top: '43%', big: true },
  { left: '73%', top: '52%', big: false },
] as const

interface BurstFx {
  id: number
  x: number
  y: number
}

/**
 * 玩（风字包）：吹风转风车。
 * 点一下小风车，风就把它吹得转起来；三只风车都转起来，草地上的蒲公英种子也跟着飞。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<BurstFx | null>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const mills = WINDMILLS.slice(0, goal)
  const nextIndex = mills.findIndex((_, i) => !collected.includes(i))

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const blow = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const rect = event.currentTarget.getBoundingClientRect()
    const fx: BurstFx = {
      id: Date.now() + index,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.36,
    }
    setBurst(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setBurst(null), 760)
  }

  return (
    <div className="ss-wind-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍吹风转风车提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-wind-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'} ref={counterRef}>
        <span className="ss-play-counter-icon">
          <Windmill detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-wind-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {mills.map((mill, i) => {
        const isSpun = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-wind-play-mill"
            data-big={mill.big ? 'true' : 'false'}
            data-spun={isSpun ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: mill.left, top: mill.top, '--mill-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 只小风车，点一下吹风让它转起来`}
            onClick={(e) => blow(i, e)}
          >
            {nextIndex === i && <span className="ss-wind-play-mill-ring" aria-hidden />}
            <Windmill />
          </button>
        )
      })}

      {burst && (
        <span className="ss-wind-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {done && (
        <span className="ss-wind-play-celebrate" aria-live="polite">
          <span className="ss-wind-play-celebrate-text">风车转起来啦！记住「风」</span>
          <span className="ss-wind-play-confetti" aria-hidden>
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
