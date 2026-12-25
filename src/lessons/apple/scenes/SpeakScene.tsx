import { useEffect, useState } from 'react'
import { narrator, sfx } from '@/audio'
import { listenForCharacter, supportsSpeechRecognition } from '@/audio/recognizer'
import { Fox } from '@/art/Fox'
import { MicGlyph, SpeakerIcon } from '@/art/icons'
import type { SpeakState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { Apple } from '../art/Apple'

export function SpeakScene({ stage, lesson, driver }: StageSceneProps) {
  const speakStage = asStage<SpeakState>(stage)
  const phase = useStageValue(speakStage, (s) => s.phase)
  const matched = useStageValue(speakStage, (s) => s.matched)
  const [supported] = useState(() => supportsSpeechRecognition())
  const [feedback, setFeedback] = useState<{ kind: 'heard' | 'error'; text: string } | null>(null)
  const target = lesson.content.speak.speech

  useEffect(() => {
    if (phase !== 'listening') return
    setFeedback(null)
    return listenForCharacter(target, (outcome) => {
      if (outcome.matched) {
        setFeedback({ kind: 'heard', text: outcome.transcript ? `听到“${outcome.transcript}”` : '听清楚了' })
      } else {
        const text =
          outcome.error === 'not-allowed'
            ? '麦克风没有开启，可以再试一次，或点“我读好了”'
            : outcome.error === 'unsupported'
              ? '这个浏览器暂时不能听声音，点“我读好了”也可以继续'
              : outcome.error === 'no-speech'
                ? '没有听到声音，可以再读一次，或点“我读好了”'
                : outcome.transcript
                  ? `听到“${outcome.transcript}”，再读一次「${target}」试试`
                  : '没有听清，再读一次或点“我读好了”'
        setFeedback({ kind: 'error', text })
      }
      driver.dispatch({ type: 'speakResult', matched: outcome.matched, transcript: outcome.transcript || undefined })
    })
  }, [driver, phase, target])

  const start = (): void => {
    setFeedback(null)
    sfx.unlock()
    driver.dispatch({ type: 'speakStart' })
  }
  const fallback = (): void => {
    setFeedback(null)
    driver.dispatch({ type: 'speakFallback' })
  }

  const line =
    phase === 'done'
      ? matched
        ? (lesson.content.speak.successLine ?? '读得真好！')
        : '读给自己听也很棒！'
      : phase === 'listening'
        ? `正在听你读「${target}」`
        : lesson.content.speak.line
  const pinyin = lesson.content.speak.pinyin ?? lesson.content.pinyin

  return (
    <>
      <div className="ss-card ss-speak-card">
        <button
          type="button"
          className="ss-orange-btn ss-card-speaker"
          aria-label="再听一遍"
          onClick={() => {
            sfx.unlock()
            narrator.say(target)
          }}
        >
          <SpeakerIcon size={40} />
        </button>
        <span className="ss-speak-pinyin">{pinyin}</span>
        <div className="ss-speak-word">{target}</div>
        <Apple className="ss-speak-apple" />
        <span className="ss-speak-waves" data-active={phase === 'listening' ? 'true' : 'false'} aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <div className="ss-speak-controls">
          {supported && phase !== 'done' && (
            <button
              type="button"
              className="ss-orange-btn ss-speak-mic"
              data-listening={phase === 'listening' ? 'true' : 'false'}
              disabled={phase === 'listening'}
              aria-label={phase === 'listening' ? '正在听你读' : '开始读'}
              onClick={start}
            >
              <MicGlyph size={40} />
            </button>
          )}
          {phase !== 'done' && (
            <button type="button" className="ss-pill-btn ss-speak-fallback" onClick={fallback}>
              我读好了
            </button>
          )}
          {phase === 'done' && (
            <span className="ss-speak-done">{matched ? '语音识别通过' : '读给自己听也很棒！'}</span>
          )}
        </div>
        <div className="ss-speak-note">
          {phase !== 'done' && feedback && (
            <span className="ss-speak-feedback" data-kind={feedback.kind} role="status">
              {feedback.text}
            </span>
          )}
          {!feedback && phase === 'prompt' && (
            <span className="ss-speak-tip">
              {supported ? '点橙色话筒开始，读完会自动判断' : '先听一遍，再跟着读；点“我读好了”也可以继续'}
            </span>
          )}
        </div>
      </div>

      <Fox pose="look" className="ss-lesson-fox ss-speak-fox" />
      <div className="ss-bubble ss-learn-bubble ss-speak-bubble">
        <p>{line}</p>
      </div>
    </>
  )
}
