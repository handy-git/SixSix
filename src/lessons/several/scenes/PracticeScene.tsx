import { Fragment } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { FruitBowl } from '../art/FruitBowl'

/**
 * 练（几字包）：三道题换着花样巩固「几」字——
 * 听音找字 → 看桌上的小果子找字 → 看字形找字（撇 + 横折弯钩 = ？）。
 */
export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const { char, learn, practice } = lesson.content
  const task = practice.tasks[Math.min(round, practice.tasks.length - 1)] ?? practice.tasks[0]
  const word = learn.words[0]?.text ?? char
  const shape = learn.shape
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    narrator.say(task.speech)
  }

  return (
    <>
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-several-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span key={i} className="ss-practice-slot ss-several-practice-slot" data-filled={i < completed ? 'true' : 'false'}>
              <FruitBowl detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-several-listen"
            aria-label="点一下，再听一遍题目"
            onClick={replayTask}
          >
            <span className="ss-several-listen-bowl" aria-hidden>
              <FruitBowl />
            </span>
            <span className="ss-several-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-several-pic"
            aria-label={`看图：${word}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-several-pic-bowl" aria-hidden>
              <FruitBowl />
            </span>
            <span className="ss-practice-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && shape && (
          <button
            type="button"
            className="ss-practice-shape"
            aria-label={`看字形：${shape.tip}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-practice-shape-parts" aria-hidden>
              {shape.parts.map((part, i) => (
                <Fragment key={`${part.text}-${i}`}>
                  {i > 0 && <span className="ss-practice-shape-op">+</span>}
                  <span className="ss-practice-part" data-radical={part.radical ? 'true' : 'false'}>
                    <b>{part.text}</b>
                    {part.name !== part.text && <i>{part.name}</i>}
                  </span>
                </Fragment>
              ))}
              <span className="ss-practice-shape-op">=</span>
              <span className="ss-practice-shape-ask">?</span>
            </span>
            <span className="ss-practice-pic-tip" aria-hidden>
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
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </>
  )
}
