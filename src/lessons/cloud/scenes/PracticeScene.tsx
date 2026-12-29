import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Cloud } from '../art/Cloud'
import { PlayCloud } from '../art/PlayCloud'

/**
 * 练（云字包）：三道云朵主题的题换着花样巩固「云」字——
 * 听白云声找字 → 看天上白云找字 → 看字形找字（二 + 厶 = ？）。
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

  // 进入“听白云声”这道题时先轻响一声，再读题目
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
    <div className="ss-cloud-scene ss-cloud-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-cloud-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-cloud-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <PlayCloud color="#ffffff" />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-cloud-listen"
            aria-label="点一下，听白云再找「云」字"
            onClick={replayTask}
          >
            <span className="ss-cloud-listen-cloud" aria-hidden>
              <PlayCloud color="#ffffff" />
            </span>
            <span className="ss-cloud-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-cloud-pic"
            aria-label="看图：蓝蓝的天上飘着白云，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-cloud-pic-panel" aria-hidden>
              <Cloud detailed />
            </span>
            <span className="ss-cloud-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-cloud-shape"
            aria-label="看字形：上面两横，下面撇折加点，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-cloud-shape-parts" aria-hidden>
              <span className="ss-cloud-shape-part">
                <b>二</b>
                <i>两横</i>
              </span>
              <span className="ss-cloud-shape-op">+</span>
              <span className="ss-cloud-shape-part" data-key="true">
                <b>厶</b>
                <i>撇折加点</i>
              </span>
              <span className="ss-cloud-shape-op">=</span>
              <span className="ss-cloud-shape-ask">?</span>
            </span>
            <span className="ss-cloud-pic-tip" aria-hidden>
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
          className="ss-cloud-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
