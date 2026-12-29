import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { AskMark } from '../art/AskMark'

/** 三张提问卡片挂在麻绳上：中间一张最大、带光环优先高亮 */
const PLAY_CARDS = [
  { left: '30%', top: '56%', big: false },
  { left: '50%', top: '64%', big: true },
  { left: '70%', top: '56%', big: false },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：叫醒小问号卡片。
 * 点一张卡片，它欢快跳起并撒出星星，飞回计数器；点满三张，三个小问号都醒啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const cards = PLAY_CARDS.slice(0, goal)
  const nextIndex = cards.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const cardRect = event.currentTarget.getBoundingClientRect()
    const counterRect = counterRef.current?.getBoundingClientRect()
    const x = cardRect.left + cardRect.width / 2
    const y = cardRect.top + cardRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: counterRect ? counterRect.left + counterRect.width / 2 - x : 0,
      dy: counterRect ? counterRect.top + counterRect.height / 2 - y : 0,
    }
    sfx.unlock()
    sfx.play('pop')
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-ask-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍小问号卡片提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>
      <div
        className="ss-play-counter ss-ask-play-counter"
        aria-live="polite"
        data-done={done ? 'true' : 'false'}
        ref={counterRef}
      >
        <span className="ss-play-counter-icon">
          <AskMark detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-ask-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      {cards.map((card, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-ask-play-card"
            data-big={card.big ? 'true' : 'false'}
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: card.left, top: card.top, '--float-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 张小问号卡片`}
            onClick={(e) => pick(i, e)}
          >
            <span className="ss-ask-play-card-string" aria-hidden />
            {nextIndex === i && <span className="ss-ask-play-card-ring" aria-hidden />}
            <AskMark />
          </button>
        )
      })}

      {burst && (
        <span className="ss-ask-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-ask-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <AskMark detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-ask-play-celebrate" aria-live="polite">
          <span className="ss-ask-play-celebrate-text">问号醒啦！记住「问」</span>
          <span className="ss-ask-play-confetti" aria-hidden>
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
