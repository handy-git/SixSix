import { Fragment } from 'react'
import { sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { LearnState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { HanziDemo } from '@/screens/stages/HanziDemo'
import { Apple } from '../art/Apple'

/**
 * 认：讲解字形与字义。
 * 上半张卡看字形（部首着色的笔顺演示 + 艹 + 平 的拆解），
 * 下半张卡懂字义（苹果图片 + 词语 + 一句甜甜的解释）。
 */
export function LearnScene({ stage, lesson, driver }: StageSceneProps) {
  const learnStage = asStage<LearnState>(stage)
  const phase = useStageValue(learnStage, (s) => s.phase)
  const { char, pinyin, learn } = lesson.content
  const word = learn.words[0]?.text ?? char
  const canAdvance = phase === 'ready'
  const shape = learn.shape

  return (
    <>
      <div className="ss-card ss-learn-card" data-ready={canAdvance ? 'true' : 'false'}>
        <button
          type="button"
          className="ss-replay-btn ss-card-speaker"
          aria-label="再听一遍"
          onClick={() => {
            sfx.unlock()
            driver.replayVoice()
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>

        <button
          type="button"
          className="ss-learn-card-main"
          disabled={!canAdvance}
          aria-label={`认识汉字${char}，${pinyin}，${word}${shape ? `，${shape.tip}` : ''}${canAdvance ? '，点一下继续' : ''}`}
          onClick={() => driver.dispatch({ type: 'next' })}
        >
          <div className="ss-learn-pinyin">{pinyin}</div>
          <HanziDemo lesson={lesson} playing={phase !== 'assembling'} />

          {shape && (
            <div className="ss-learn-shape" aria-label={`字形：${shape.tip}`}>
              {shape.parts.map((part, index) => (
                <Fragment key={`${part.text}-${index}`}>
                  {index > 0 && (
                    <span className="ss-learn-shape-op" aria-hidden>
                      +
                    </span>
                  )}
                  <span className="ss-learn-part" data-radical={part.radical ? 'true' : 'false'} aria-hidden>
                    <b className="ss-learn-part-char">{part.text}</b>
                    {part.name !== part.text && <i className="ss-learn-part-name">{part.name}</i>}
                  </span>
                </Fragment>
              ))}
              <span className="ss-learn-shape-op" aria-hidden>
                =
              </span>
              <span className="ss-learn-shape-result" aria-hidden>
                {char}
              </span>
            </div>
          )}

          <div className="ss-learn-word-row">
            <Apple className="ss-learn-apple" detailed={false} />
            <span className="ss-learn-word">{word}</span>
          </div>
          {learn.meaning && <div className="ss-learn-meaning">{learn.meaning}</div>}

          {canAdvance && <span className="ss-learn-next">点一下继续</span>}
        </button>
      </div>

      <Fox pose="wave" className="ss-lesson-fox ss-learn-fox" />
      <div className="ss-bubble ss-learn-bubble">
        <p>{learn.line}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {phase === 'talking' ? `正在读：${word}` : phase === 'ready' ? `${learn.line}，点卡片继续` : ''}
      </span>
    </>
  )
}