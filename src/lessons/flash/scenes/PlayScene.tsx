import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Lightning } from '../art/Lightning'

/** 云里的三道小闪电：左右错开、位于计数器下方安全区，不挡左下角狐狸 */
const BOLTS = [
  { left: '27%', top: '44%' },
  { left: '51%', top: '53%' },
  { left: '73%', top: '44%' },
] as const

interface BurstFx {
  id: number
  index: number
}

/**
 * 玩：点亮小闪电。
 * 点一点云里的小闪电，金光一闪、这一道就亮起来；三道都点亮后夜空亮闪闪，撒花庆祝。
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
  const bolts = BOLTS.slice(0, goal)

  useEffect(
    () => () => {
      if (burstTimer.current) window.clearTimeout(burstTimer.current)
    },
    [],
  )

  const lightBolt = (index: number): void => {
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
    <div className="ss-flash-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-flash-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-flash-play-speaker"
          aria-label="再听一遍点亮小闪电提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-flash-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-flash-play-counter-icon">
          <Lightning detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-flash-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {bolts.map((bolt, i) => {
        const lit = collected.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-flash-play-bolt"
            data-bolt={i}
            data-lit={lit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            disabled={done || (!lit && !next)}
            style={{ left: bolt.left, top: bolt.top } as CSSProperties}
            aria-label={lit ? `第 ${i + 1} 道小闪电，已经点亮` : `第 ${i + 1} 道小闪电，点一下点亮`}
            onClick={() => lightBolt(i)}
          >
            <span className="ss-flash-play-bolt-cloud" aria-hidden>
              <Lightning detailed={lit} />
            </span>
          </button>
        )
      })}

      {burst && bolts[burst.index] && (
        <span
          key={burst.id}
          className="ss-flash-play-burst"
          style={{ left: bolts[burst.index]!.left, top: bolts[burst.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={burst.id} count={12} tone="gold" />
        </span>
      )}

      <Fox pose={done ? 'happy' : 'look'} className="ss-lesson-fox ss-play-fox" />

      {done && (
        <span className="ss-flash-play-celebrate" aria-live="polite">
          <span className="ss-flash-play-celebrate-text">闪电亮起来啦！</span>
          <span className="ss-flash-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
