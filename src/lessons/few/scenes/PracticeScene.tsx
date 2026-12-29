import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { BerryBowl } from '../art/BerryBowl'

/**
 * 练（少字包）：三道浆果主题的题巩固「少」字——
 * 听声音找字 → 看浆果木碗找字 → 看字形找字（竖 + 撇 + 点 + 长撇 = ？）。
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
    <div className="ss-few-scene ss-few-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-few-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)} /{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-few-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <BerryBowl detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-few-listen"
            aria-label="点一下，听浆果变少的声音再找「少」字"
            onClick={replayTask}
          >
            <span className="ss-few-listen-bowl" aria-hidden>
              <BerryBowl />
            </span>
            <span className="ss-few-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-few-pic"
            aria-label="看图：木碗里的浆果，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-few-pic-bowl" aria-hidden>
              <BerryBowl />
            </span>
            <span className="ss-few-pic-sparkle" aria-hidden>
              <BerryBowl detailed={false} />
            </span>
            <span className="ss-few-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-few-shape"
            aria-label="看字形：竖、撇、点、长撇，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-few-shape-parts" aria-hidden>
              <span className="ss-few-shape-part" data-key="true">
                <b>竖</b>
                <i>中间</i>
              </span>
              <span className="ss-few-shape-op">+</span>
              <span className="ss-few-shape-part">
                <b>撇</b>
                <i>左边</i>
              </span>
              <span className="ss-few-shape-op">+</span>
              <span className="ss-few-shape-part">
                <b>点</b>
                <i>右边</i>
              </span>
              <span className="ss-few-shape-op">+</span>
              <span className="ss-few-shape-part">
                <b>长撇</b>
                <i>落下</i>
              </span>
              <span className="ss-few-shape-op">=</span>
              <span className="ss-few-shape-ask">?</span>
            </span>
            <span className="ss-few-pic-tip" aria-hidden>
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
          className="ss-few-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
