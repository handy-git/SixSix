import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { CheckGlyph, SpeakerIcon } from '@/art/icons'
import type { PracticeState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { Apple } from '../art/Apple'

export function PracticeScene({ stage, lesson, driver }: StageSceneProps) {
  const practiceStage = asStage<PracticeState>(stage)
  const options = useStageValue(practiceStage, (s) => s.options)
  const round = useStageValue(practiceStage, (s) => s.round)
  const totalRounds = useStageValue(practiceStage, (s) => s.totalRounds)
  const phase = useStageValue(practiceStage, (s) => s.phase)
  const wrongIndex = useStageValue(practiceStage, (s) => s.wrongIndex)
  const word = lesson.content.learn.words[0]?.text ?? lesson.content.char
  const completed = phase === 'done' ? totalRounds : round + (phase === 'correct' ? 1 : 0)

  return (
    <>
      <div className="ss-wood-banner ss-practice-banner">
        <span>{lesson.content.practice.line}</span>
      </div>

      <div className="ss-card ss-practice-card">
        <div className="ss-practice-progress" aria-label={`已完成 ${completed} 题，共 ${totalRounds} 题`}>
          <span className="ss-practice-progress-label">第 {Math.min(round + 1, totalRounds)}/{totalRounds} 题</span>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span key={i} className="ss-practice-slot" data-filled={i < completed ? 'true' : 'false'}>
              <Apple detailed={false} />
            </span>
          ))}
        </div>

        <button
          type="button"
          className="ss-practice-pic"
          aria-label={`听一听${word}`}
          onClick={() => {
            sfx.unlock()
            narrator.say(word)
          }}
        >
          <Apple />
          <span className="ss-practice-pic-tip" aria-hidden>
            <SpeakerIcon size={22} />
          </span>
        </button>
        <div className="ss-practice-options" role="group" aria-label={`第 ${round + 1} 题，选择汉字`}>
          {options.map((charName, i) => {
            const isTarget = charName === lesson.content.char
            const state =
              phase === 'correct' && isTarget ? 'correct' : phase === 'asking' && wrongIndex === i ? 'wrong' : 'idle'
            return (
              <button
                key={`${round}-${i}-${charName}`}
                type="button"
                className="ss-option-btn"
                data-state={state}
                disabled={phase !== 'asking'}
                aria-label={`选项：${charName}${state === 'correct' ? '，答对了' : ''}`}
                onClick={() => driver.dispatch({ type: 'choose', index: i })}
              >
                <span className="ss-option-char">{charName}</span>
                {state === 'correct' && (
                  <span className="ss-option-stamp" aria-hidden>
                    <CheckGlyph size={30} />
                    <b>对啦</b>
                  </span>
                )}
              </button>
            )
          })}
        </div>
        {wrongIndex !== null && (
          <div className="ss-practice-feedback" role="status">
            <span aria-hidden>↻</span>
            再看看
          </div>
        )}
      </div>

      <Fox pose={phase === 'correct' ? 'happy' : 'look'} className="ss-lesson-fox ss-practice-fox" />
    </>
  )
}
