import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { RainDrop } from '../art/RainDrop'
import { Umbrella } from '../art/Umbrella'

/**
 * 练（雨字包）：三道雨主题的题换着花样巩固「雨」字——
 * 听雨滴声找字 → 看小伞接雨滴找字 → 看字形（屋顶立柱加四点）找字。
 */
export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const { char, practice } = lesson.content
  const task = practice.tasks[Math.min(round, practice.tasks.length - 1)] ?? practice.tasks[0]
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)
  const replayTimer = useRef<number | null>(null)

  // 进入“听雨点儿声”这道题时先滴一声，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('drip')
  }, [round, task?.kind])

  useEffect(
    () => () => {
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
    },
    [],
  )

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    if (task.kind === 'listen') {
      sfx.play('drip')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-rain-scene ss-rain-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-rain-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-rain-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <RainDrop detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-rain-listen"
            aria-label="点一下，听雨滴声再找「雨」字"
            onClick={replayTask}
          >
            <span className="ss-rain-listen-drop" aria-hidden>
              <RainDrop />
            </span>
            <span className="ss-rain-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-rain-pic"
            aria-label="看图：小伞接雨滴，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-rain-pic-umbrella" aria-hidden>
              <Umbrella />
            </span>
            <span className="ss-rain-pic-drop" aria-hidden>
              <RainDrop detailed={false} />
            </span>
            <span className="ss-rain-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-rain-shape"
            aria-label="看字形：屋顶立柱，下面四点，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-rain-shape-parts" aria-hidden>
              <span className="ss-rain-shape-part">
                <b>屋顶</b>
                <i>横折钩</i>
              </span>
              <span className="ss-rain-shape-op">+</span>
              <span className="ss-rain-shape-part" data-key="true">
                <b>四点</b>
                <i>雨滴落下来</i>
              </span>
              <span className="ss-rain-shape-op">=</span>
              <span className="ss-rain-shape-ask">?</span>
            </span>
            <span className="ss-rain-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        <PracticeOptions
          options={options}
          char={char}
          round={round}
          phase={phase}
          wrongIndex={wrongIndex}
          label={task?.line}
          onChoose={(index) => driver.dispatch({ type: 'choose', index })}
          className="ss-rain-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
