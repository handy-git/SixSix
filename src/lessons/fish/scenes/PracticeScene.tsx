import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Fish } from '../art/Fish'

/**
 * 练（鱼字包）：三道鱼主题的题换着花样巩固「鱼」字——
 * 听吐泡泡声找字 → 看池塘里的小鱼找字 → 看字形找字（刀字头 + 田 + 一横 = ？）。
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

  // 进入“听吐泡泡声”这道题时先真的吐一个泡泡，再读题目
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
    <div className="ss-fish-scene ss-fish-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-fish-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-fish-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Fish detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-fish-listen"
            aria-label="点一下，听小鱼吐泡泡声再找「鱼」字"
            onClick={replayTask}
          >
            <span className="ss-fish-listen-fish" aria-hidden>
              <Fish />
            </span>
            <span className="ss-fish-listen-bubbles" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-fish-pic"
            aria-label="看图：池塘里的小鱼，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-fish-pic-fish" aria-hidden>
              <Fish />
            </span>
            <span className="ss-fish-pic-sparkle" aria-hidden>
              <Fish detailed={false} />
            </span>
            <span className="ss-fish-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-fish-shape"
            aria-label="看字形：刀字头加田加一横，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-fish-shape-parts" aria-hidden>
              <span className="ss-fish-shape-part" data-key="true">
                <b>⺈</b>
                <i>刀字头</i>
              </span>
              <span className="ss-fish-shape-op">+</span>
              <span className="ss-fish-shape-part">
                <b>田</b>
                <i>中间田</i>
              </span>
              <span className="ss-fish-shape-op">+</span>
              <span className="ss-fish-shape-part">
                <b>一</b>
                <i>下面横</i>
              </span>
              <span className="ss-fish-shape-op">=</span>
              <span className="ss-fish-shape-ask">?</span>
            </span>
            <span className="ss-fish-pic-tip" aria-hidden>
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
          className="ss-fish-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
