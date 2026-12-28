import { useEffect, useState } from 'react'
import { narrator, sfx } from '@/audio'
import { listenForCharacter, supportsSpeechRecognition } from '@/audio/recognizer'
import { Fox } from '@/art/Fox'
import { CheckGlyph, MicGlyph, ReplaySpeakerIcon } from '@/art/icons'
import type { SpeakState } from '@/engine'
import type { SpeakLevelKind } from '@/content/types'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { WaterDrop } from '../art/WaterDrop'

const LEVEL_LABEL: Record<SpeakLevelKind, string> = { char: '字', word: '词', sentence: '句' }

/**
 * 说（水字包）：水 → 喝水 → 乌鸦喝水，从单字延伸到词语和短句。
 * 三级台阶「字 → 词 → 句」一级一级读，每级都可以用话筒读或用「我读好了」兜底。
 */
export function SpeakScene({ stage, lesson, driver }: StageSceneProps) {
  const speakStage = asStage<SpeakState>(stage)
  const level = useStageValue(speakStage, (s) => s.level)
  const phase = useStageValue(speakStage, (s) => s.phase)
  const matched = useStageValue(speakStage, (s) => s.matched)
  const [supported] = useState(() => supportsSpeechRecognition())
  const [feedback, setFeedback] = useState<{ kind: 'heard' | 'error'; text: string } | null>(null)
  const { speak, char } = lesson.content
  const levels = speak.levels
  const current = levels[Math.min(level, levels.length - 1)] ?? levels[0]
  const target = current?.text ?? char
  const acceptKey = current?.accept?.join('|') ?? ''
  const levelDone = phase === 'done'

  useEffect(() => {
    if (phase !== 'listening') return
    setFeedback(null)
    const targets = current?.accept ? [target, ...current.accept] : [target]
    return listenForCharacter(targets, (outcome) => {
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
  }, [driver, phase, target, acceptKey, current])

  // 换到下一级时清掉上一级的识别反馈
  useEffect(() => {
    setFeedback(null)
  }, [level])

  const start = (): void => {
    setFeedback(null)
    sfx.unlock()
    driver.dispatch({ type: 'speakStart' })
  }
  const fallback = (): void => {
    setFeedback(null)
    driver.dispatch({ type: 'speakFallback' })
  }

  const line = levelDone
    ? matched
      ? (speak.successLine ?? '读得真好！')
      : '三级都读完啦！'
    : phase === 'listening'
      ? `正在听你读「${target}」`
      : (current?.line ?? '')

  return (
    <div className="ss-water-scene ss-water-speak">
      <div className="ss-card ss-speak-card" data-kind={current?.kind ?? 'char'} data-done={levelDone ? 'true' : 'false'}>
        <button
          type="button"
          className="ss-replay-btn ss-card-speaker"
          aria-label="再听一遍"
          onClick={() => {
            sfx.unlock()
            narrator.say(target)
          }}
        >
          <ReplaySpeakerIcon size={22} />
        </button>

        <div
          className="ss-speak-levels"
          role="list"
          aria-label={`朗读进度：第 ${Math.min(level + 1, levels.length)} 级，共 ${levels.length} 级`}
        >
          {levels.map((item, i) => {
            const state =
              i < level || (i === level && levelDone) ? 'done' : i === level ? 'current' : 'todo'
            return (
              <span
                key={`${item.kind}-${i}`}
                className="ss-speak-level"
                data-state={state}
                role="listitem"
                aria-current={state === 'current' ? 'step' : undefined}
                aria-label={`${LEVEL_LABEL[item.kind]}：${item.text}${state === 'done' ? '，已读完' : state === 'current' ? '，正在读' : ''}`}
              >
                <b aria-hidden>{LEVEL_LABEL[item.kind]}</b>
                {state === 'done' && <CheckGlyph size={14} />}
              </span>
            )
          })}
        </div>

        {current?.pinyin && <span className="ss-speak-pinyin">{current.pinyin}</span>}
        <div className="ss-speak-word" data-kind={current?.kind ?? 'char'}>
          {target}
        </div>
        {current?.kind !== 'sentence' && <WaterDrop className="ss-water-speak-drop" />}
        <span className="ss-speak-waves" data-active={phase === 'listening' ? 'true' : 'false'} aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <div className="ss-speak-controls">
          {supported && !levelDone && (
            <button
              type="button"
              className="ss-orange-btn ss-speak-mic"
              data-listening={phase === 'listening' ? 'true' : 'false'}
              disabled={phase === 'listening'}
              aria-label={phase === 'listening' ? '正在听你读' : `开始读：${target}`}
              onClick={start}
            >
              <MicGlyph size={40} />
            </button>
          )}
          {!levelDone && (
            <button type="button" className="ss-pill-btn ss-speak-fallback" onClick={fallback}>
              我读好了
            </button>
          )}
          {levelDone && (
            <span className="ss-speak-done">{matched ? '语音识别通过' : '读给自己听也很棒！'}</span>
          )}
        </div>
        <div className="ss-speak-note">
          {!levelDone && feedback && (
            <span className="ss-speak-feedback" data-kind={feedback.kind} role="status">
              {feedback.text}
            </span>
          )}
          {!feedback && phase === 'prompt' && (
            <span className="ss-speak-tip">
              {supported ? '点橙色话筒读一读，读完会自动判断' : '先听一遍，再跟着读；点“我读好了”也可以继续'}
            </span>
          )}
        </div>
      </div>

      <Fox pose={levelDone ? 'happy' : 'look'} className="ss-lesson-fox ss-speak-fox" />
      <div className="ss-bubble ss-learn-bubble ss-speak-bubble">
        <p>{line}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {levelDone ? `读完了：${target}` : `第 ${level + 1} 级：${target}`}
      </span>
    </div>
  )
}
