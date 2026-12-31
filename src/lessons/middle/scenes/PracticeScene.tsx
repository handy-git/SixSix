import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { PracticeOptions } from '@/screens/stages/PracticeOptions'
import { ShapeHint } from '@/screens/stages/ShapeHint'
import type { StageSceneProps } from '@/lessons/types'
import { MiddleFrame } from '../art/MiddleFrame'
import { PalFriend } from '../art/PalFriend'

/**
 * 练（中字包）：三道「中」主题的题换着花样巩固「中」字——
 * 听音找字 → 看队伍正中间的小伙伴找字 → 看门框穿一竖的字形找字。
 */
export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const { char, learn, practice } = lesson.content
  const task = practice.tasks[Math.min(round, practice.tasks.length - 1)] ?? practice.tasks[0]
  const shape = learn.shape
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)

  const replayTask = (): void => {
    if (!task) return
    sfx.unlock()
    narrator.say(task.speech)
  }

  return (
    <div className="ss-middle-scene ss-middle-practice">
      <div className="ss-wood-banner ss-practice-banner">
        <span>{task?.line ?? ''}</span>
      </div>

      <div className="ss-card ss-practice-card ss-middle-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">
            第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题
          </span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <button
              type="button"
              key={i}
              className="ss-practice-slot ss-middle-practice-slot"
              data-filled={i < completed ? 'true' : 'false'}
              data-current={i === round && phase !== 'done' ? 'true' : 'false'}
              aria-pressed={i === round}
              aria-label={`第 ${i + 1} 题${i === round && phase !== 'done' ? '，当前' : i < completed ? '，已完成' : ''}`}
              onClick={() => {
                sfx.unlock()
                driver.dispatch({ type: 'practiceSelect', round: i })
              }}
            >
              <MiddleFrame detailed={false} />
            </button>
          ))}
        </div>

        {task?.kind === 'listen' && (
          <button
            type="button"
            className="ss-middle-listen"
            aria-label="点一下，听题目找「中」字"
            onClick={replayTask}
          >
            <span className="ss-middle-listen-frame" aria-hidden>
              <MiddleFrame />
            </span>
            <span className="ss-middle-listen-rings" aria-hidden>
              <i />
              <i />
            </span>
          </button>
        )}

        {task?.kind === 'picture' && (
          <button
            type="button"
            className="ss-middle-pic"
            aria-label="看图：站在正中间的小伙伴，点一下听题目"
            onClick={replayTask}
          >
            <span className="ss-middle-pic-row" aria-hidden>
              <span className="ss-middle-pic-pal">
                <PalFriend kind="rabbit" detailed={false} />
              </span>
              <span className="ss-middle-pic-pal ss-middle-pic-pal--center">
                <span className="ss-middle-pic-pal-ring" />
                <PalFriend kind="bear" detailed={false} />
              </span>
              <span className="ss-middle-pic-pal">
                <PalFriend kind="chick" detailed={false} />
              </span>
            </span>
            <span className="ss-middle-pic-tip" aria-hidden>
              <ReplaySpeakerIcon size={18} />
            </span>
          </button>
        )}

        {task?.kind === 'shape' && (
          <button
            type="button"
            className="ss-middle-shape"
            aria-label={`看字形：${shape?.tip ?? '门框穿一竖'}，点一下听题目`}
            onClick={replayTask}
          >
            <ShapeHint lesson={lesson} />
            <span className="ss-middle-pic-tip" aria-hidden>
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
          className="ss-middle-options"
        />
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </div>
  )
}
