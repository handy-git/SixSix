import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { CheckGlyph, HandPointer, MicGlyph, ReplaySpeakerIcon } from '@/art/icons'
import type { SpeakState } from '@/engine'
import type { SpeakLevelKind } from '@/content/types'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'

const LEVEL_LABEL: Record<SpeakLevelKind, string> = { char: '字', word: '词', sentence: '句' }
/** 点一下话筒后的模拟收音时长（毫秒） */
const LISTEN_MS = 3000

/**
 * 说（水字包）：水 → 喝水 → 乌鸦喝水
 * 中间只有一个话筒：点一下开始，显示动态收音特效，3 秒后自动判定通过并进入下一级。
 */
export function SpeakScene({ stage, lesson, driver }: StageSceneProps) {
  const speakStage = asStage<SpeakState>(stage)
  const level = useStageValue(speakStage, (s) => s.level)
  const phase = useStageValue(speakStage, (s) => s.phase)
  const matched = useStageValue(speakStage, (s) => s.matched)
  const { speak, char } = lesson.content
  const levels = speak.levels
  const current = levels[Math.min(level, levels.length - 1)] ?? levels[0]
  const target = current?.text ?? char
  const levelDone = phase === 'done'

  // 模拟收音状态：点一下话筒开始，3 秒后自动结束并判定成功
  const [listening, setListening] = useState(false)
  const timerRef = useRef<number | null>(null)
  const clearTimer = (): void => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  // 换级或离开时清掉还没结束的收音计时
  useEffect(() => {
    setListening(false)
    return clearTimer
  }, [level])

  // 通过一级就撒一次礼花
  const [partyTick, setPartyTick] = useState(0)
  const prevPass = useRef({ level, phase })
  useEffect(() => {
    const prev = prevPass.current
    const passed = level > prev.level || (phase === 'done' && prev.phase !== 'done')
    if (passed && matched) setPartyTick((tick) => tick + 1)
    prevPass.current = { level, phase }
  }, [level, phase, matched])

  const startListening = (): void => {
    if (levelDone || listening) return
    sfx.unlock()
    setListening(true)
    driver.dispatch({ type: 'speakStart' })
    clearTimer()
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      setListening(false)
      driver.dispatch({ type: 'speakResult', matched: true })
    }, LISTEN_MS)
  }

  const line = levelDone
    ? matched
      ? (speak.successLine ?? '读得真好！')
      : '三级都读完啦！'
    : listening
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
          role="group"
          aria-label="选择要读的字、词、句"
        >
          {levels.map((item, i) => {
            const state = i < level || (i === level && levelDone) ? 'done' : i === level ? 'current' : 'todo'
            return (
              <button
                type="button"
                key={`${item.kind}-${i}`}
                className="ss-speak-level"
                data-state={state}
                aria-pressed={i === level}
                aria-label={`${LEVEL_LABEL[item.kind]}：${item.text}${state === 'done' ? '，已读完' : state === 'current' ? '，正在读' : ''}`}
                onClick={() => {
                  sfx.unlock()
                  driver.dispatch({ type: 'speakSelect', level: i })
                }}
              >
                <b aria-hidden>{LEVEL_LABEL[item.kind]}</b>
                {state === 'done' && <CheckGlyph size={14} />}
              </button>
            )
          })}
        </div>

        {current?.pinyin && (
          <span className="ss-speak-pinyin" data-kind={current.kind}>
            {current.pinyin}
          </span>
        )}
        <div className="ss-speak-word" data-kind={current?.kind ?? 'char'}>
          {target}
        </div>
        <span className="ss-speak-waves" data-active={listening ? 'true' : 'false'} aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <div className="ss-speak-controls">
          {levelDone ? (
            <span className="ss-speak-pass" aria-hidden>
              <CheckGlyph size={50} />
            </span>
          ) : (
            <div className="ss-speak-mic-wrap">
              <button
                type="button"
                className="ss-orange-btn ss-speak-mic"
                data-listening={listening ? 'true' : 'false'}
                disabled={listening}
                aria-label={listening ? `正在听你读：${target}` : `点话筒读「${target}」`}
                onContextMenu={(event) => event.preventDefault()}
                onClick={() => startListening()}
              >
                <MicGlyph size={56} />
              </button>
              {!listening && <HandPointer className="ss-speak-mic-hint" size={44} />}
            </div>
          )}
        </div>

        {partyTick > 0 && (
          <span key={partyTick} className="ss-speak-confetti" aria-hidden>
            {Array.from({ length: 18 }, (_, i) => (
              <i key={i} style={{ '--confetti-i': i } as CSSProperties} />
            ))}
          </span>
        )}
      </div>

      <Fox pose={levelDone ? 'happy' : 'look'} className="ss-lesson-fox ss-speak-fox" />
      <div className="ss-bubble ss-learn-bubble ss-speak-bubble">
        <p>{line}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {levelDone
          ? `读完了：${target}`
          : listening
            ? `正在听你读「${target}」`
            : `点话筒读「${target}」`}
      </span>
    </div>
  )
}