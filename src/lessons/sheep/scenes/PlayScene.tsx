import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Basket } from '../art/Basket'
import { Sheep, WoolPuff } from '../art/Sheep'

/** 绵羊背上三团羊毛的位置（相对绵羊容器）：中间一团最大、带优先高亮 */
const TUFTS = [
  { left: '30%', top: '20%', big: false },
  { left: '55%', top: '10%', big: true },
  { left: '74%', top: '26%', big: false },
] as const

interface CutFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：给小羊剪羊毛。
 * 点一点绵羊背上的毛团，剪下一团落进右边的藤篮，剪满三团就剪好啦。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<CutFx | null>(null)
  const [flying, setFlying] = useState<CutFx | null>(null)
  const basketRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const tufts = TUFTS.slice(0, goal)
  const nextIndex = tufts.findIndex((_, i) => !collected.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const cut = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const puffRect = event.currentTarget.getBoundingClientRect()
    const basketRect = basketRef.current?.getBoundingClientRect()
    const x = puffRect.left + puffRect.width / 2
    const y = puffRect.top + puffRect.height / 2
    const fx: CutFx = {
      id: Date.now() + index,
      x,
      y,
      dx: basketRect ? basketRect.left + basketRect.width / 2 - x : 0,
      dy: basketRect ? basketRect.top + basketRect.height / 2 - y : 0,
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
    <div className="ss-sheep-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍剪羊毛提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-sheep-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Sheep detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-sheep-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      <div className="ss-sheep-play-sheep" data-wiggle={stepsDone > 0 && !done ? 'true' : 'false'}>
        <Sheep />
        {tufts.map((tuft, i) => {
          const isCollected = collected.includes(i)
          return (
            <button
              key={i}
              type="button"
              className="ss-sheep-play-tuft"
              data-big={tuft.big ? 'true' : 'false'}
              data-collected={isCollected ? 'true' : 'false'}
              data-next={nextIndex === i ? 'true' : 'false'}
              style={{ left: tuft.left, top: tuft.top, '--tuft-delay': `${i * -0.8}s` } as CSSProperties}
              aria-label={`第 ${i + 1} 团羊毛，点一下剪下来`}
              onClick={(e) => cut(i, e)}
            >
              {nextIndex === i && <span className="ss-sheep-play-tuft-ring" aria-hidden />}
              <WoolPuff />
            </button>
          )
        })}
      </div>

      <div className="ss-sheep-play-basket" ref={basketRef} aria-hidden>
        <Basket puffs={stepsDone} />
      </div>

      {burst && (
        <span className="ss-sheep-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-sheep-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <WoolPuff />
        </span>
      )}

      {done && (
        <span className="ss-sheep-play-celebrate" aria-live="polite">
          <span className="ss-sheep-play-celebrate-text">剪好啦！记住「羊」</span>
          <span className="ss-sheep-play-confetti" aria-hidden>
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
