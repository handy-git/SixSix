import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { narrator, sfx } from '@/audio'
import { isSpeechUnavailable, listenForCharacter, supportsSpeechRecognition, type ListenHandle } from '@/audio/recognizer'
import { Fox } from '@/art/Fox'
import { CheckGlyph, HandPointer, MicGlyph, ReplaySpeakerIcon } from '@/art/icons'
import type { SpeakState } from '@/engine'
import type { SpeakLevelKind } from '@/content/types'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'

const LEVEL_LABEL: Record<SpeakLevelKind, string> = { char: '字', word: '词', sentence: '句' }

/**
 * 说（水字包）：水 → 喝水 → 乌鸦喝水
 * 中间只有一个话筒，和输入法语音输入一样：按住说话、松手就完成判定。
 * 匹配成功撒礼花；没匹配上抖一下重新读；不显示文字副标题，也没有「我读好了」按钮。
 * 浏览器不支持语音识别时，按住松手也直接过这一级，不让孩子卡住。
 */
export function SpeakScene({ stage, lesson, driver }: StageSceneProps) {
  const speakStage = asStage<SpeakState>(stage)
  const level = useStageValue(speakStage, (s) => s.level)
  const phase = useStageValue(speakStage, (s) => s.phase)
  const matched = useStageValue(speakStage, (s) => s.matched)
  const wrongTick = useStageValue(speakStage, (s) => s.wrongTick)
  const [supported] = useState(() => supportsSpeechRecognition())
  const { speak, char } = lesson.content
  const levels = speak.levels
  const current = levels[Math.min(level, levels.length - 1)] ?? levels[0]
  const target = current?.text ?? char
  const levelDone = phase === 'done'

  // 通过一级（语音匹配成功）就撒一次礼花
  const [partyTick, setPartyTick] = useState(0)
  const prevPass = useRef({ level, phase })
  useEffect(() => {
    const prev = prevPass.current
    const passed = level > prev.level || (phase === 'done' && prev.phase !== 'done')
    if (passed && matched) setPartyTick((tick) => tick + 1)
    prevPass.current = { level, phase }
  }, [level, phase, matched])

  // 没匹配上：抖一下提示再读
  const [shakeTick, setShakeTick] = useState(0)
  const prevWrong = useRef(wrongTick)
  useEffect(() => {
    if (wrongTick > prevWrong.current) setShakeTick((tick) => tick + 1)
    prevWrong.current = wrongTick
  }, [wrongTick])

  const micRef = useRef<HTMLButtonElement>(null)
  const handleRef = useRef<ListenHandle | null>(null)
  const pressedRef = useRef(false)
  const settledRef = useRef(false)
  const pendingRef = useRef<{ matched: boolean; transcript?: string; error?: string } | null>(null)
  const lastTouchAt = useRef(0)
  // 本地按住状态：直接驱动话筒的按下效果，按住期间识别提前结束也不会让效果中断
  const [holding, setHolding] = useState(false)
  // 没匹配上 / 取消后，把这次识别到的字显示在狐狸气泡里，方便看孩子读成了什么
  const [heard, setHeard] = useState('')
  // 没听清或语音服务不可用时，狐狸气泡里的提示语
  const [notice, setNotice] = useState('')
  const talk = useRef({ begin: () => undefined, end: () => undefined, cancel: () => undefined })

  const dispatchResult = (result: { matched: boolean; transcript?: string; error?: string } | null): void => {
    if (settledRef.current) return
    settledRef.current = true
    pendingRef.current = null
    if (result === null) {
      // 浏览器没有语音识别：按住松手直接算读完这一级
      setHeard('')
      setNotice('')
      driver.dispatch({ type: 'speakFallback' })
      return
    }
    const transcript = result.transcript?.trim() ?? ''
    if (result.error) console.warn('[speak] speech recognition error:', result.error)
    if (isSpeechUnavailable(result.error)) {
      // 网络、权限、麦克风等不可用：提示一句后直接放行，不让孩子卡在这一步
      setHeard(transcript)
      setNotice(
        result.error === 'not-allowed' || result.error === 'audio-capture'
          ? '麦克风没打开，先往下读吧'
          : '这里听不到声音，先往下读吧',
      )
      driver.dispatch({ type: 'speakFallback' })
      return
    }
    setHeard(result.matched ? '' : transcript)
    setNotice(result.matched || transcript ? '' : '没听清，再读一次')
    driver.dispatch({ type: 'speakResult', matched: result.matched, transcript: transcript || undefined })
  }

  const submitPending = (fallback = false): void => {
    if (settledRef.current) return
    if (fallback) {
      dispatchResult(null)
      return
    }
    dispatchResult(pendingRef.current ?? { matched: false })
  }

  talk.current = {
    begin: () => {
      if (levelDone || pressedRef.current) return
      pressedRef.current = true
      settledRef.current = false
      pendingRef.current = null
      setHolding(true)
      setHeard('')
      setNotice('')
      sfx.unlock()
      driver.dispatch({ type: 'speakStart' })
      if (!supported) return
      const targets = current?.accept ? [target, ...current.accept] : [target]
      handleRef.current = listenForCharacter(
        targets,
        (outcome) => {
          // 识别可能比松手更早结束（桌面浏览器很常见）：先记下结果，等松手再统一判定
          pendingRef.current = {
            matched: outcome.matched,
            transcript: outcome.transcript || undefined,
            error: outcome.error,
          }
          handleRef.current = null
          if (!pressedRef.current) submitPending()
        },
        { hold: true },
      )
    },
    end: () => {
      if (!pressedRef.current) return
      pressedRef.current = false
      setHolding(false)
      if (!supported) {
        submitPending(true)
        return
      }
      if (pendingRef.current) {
        submitPending()
        return
      }
      handleRef.current?.stop()
    },
    cancel: () => {
      if (!pressedRef.current) return
      pressedRef.current = false
      setHolding(false)
      const handle = handleRef.current
      handleRef.current = null
      handle?.cancel()
      // 取消时如果已经识别出一部分字，也显示在狐狸气泡里
      const transcript = pendingRef.current?.transcript?.trim() ?? ''
      pendingRef.current = null
      if (!settledRef.current) {
        settledRef.current = true
        setHeard(transcript)
        driver.dispatch({ type: 'speakResult', matched: false, transcript: transcript || undefined })
      }
    },
  }

  // 换级或离开时把上一次没结束的识别清掉
  useEffect(() => {
    return () => {
      handleRef.current?.cancel()
      handleRef.current = null
      pressedRef.current = false
      settledRef.current = false
      pendingRef.current = null
      setHolding(false)
      setHeard('')
    }
  }, [level])

  // 按住说话：原生 touch + mouse（iPad / Safari 最稳），松手即完成
  useEffect(() => {
    const btn = micRef.current
    if (!btn || levelDone) return
    const onTouchStart = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (event.touches.length !== 1) return
      if (event.cancelable) event.preventDefault()
      talk.current.begin()
    }
    const onTouchEnd = (event: TouchEvent): void => {
      lastTouchAt.current = Date.now()
      if (event.cancelable) event.preventDefault()
      talk.current.end()
    }
    const onTouchCancel = (): void => {
      lastTouchAt.current = Date.now()
      talk.current.cancel()
    }
    const onMouseDown = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt.current < 800 || event.button !== 0) return
      event.preventDefault()
      talk.current.begin()
    }
    btn.addEventListener('touchstart', onTouchStart, { passive: false })
    btn.addEventListener('touchend', onTouchEnd)
    btn.addEventListener('touchcancel', onTouchCancel)
    btn.addEventListener('mousedown', onMouseDown)
    return () => {
      btn.removeEventListener('touchstart', onTouchStart)
      btn.removeEventListener('touchend', onTouchEnd)
      btn.removeEventListener('touchcancel', onTouchCancel)
      btn.removeEventListener('mousedown', onMouseDown)
    }
  }, [levelDone])

  // 鼠标在按钮外面松开也算松手；窗口失焦就取消本次按住
  useEffect(() => {
    const onMouseUp = (): void => talk.current.end()
    const onBlur = (): void => talk.current.cancel()
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [])

  const line = levelDone
    ? matched
      ? (speak.successLine ?? '读得真好！')
      : '三级都读完啦！'
    : holding
      ? `正在听你读「${target}」`
      : notice
        ? notice
        : heard
          ? `听到「${heard}」`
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
            const state = i < level || (i === level && levelDone) ? 'done' : i === level ? 'current' : 'todo'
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
        <span className="ss-speak-waves" data-active={holding ? 'true' : 'false'} aria-hidden>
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
            <div className="ss-speak-mic-wrap" data-shake={shakeTick > 0 ? String(shakeTick % 2) : undefined}>
              <button
                ref={micRef}
                type="button"
                className="ss-orange-btn ss-speak-mic"
                data-listening={holding ? 'true' : 'false'}
                aria-label={holding ? `正在听你读：${target}` : `按住话筒读「${target}」，松手完成`}
                onContextMenu={(event) => event.preventDefault()}
                onKeyDown={(event) => {
                  if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
                    event.preventDefault()
                    talk.current.begin()
                  }
                }}
                onKeyUp={(event) => {
                  if (event.key === ' ' || event.key === 'Enter') {
                    event.preventDefault()
                    talk.current.end()
                  }
                }}
                onBlur={() => talk.current.cancel()}
              >
                <MicGlyph size={56} />
              </button>
              {!holding && <HandPointer className="ss-speak-mic-hint" size={44} />}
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
          : holding
            ? `正在听你读「${target}」`
            : heard
              ? `听到「${heard}」，再读一次「${target}」`
              : `按住话筒读「${target}」，松手完成`}
      </span>
    </div>
  )
}
