import { Fragment, useEffect, useRef, useState } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { HandPointer, ReplaySpeakerIcon, StarIcon } from '@/art/icons'
import type { WriteState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { HanziWriterCard } from '@/screens/stages/HanziWriterCard'
import { SparkleBurst } from '@/ui/SparkleBurst'

/** 写（水字包）：按住红点按笔顺描「水」的四笔：竖钩、横撇、撇、捺 */

export function WriteScene({ stage, lesson, driver }: StageSceneProps) {
  const writeStage = asStage<WriteState>(stage)
  const done = useStageValue(writeStage, (s) => s.done)
  const strokeIndex = useStageValue(writeStage, (s) => s.strokeIndex)
  const strokeCount = useStageValue(writeStage, (s) => s.strokeCount)
  const completed = useStageValue(writeStage, (s) => s.completed)
  const mistakes = useStageValue(writeStage, (s) => s.mistakes)
  const [shakeTick, setShakeTick] = useState(0)
  const prevMistakes = useRef(0)
  const shape = lesson.content.learn.shape
  const word = lesson.content.learn.words[0]?.text ?? lesson.content.char
  const strokeNames = lesson.content.write.strokeNames ?? []
  const currentStrokeName = strokeNames[Math.min(strokeIndex, Math.max(0, strokeCount - 1))]

  useEffect(() => {
    if (mistakes > prevMistakes.current) setShakeTick((tick) => tick + 1)
    prevMistakes.current = mistakes
  }, [mistakes])

  return (
    <div className="ss-water-scene ss-water-write">
      <div className="ss-write-wrap">
        <div className="ss-write-tab">
          <button
            type="button"
            className="ss-replay-btn ss-write-speaker"
            aria-label="听汉字读音"
            onClick={() => {
              sfx.unlock()
              narrator.say(lesson.content.write.speech ?? lesson.content.write.line)
            }}
          >
            <ReplaySpeakerIcon size={22} />
          </button>
          <span className="ss-write-tab-char">{lesson.content.char}</span>
          <span className="ss-write-tab-label">{word}的{lesson.content.char}</span>
          <span className="ss-write-meter">
            <span className="ss-write-count">
              {Math.min(completed, strokeCount)}/{strokeCount} 笔
            </span>
            <span className="ss-write-dots" aria-hidden>
              {Array.from({ length: strokeCount }, (_, i) => (
                <i key={i} data-done={i < completed ? 'true' : 'false'} />
              ))}
            </span>
            {!done && currentStrokeName && (
              <span className="ss-write-stroke-name">
                第 {Math.min(strokeIndex + 1, strokeCount)} 笔 · {currentStrokeName}
              </span>
            )}
          </span>
          {shape && (
            <span className="ss-write-shape" role="img" aria-label={`字形：${shape.tip}`}>
              {shape.parts.map((part, i) => (
                <Fragment key={`${part.text}-${i}`}>
                  {i > 0 && (
                    <i className="ss-write-shape-op" aria-hidden>
                      +
                    </i>
                  )}
                  <b data-radical={part.radical ? 'true' : 'false'} aria-hidden>
                    {part.text}
                  </b>
                </Fragment>
              ))}
            </span>
          )}
        </div>
        <div
          className="ss-write-card"
          data-done={done ? 'true' : 'false'}
          data-shake={shakeTick > 0 ? String(shakeTick % 2) : undefined}
        >
          <i className="ss-write-nail ss-write-nail--tl" aria-hidden />
          <i className="ss-write-nail ss-write-nail--tr" aria-hidden />
          <i className="ss-write-nail ss-write-nail--bl" aria-hidden />
          <i className="ss-write-nail ss-write-nail--br" aria-hidden />
          <HanziWriterCard lesson={lesson} stage={writeStage} driver={driver} />
          {!done && <HandPointer className="ss-write-hand" size={110} />}
          {completed > 0 && (
            <span className="ss-write-burst" aria-hidden>
              <SparkleBurst key={completed} playKey={completed} count={done ? 14 : 9} />
            </span>
          )}
          {done && (
            <span className="ss-write-stamp" aria-hidden>
              <StarIcon size={34} />
              <span>写出来啦</span>
            </span>
          )}
        </div>
        <button
          type="button"
          className="ss-write-hint"
          disabled={done}
          aria-label="看一遍笔顺"
          onClick={() => driver.dispatch({ type: 'hint' })}
        >
          <HandPointer size={32} />
          <span>看一遍</span>
        </button>
      </div>
      <Fox pose="look" className="ss-lesson-fox ss-write-fox" />
      <div className="ss-bubble ss-write-bubble">
        <p>{lesson.content.write.line}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {done
          ? `${lesson.content.char}写出来了`
          : `正在写第 ${strokeIndex + 1} 笔${currentStrokeName ? `：${currentStrokeName}` : ''}`}
      </span>
    </div>
  )
}
