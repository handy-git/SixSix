import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Carrot } from '../art/Carrot'

/**
 * 练（二字包）：三道胡萝卜主题的题换着花样巩固「二」字——
 * 听数两声找字 → 看盘里两根胡萝卜找字 → 看两横字形找字（短横 + 长横 = ？）。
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

  // 进入“听数两声”这道题时先响两声提示音，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('pop')
    const second = window.setTimeout(() => sfx.play('pop'), 320)
    return () => window.clearTimeout(second)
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
      window.setTimeout(() => sfx.play('pop'), 320)
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-two-scene ss-two-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-two-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-two-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Carrot detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-two-listen"
            aria-label="点一下，听两声提示再找「二」字"
            onClick={replayTask}
          >
            <span className="ss-two-listen-carrots" aria-hidden>
              <Carrot detailed={false} />
              <Carrot detailed={false} />
            </span>
            <span className="ss-two-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-two-pic"
            aria-label="看图：木盘里两根胡萝卜，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-two-pic-plate" aria-hidden>
              <Carrot detailed={false} />
              <Carrot detailed={false} />
            </span>
            <span className="ss-two-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-two-shape"
            aria-label="看字形：上面短横，下面长横，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-two-shape-parts" aria-hidden>
              <span className="ss-two-shape-part">
                <b>短横</b>
                <i>在上面</i>
              </span>
              <span className="ss-two-shape-op">+</span>
              <span className="ss-two-shape-part" data-key="true">
                <b>长横</b>
                <i>在下面</i>
              </span>
              <span className="ss-two-shape-op">=</span>
              <span className="ss-two-shape-ask">?</span>
            </span>
            <span className="ss-two-pic-tip" aria-hidden>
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
          className="ss-two-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
