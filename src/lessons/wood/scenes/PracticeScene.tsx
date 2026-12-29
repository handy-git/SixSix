import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { LeafBud } from '../art/LeafBud'
import { Tree } from '../art/Tree'

/**
 * 练（木字包）：三道木主题的题换着花样巩固「木」字——
 * 听树叶声找字 → 看大树找字 → 看字形找字（横竖 + 撇捺 = ？）。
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

  // 进入“听树叶声”这道题时先轻敲一声，再读题目
  useEffect(() => {
    if (task?.kind !== 'listen') return
    sfx.unlock()
    sfx.play('tap')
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
      sfx.play('tap')
      if (replayTimer.current) window.clearTimeout(replayTimer.current)
      replayTimer.current = window.setTimeout(() => narrator.say(task.speech), 620)
      return
    }
    narrator.say(task.speech)
  }

  return (
    <div className="ss-wood-scene ss-wood-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-wood-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-wood-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Tree detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-wood-listen"
            aria-label="点一下，听树叶声再找「木」字"
            onClick={replayTask}
          >
            <span className="ss-wood-listen-bud" aria-hidden>
              <LeafBud />
            </span>
            <span className="ss-wood-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-wood-pic"
            aria-label="看图：大树，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-wood-pic-tree" aria-hidden>
              <Tree />
            </span>
            <span className="ss-wood-pic-sparkle" aria-hidden>
              <LeafBud />
            </span>
            <span className="ss-wood-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-wood-shape"
            aria-label="看字形：一横一竖，两边撇捺，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-wood-shape-parts" aria-hidden>
              <span className="ss-wood-shape-part">
                <b>横竖</b>
                <i>一横一竖</i>
              </span>
              <span className="ss-wood-shape-op">+</span>
              <span className="ss-wood-shape-part" data-key="true">
                <b>撇捺</b>
                <i>左右分开</i>
              </span>
              <span className="ss-wood-shape-op">=</span>
              <span className="ss-wood-shape-ask">?</span>
            </span>
            <span className="ss-wood-pic-tip" aria-hidden>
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
          className="ss-wood-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
