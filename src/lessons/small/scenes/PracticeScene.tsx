import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Kitten } from '../art/Kitten'

/**
 * 练（小字包）：三道小猫咪主题的题巩固「小」字——
 * 听猫叫找字 → 看小猫咪找字 → 看字形找字（竖钩 + 撇 + 点 = ？）。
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
    <div className="ss-small-scene ss-small-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-small-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-small-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Kitten detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-small-listen"
            aria-label="点一下，听小猫咪叫再找「小」字"
            onClick={replayTask}
          >
            <span className="ss-small-listen-kitten" aria-hidden>
              <Kitten />
            </span>
            <span className="ss-small-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-small-pic"
            aria-label="看图：小猫咪，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-small-pic-kitten" aria-hidden>
              <Kitten />
            </span>
            <span className="ss-small-pic-sparkle" aria-hidden>
              <Kitten detailed={false} />
            </span>
            <span className="ss-small-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-small-shape"
            aria-label="看字形：竖钩、撇、点，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-small-shape-parts" aria-hidden>
              <span className="ss-small-shape-part" data-key="true">
                <b>竖钩</b>
                <i>立中间</i>
              </span>
              <span className="ss-small-shape-op">+</span>
              <span className="ss-small-shape-part">
                <b>撇</b>
                <i>左边</i>
              </span>
              <span className="ss-small-shape-op">+</span>
              <span className="ss-small-shape-part">
                <b>点</b>
                <i>右边</i>
              </span>
              <span className="ss-small-shape-op">=</span>
              <span className="ss-small-shape-ask">?</span>
            </span>
            <span className="ss-small-pic-tip" aria-hidden>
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
          className="ss-small-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
