import { sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { SpeakerIcon } from '@/art/icons'
import type { LearnState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { HanziDemo } from '@/screens/stages/HanziDemo'
import { Apple } from '../art/Apple'

export function LearnScene({ stage, lesson, driver }: StageSceneProps) {
  const learnStage = asStage<LearnState>(stage)
  const phase = useStageValue(learnStage, (s) => s.phase)
  const word = lesson.content.learn.words[0]?.text ?? lesson.content.char
  const canAdvance = phase === 'ready'

  return (
    <>
      <div
        className="ss-card ss-learn-card"
        data-ready={canAdvance ? 'true' : 'false'}
        role="button"
        tabIndex={0}
        aria-label={`认识汉字${lesson.content.char}，${lesson.content.pinyin}，${word}${canAdvance ? '，点一下继续' : ''}`}
        onClick={() => {
          if (canAdvance) driver.dispatch({ type: 'next' })
        }}
        onKeyDown={(e) => {
          if (canAdvance && (e.key === 'Enter' || e.key === ' ')) driver.dispatch({ type: 'next' })
        }}
      >
        <button
          type="button"
          className="ss-orange-btn ss-card-speaker"
          aria-label="听一听"
          onClick={(e) => {
            e.stopPropagation()
            sfx.unlock()
            driver.replayVoice()
          }}
        >
          <SpeakerIcon size={40} />
        </button>

        <div className="ss-learn-pinyin">{lesson.content.pinyin}</div>
        <HanziDemo lesson={lesson} playing={phase !== 'assembling'} />

        <div className="ss-learn-word-row">
          <Apple className="ss-learn-apple" detailed={false} />
          <span className="ss-learn-word">{word}</span>
        </div>

        {canAdvance && <span className="ss-learn-next">点一下继续</span>}
      </div>

      <Fox pose="wave" className="ss-lesson-fox ss-learn-fox" />
      <div className="ss-bubble ss-learn-bubble">
        <p>{lesson.content.learn.line}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {phase === 'talking' ? `正在读：${word}` : phase === 'ready' ? `${lesson.content.learn.line}，点卡片继续` : ''}
      </span>
    </>
  )
}
