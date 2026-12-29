import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { DuoFlower } from '../art/DuoFlower'

/** 三朵小花开在草地空地上，都在狐狸右侧的安全区里 */
const FLOWERS = [
  { left: '38%', top: '64%', delay: 0 },
  { left: '60%', top: '55%', delay: -0.9 },
  { left: '80%', top: '65%', delay: -1.8 },
] as const

interface GiftFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：摘一朵小花送给狐狸老师。
 * 点草地上的小花，花就飞到狐狸手边的花篮里；送满三朵，小狐狸开心喝彩。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<GiftFx | null>(null)
  const [flying, setFlying] = useState<GiftFx | null>(null)
  const holderRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const flowers = FLOWERS.slice(0, goal)
  const nextIndex = flowers.findIndex((_, i) => !collected.includes(i))
  const held = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || done) return
    const flowerRect = event.currentTarget.getBoundingClientRect()
    const holderRect = holderRef.current?.getBoundingClientRect()
    const x = flowerRect.left + flowerRect.width / 2
    const y = flowerRect.top + flowerRect.height / 2
    const fx: GiftFx = {
      id: Date.now() + index,
      x,
      y,
      dx: holderRect ? holderRect.left + holderRect.width / 2 - x : 0,
      dy: holderRect ? holderRect.top + holderRect.height / 2 - y : 0,
    }
    sfx.unlock()
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-duo-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍送小花提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-duo-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <DuoFlower detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-duo-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {/* 狐狸手边的小花篮：收到的小花按顺序摆在这里 */}
      <div className="ss-duo-play-holder" ref={holderRef} aria-live="polite" aria-label={`收到 ${held} 朵小花`}>
        {Array.from({ length: held }, (_, i) => (
          <span key={i} className="ss-duo-play-holder-flower">
            <DuoFlower detailed={false} />
          </span>
        ))}
      </div>

      {flowers.map((flower, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-duo-play-flower"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: flower.left, top: flower.top, '--bob-delay': `${flower.delay}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 朵小花，点一下送给狐狸老师`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-duo-play-flower-ring" aria-hidden />}
            <DuoFlower />
          </button>
        )
      })}

      {burst && (
        <span className="ss-duo-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} tone="white" />
        </span>
      )}

      {flying && (
        <span
          className="ss-duo-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <DuoFlower detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-duo-play-celebrate" aria-live="polite">
          <span className="ss-duo-play-celebrate-text">送完小花啦！记住「朵」</span>
          <span className="ss-duo-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
