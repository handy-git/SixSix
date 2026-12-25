import { narrator, sfx } from '@/audio'
import { HandPointer, SpeakerIcon } from '@/art/icons'
import type { WriteState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { HanziWriterCard } from '@/screens/stages/HanziWriterCard'

export function WriteScene({ stage, lesson, driver }: StageSceneProps) {
  const writeStage = asStage<WriteState>(stage)
  const done = useStageValue(writeStage, (s) => s.done)
  const strokeIndex = useStageValue(writeStage, (s) => s.strokeIndex)

  return (
    <>
      <div className="ss-write-wrap">
        <div className="ss-write-tab">
          <button
            type="button"
            className="ss-orange-btn ss-write-speaker"
            aria-label="听汉字读音"
            onClick={() => {
              sfx.unlock()
              narrator.say(lesson.content.char)
            }}
          >
            <SpeakerIcon size={34} />
          </button>
          <span className="ss-write-tab-char">{lesson.content.char}</span>
        </div>
        <div className="ss-write-card">
          <HanziWriterCard lesson={lesson} stage={writeStage} driver={driver} />
          <HandPointer className="ss-write-hand" size={110} />
        </div>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {done ? `${lesson.content.char}写出来了` : `正在写第 ${strokeIndex + 1} 笔`}
      </span>
    </>
  )
}
