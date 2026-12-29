import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { narrator, sfx } from '@/audio'
import type { PlayState } from '@/engine'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Plank } from '../art/Plank'
import { Workbench } from '../art/Workbench'

/** 三块木板散在工作台周围：左右下各一块，留出台面 */
const PLANKS = [
  { left: '24%', top: '56%', tone: 'light' as const, label: '浅棕木板' },
  { left: '78%', top: '58%', tone: 'warm' as const, label: '暖棕木板' },
  { left: '50%', top: '82%', tone: 'mid' as const, label: '深棕木板' },
]

interface PickFx {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

/**
 * 玩：搭一张小工作台。
 * 点一分散在四周的木板，它就飞落搭到工作台架子上；每搭一块听一遍「工」，
 * 三块都搭好后工作台完工、撒花庆祝。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const [collected, setCollected] = useState<number[]>([])
  const [burst, setBurst] = useState<PickFx | null>(null)
  const [flying, setFlying] = useState<PickFx | null>(null)
  const benchRef = useRef<HTMLDivElement>(null)
  const fxTimer = useRef<number | null>(null)

  const planks = PLANKS.slice(0, goal)
  const nextIndex = planks.findIndex((_, i) => !collected.includes(i))
  const done = steps >= goal

  useEffect(
    () => () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current)
    },
    [],
  )

  const pick = (index: number, event: MouseEvent<HTMLButtonElement>): void => {
    if (collected.includes(index) || steps >= goal) return
    const plankRect = event.currentTarget.getBoundingClientRect()
    const benchRect = benchRef.current?.getBoundingClientRect()
    const x = plankRect.left + plankRect.width / 2
    const y = plankRect.top + plankRect.height / 2
    const fx: PickFx = {
      id: Date.now() + index,
      x,
      y,
      dx: benchRect ? benchRect.left + benchRect.width / 2 - x : 0,
      dy: benchRect ? benchRect.top + benchRect.height * 0.28 - y : 0,
    }
    setBurst(fx)
    setFlying(fx)
    setCollected((prev) => [...prev, index])
    driver.dispatch({ type: 'playStep' })
    if (fxTimer.current) window.clearTimeout(fxTimer.current)
    fxTimer.current = window.setTimeout(() => setFlying(null), 760)
  }

  return (
    <div className="ss-work-play-scene" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker"
          aria-label="再听一遍搭工作台的提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-work-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon">
          <Workbench detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={steps} className="ss-play-counter-num ss-work-play-counter-num">
          {Math.min(steps, goal)}/{goal}
        </strong>
      </div>

      <div className="ss-work-play-bench" ref={benchRef} data-done={done ? 'true' : 'false'}>
        <Workbench />
        {collected.map((i) => (
          <Plank key={i} className="ss-work-play-bench-plank" tone={PLANKS[i]?.tone ?? 'mid'} detailed={false} />
        ))}
      </div>

      {planks.map((plank, i) => {
        const isCollected = collected.includes(i)
        return (
          <button
            key={i}
            type="button"
            className="ss-work-play-plank"
            data-collected={isCollected ? 'true' : 'false'}
            data-next={nextIndex === i ? 'true' : 'false'}
            style={{ left: plank.left, top: plank.top, '--plank-delay': `${i * -0.8}s` } as CSSProperties}
            aria-label={`第 ${i + 1} 块${plank.label}，点一下搭到工作台上`}
            onClick={(e) => pick(i, e)}
          >
            {nextIndex === i && <span className="ss-work-play-plank-ring" aria-hidden />}
            <Plank tone={plank.tone} />
          </button>
        )
      })}

      {burst && (
        <span className="ss-work-play-burst" style={{ left: burst.x, top: burst.y }} aria-hidden>
          <SparkleBurst playKey={burst.id} count={13} />
        </span>
      )}

      {flying && (
        <span
          className="ss-work-play-fly"
          style={{ left: flying.x, top: flying.y, '--fly-dx': `${flying.dx}px`, '--fly-dy': `${flying.dy}px` } as CSSProperties}
          aria-hidden
        >
          <Plank tone={PLANKS[collected.length - 1]?.tone ?? 'mid'} detailed={false} />
        </span>
      )}

      {done && (
        <span className="ss-work-play-celebrate" aria-live="polite">
          <span className="ss-work-play-celebrate-text">工作台搭好啦！记住「工」</span>
          <span className="ss-work-play-confetti" aria-hidden>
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
