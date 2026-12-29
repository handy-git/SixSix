import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Kite } from '../art/Kite'
import { Sky } from '../art/Sky'

/**
 * 练（天字包）：三道天空主题的题换着花样巩固「天」字——
 * 听风声找字 → 看蓝天白云找字 → 看字形找字（二 + 人 = ？）。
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

  // 进入“听风声”这道题时先轻响一声，再读题目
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
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 520)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-sky-scene ss-sky-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-sky-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-sky-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Kite color="#ff8a5c" />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-sky-listen"
            aria-label="点一下，听风声再找「天」字"
            onClick={replayTask}
          >
            <span className="ss-sky-listen-cloud" aria-hidden>
              <span className="ss-sky-listen-puff" />
              <span className="ss-sky-listen-puff" />
              <span className="ss-sky-listen-puff" />
            </span>
            <span className="ss-sky-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-sky-pic"
            aria-label="看图：蓝蓝的天空，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-sky-pic-panel" aria-hidden>
              <Sky detailed />
            </span>
            <span className="ss-sky-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-sky-shape"
            aria-label="看字形：上面两横，下面是人字，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-sky-shape-parts" aria-hidden>
              <span className="ss-sky-shape-part">
                <b>二</b>
                <i>两横</i>
              </span>
              <span className="ss-sky-shape-op">+</span>
              <span className="ss-sky-shape-part" data-key="true">
                <b>人</b>
                <i>人字</i>
              </span>
              <span className="ss-sky-shape-op">=</span>
              <span className="ss-sky-shape-ask">?</span>
            </span>
            <span className="ss-sky-pic-tip" aria-hidden>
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
          className="ss-sky-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
