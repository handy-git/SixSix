import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Frog } from '../art/Frog'
import { RiceField } from '../art/RiceField'

/**
 * 练（田字包）：三道稻田主题的题换着花样巩固「田」字——
 * 听青蛙叫找字 → 看稻田找字 → 看字形找字（大口框 + 十字 = ？）。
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

  // 进入“听青蛙叫”这道题时先出一声轻响，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('pop')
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
      sfx.play('pop')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-field-scene ss-field-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-field-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-field-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <RiceField detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-field-listen"
            aria-label="点一下，听青蛙叫再找「田」字"
            onClick={replayTask}
          >
            <span className="ss-field-listen-frog" aria-hidden>
              <Frog pose="happy" />
            </span>
            <span className="ss-field-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-field-pic"
            aria-label="看图：绿油油的稻田，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-field-pic-field" aria-hidden>
              <RiceField />
            </span>
            <span className="ss-field-pic-sparkle" aria-hidden>
              <RiceField detailed={false} />
            </span>
            <span className="ss-field-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-field-shape"
            aria-label="看字形：大口框加一横一竖，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-field-shape-parts" aria-hidden>
              <span className="ss-field-shape-part">
                <b>囗</b>
                <i>大口框</i>
              </span>
              <span className="ss-field-shape-op">+</span>
              <span className="ss-field-shape-part" data-key="true">
                <b>十</b>
                <i>一横一竖</i>
              </span>
              <span className="ss-field-shape-op">=</span>
              <span className="ss-field-shape-ask">?</span>
            </span>
            <span className="ss-field-pic-tip" aria-hidden>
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
          className="ss-field-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
