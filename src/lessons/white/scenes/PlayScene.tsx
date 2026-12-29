import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PlayState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { WhiteCloud } from '../art/WhiteCloud'

/** 三朵灰云在天空里的位置：左右错开，不挡木牌和计数器 */
const CLOUDS = [
  { left: '24%', top: '34%' },
  { left: '52%', top: '40%' },
  { left: '76%', top: '34%' },
] as const

interface SparkFx {
  id: number
  index: number
}

/**
 * 玩：把灰云擦成白云。
 * 点一点待擦的灰云，它就变白变蓬松，撒一串星花；三朵都变白后天空飘满白云。
 */
export function PlayScene({ stage, lesson, driver }: StageSceneProps) {
  const playStage = asStage<PlayState>(stage)
  const steps = useStageValue(playStage, (s) => s.steps)
  const goal = useStageValue(playStage, (s) => s.goal)
  const done = useStageValue(playStage, (s) => s.done)
  const [lit, setLit] = useState<number[]>([])
  const [spark, setSpark] = useState<SparkFx | null>(null)
  const sparkTimer = useRef<number | null>(null)

  const stepsDone = Math.min(steps, goal)
  const clouds = CLOUDS.slice(0, goal)

  useEffect(
    () => () => {
      if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    },
    [],
  )

  const wipeCloud = (index: number): void => {
    if (done || lit.includes(index)) return
    sfx.unlock()
    sfx.play('pop')
    setLit((prev) => (prev.includes(index) ? prev : [...prev, index]))
    setSpark({ id: Date.now() + index, index })
    if (sparkTimer.current) window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSpark(null), 700)
    driver.dispatch({ type: 'playStep' })
  }

  return (
    <div className="ss-white-play" data-complete={done ? 'true' : 'false'}>
      <div className="ss-wood-banner ss-play-banner ss-white-play-banner">
        <span>{lesson.content.play.line}</span>
        <button
          type="button"
          className="ss-replay-btn ss-play-speaker ss-white-play-speaker"
          aria-label="再听一遍擦白云提示"
          onClick={() => {
            sfx.unlock()
            narrator.say(lesson.content.play.speech)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>
      </div>

      <div className="ss-play-counter ss-white-play-counter" aria-live="polite" data-done={done ? 'true' : 'false'}>
        <span className="ss-play-counter-icon ss-white-play-counter-icon">
          <WhiteCloud detailed={false} />
        </span>
        <span className="ss-play-counter-target" aria-label={`目标字${lesson.content.char}`}>
          <strong>{lesson.content.char}</strong>
          <small>{lesson.content.pinyin}</small>
        </span>
        <strong key={stepsDone} className="ss-play-counter-num ss-white-play-counter-num">
          {stepsDone}/{goal}
        </strong>
      </div>

      {clouds.map((cloud, i) => {
        const isLit = lit.includes(i)
        const next = i === stepsDone && !done
        return (
          <button
            key={i}
            type="button"
            className="ss-white-play-cloud"
            data-lit={isLit ? 'true' : 'false'}
            data-next={next ? 'true' : 'false'}
            style={{ left: cloud.left, top: cloud.top } as CSSProperties}
            disabled={done || (!isLit && !next)}
            aria-label={isLit ? `第 ${i + 1} 朵白云，已经擦好` : `第 ${i + 1} 朵灰云，点一下擦白`}
            onClick={() => wipeCloud(i)}
          >
            <WhiteCloud />
          </button>
        )
      })}

      {spark && clouds[spark.index] && (
        <span
          key={spark.id}
          className="ss-white-play-spark"
          style={{ left: clouds[spark.index]!.left, top: clouds[spark.index]!.top } as CSSProperties}
          aria-hidden
        >
          <SparkleBurst playKey={spark.id} count={12} tone="white" />
        </span>
      )}

      {done && (
        <span className="ss-white-play-celebrate" aria-live="polite">
          <span className="ss-white-play-celebrate-text">白云出来啦！</span>
          <span className="ss-white-play-confetti" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        </span>
      )}
    </div>
  )
}
