import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import { Chest } from '../art/Chest'
import { Star } from '../art/Treasures'

/**
 * 练（有字包）：三道有主题的题换着花样巩固「有」字——
 * 听音找字 → 看宝箱找字 → 看字形找字（横撇头 + 月字底 = ？）。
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
    if (task.kind === 'listen') {
      sfx.play('pop')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-have-scene ss-have-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-have-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-have-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Star detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-have-listen"
            aria-label="点一下，听读音再找「有」字"
            onClick={replayTask}
          >
            <span className="ss-have-listen-star" aria-hidden>
              <Star />
            </span>
            <span className="ss-have-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-have-pic"
            aria-label="看图：宝箱里的小宝贝，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-have-pic-chest" aria-hidden>
              <Chest open detailed={false} />
            </span>
            <span className="ss-have-pic-sparkle" aria-hidden>
              <Star detailed={false} />
            </span>
            <span className="ss-have-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-have-shape"
            aria-label="看字形：横撇头加月字底，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-have-shape-parts" aria-hidden>
              <span className="ss-have-shape-part">
                <b>𠂇</b>
                <i>横撇头</i>
              </span>
              <span className="ss-have-shape-op">+</span>
              <span className="ss-have-shape-part" data-key="true">
                <b>月</b>
                <i>月字底</i>
              </span>
              <span className="ss-have-shape-op">=</span>
              <span className="ss-have-shape-ask">?</span>
            </span>
            <span className="ss-have-pic-tip" aria-hidden>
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
          className="ss-have-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
