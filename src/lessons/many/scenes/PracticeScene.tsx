import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Flower } from '../art/Flower'

/**
 * 练（多字包）：三道花园主题的题换着花样巩固「多」字——
 * 听花苞轻响找字 → 看许多小花找字 → 看字形（两个夕叠起来 = ？）。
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

  useEffect(
    () => () => {
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
    },
    [],
  )

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    narrator.say(task.speech)
  }

  return (
    <div className="ss-many-scene ss-many-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-many-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-many-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Flower pose="bloom" tone={(i % 3) as 0 | 1 | 2} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-many-listen"
            aria-label="点一下，听花苞轻响再找「多」字"
            onClick={replayTask}
          >
            <span className="ss-many-listen-flower" aria-hidden>
              <Flower pose="bud" tone={0} />
            </span>
            <span className="ss-many-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-many-pic"
            aria-label="看图：花园里开着许多小花，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-many-pic-flowers" aria-hidden>
              <Flower pose="bloom" tone={0} />
              <Flower pose="bloom" tone={1} />
              <Flower pose="bloom" tone={2} />
            </span>
            <span className="ss-many-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-many-shape"
            aria-label="看字形：两个夕叠起来，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-many-shape-parts" aria-hidden>
              <span className="ss-many-shape-part">
                <b>夕</b>
                <i>上面一个夕</i>
              </span>
              <span className="ss-many-shape-op">+</span>
              <span className="ss-many-shape-part" data-key="true">
                <b>夕</b>
                <i>下面一个夕</i>
              </span>
              <span className="ss-many-shape-op">=</span>
              <span className="ss-many-shape-ask">?</span>
            </span>
            <span className="ss-many-pic-tip" aria-hidden>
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
          className="ss-many-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
