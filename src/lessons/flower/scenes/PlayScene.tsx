import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Flower } from '../art/Flower'

/** 三朵盛开的小花排在花园台面：左、中、右，留出计数器下方安全区，避开左下角狐狸 */
const FLOWERS = [
  { left: '32%', top: '64%', color: '#f78fb3', label: '粉色小花' },
  { left: '54%', top: '72%', color: '#ffb84d', label: '橙色小花' },
  { left: '76%', top: '64%', color: '#9ec9ff', label: '蓝色小花' },
] as const

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
  color: string
}

/**
 * 玩：采花送花。
 * 点一点花园里盛开的小花，它就飞到小狐狸怀里；每送一朵听一遍「花」，
 * 三朵都送到后狐狸抱成花束，撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const giftRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const flowers = FLOWERS.slice(0, goal)
  const nextIndex = flowers.findIndex((_, i) => !collected.includes(i))
  const stepsDone = Math.min(steps, goal)

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (done || collected.includes(index)) return
    const flower = FLOWERS[index]
    if (!flower) return
    const fromRect = event.currentTarget.getBoundingClientRect()
    const giftRect = giftRef.current?.getBoundingClientRect()
    const x = fromRect.left + fromRect.width / 2
    const y = fromRect.top + fromRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: giftRect ? giftRect.left + giftRect.width / 2 - x : 0,
      dy: giftRect ? giftRect.top + giftRect.height / 2 - y : 0,
      color: flower.color,
    }
    sfx.unlock()
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => (prev.includes(index) ? prev : [...prev, index]))
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-flower-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍采花送花的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-flower-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Flower detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-flower-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {/* 狐狸收到的小花束：固定在狐狸身旁，父级层级高于狐狸 */}
      <div className="ss-flower-play-gift" ref={giftRef} aria-live="polite">
        {collected.map((i) => (
          <Flower key={i} className="ss-flower-play-gift-flower" color={FLOWERS[i]?.color} detailed={false} />
        ))}
      </div>

      {flowers.map((flower, i) => {
        const isCollected = collected.includes(i)
        const next = i === nextIndex && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-flower-play-flower"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!isCollected && !next)}
            style={{ left: flower.left, top: flower.top, '--flower-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={isCollected ? `第 ${i + 1} 朵${flower.label}，已经送给小狐狸了` : `第 ${i + 1} 朵${flower.label}，点一下采下来送给小狐狸`}
            onClick={(e) => pick(i, e)}
          >
            {next && <span className="ss-flower-play-flower-ring" aria-hidden />}
            <Flower color={flower.color} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-flower-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-flower-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Flower color={flying.color} detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-flower-play-celebrate" aria-live="polite">
          <span className="ss-flower-play-celebrate-text">花都送到啦！记住「花」</span>
          <span className="ss-flower-play-confetti" aria-hidden>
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
