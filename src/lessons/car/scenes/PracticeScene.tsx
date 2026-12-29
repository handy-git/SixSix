import { Fragment } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import { Car } from '../art/Car'

/**
 * 练（车字包）：三道车主题的题换着花样巩固「车」字——
 * 听嘀嘀声找字 → 看小汽车找字 → 看字形找字（横 + 撇折 + 横 + 竖 = ？）。
 */
export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const { char, practice, learn } = lesson.content
  const task = practice.tasks[Math.min(round, practice.tasks.length - 1)] ?? practice.tasks[0]
  const shape = learn.shape
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    narrator.say(task.speech)
  }

  return (
    <div className="ss-car-scene ss-car-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-car-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-car-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Car detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-car-listen"
            aria-label="点一下，听嘀嘀声再找「车」字"
            onClick={replayTask}
          >
            <span className="ss-car-listen-car" aria-hidden>
              <Car />
            </span>
            <span className="ss-car-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-car-pic"
            aria-label="看图：一辆小汽车，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-car-pic-car" aria-hidden>
              <Car />
            </span>
            <span className="ss-car-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && shape && (
          <button
            type="button"
            className="ss-car-shape"
            aria-label="看字形：横撇折横竖，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-car-shape-parts" aria-hidden>
              {shape.parts.map((part, i) => (
                <Fragment key={`${part.text}-${i}`}>
                  {i > 0 && <span className="ss-car-shape-op">+</span>}
                  <span className="ss-car-shape-part" data-key={i === 3 ? 'true' : 'false'}>
                    <b>{part.text}</b>
                    {part.name !== part.text && <i>{part.name}</i>}
                  </span>
                </Fragment>
              ))}
              <span className="ss-car-shape-op">=</span>
              <span className="ss-car-shape-ask">?</span>
            </span>
            <span className="ss-car-pic-tip" aria-hidden>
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
          className="ss-car-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
