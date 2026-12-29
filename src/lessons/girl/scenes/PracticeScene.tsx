import { useEffect, useRef } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import type { StageSceneProps } from '@/lessons/types'
import { Flower } from '../art/Flower'
import { Girl } from '../art/Girl'

/**
 * 练（女字包）：三道女主题的题换着花样巩固「女」字——
 * 听读音找字 → 看小女孩找字 → 看字形找字（撇点 + 撇 + 横 = ？）。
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

  // 进入“听读音”这道题时先轻响一声小铃铛，再读题目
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
    <div className="ss-girl-scene ss-girl-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-girl-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span
              key={i}
              className="ss-practice-slot ss-girl-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
            >
              <Flower detailed={false} />
            </span>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-girl-listen"
            aria-label="点一下，听读音再找「女」字"
            onClick={replayTask}
          >
            <span className="ss-girl-listen-flower" aria-hidden>
              <Flower color="#ff9ec4" />
            </span>
            <span className="ss-girl-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-girl-pic"
            aria-label="看图：可爱的小女孩，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-girl-pic-girl" aria-hidden>
              <Girl mood="happy" flowers={2} />
            </span>
            <span className="ss-girl-pic-sparkle" aria-hidden>
              <Flower color="#ffd27a" detailed={false} />
            </span>
            <span className="ss-girl-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-girl-shape"
            aria-label="看字形：撇点、撇、横，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-girl-shape-parts" aria-hidden>
              <span className="ss-girl-shape-part">
                <b>撇点</b>
                <i>一笔下来</i>
              </span>
              <span className="ss-girl-shape-op">+</span>
              <span className="ss-girl-shape-part">
                <b>撇</b>
                <i>向左下</i>
              </span>
              <span className="ss-girl-shape-op">+</span>
              <span className="ss-girl-shape-part" data-key="true">
                <b>横</b>
                <i>托住上面</i>
              </span>
              <span className="ss-girl-shape-op">=</span>
              <span className="ss-girl-shape-ask">?</span>
            </span>
            <span className="ss-girl-pic-tip" aria-hidden>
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
          className="ss-girl-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
