import { Fragment } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { OpenFlower } from '../art/OpenFlower'

/**
 * 练（开字包）：三道开主题题巩固「开」字——
 * 听花苞要开的声音找字 → 看盛开的小花找字 → 看字形找字（两横 + 廾 = ？）。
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
    <div className="ss-open-scene ss-open-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-open-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span key={i} className="ss-practice-slot ss-open-practice-slot" data-filled={i < completed ? 'true' : 'false'}>
              <OpenFlower detailed={false} open={i < completed} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-open-listen"
            aria-label="点一下，听花苞打开的声音再找「开」字"
            onClick={replayTask}
          >
            <span className="ss-open-listen-bud" aria-hidden>
              <OpenFlower detailed={false} open={false} />
            </span>
            <span className="ss-open-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-open-pic"
            aria-label="看图：盛开的小花，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-open-pic-flower" aria-hidden>
              <OpenFlower />
            </span>
            <span className="ss-open-pic-sparkle" aria-hidden>
              <OpenFlower detailed={false} open={false} />
            </span>
            <span className="ss-open-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && shape && (
          <button
            type="button"
            className="ss-open-shape"
            aria-label={`看字形：${shape.tip}，点一下听题目`}
            onClick={replayTask}
          >
            <span className="ss-open-shape-parts" aria-hidden>
              {shape.parts.map((part, i) => (
                <Fragment key={`${part.text}-${i}`}>
                  {i > 0 && <span className="ss-open-shape-op">+</span>}
                  <span className="ss-open-shape-part" data-radical={part.radical ? 'true' : 'false'}>
                    <b>{part.text}</b>
                    {part.name !== part.text && <i>{part.name}</i>}
                  </span>
                </Fragment>
              ))}
              <span className="ss-open-shape-op">=</span>
              <span className="ss-open-shape-ask">?</span>
            </span>
            <span className="ss-open-pic-tip" aria-hidden>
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
          className="ss-open-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
