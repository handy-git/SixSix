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
 * 中间只有一个话筒：手机点一下开始说，再点一下结束；键盘仍支持按住说话。
 * 匹配成功撒礼花；没匹配上抖一下重新读；语音服务不可用时保留「我读好了」兜底。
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
  // 本地按住状态：直接驱动话筒的按下效果，按住期间识别提前结束也不会让效果中断
  const [holding, setHolding] = useState(false)
  // 没匹配上 / 取消后，把这次识别到的字显示在狐狸气泡里，方便看孩子读成了什么
  const [heard, setHeard] = useState('')
  // 没听清或语音服务不可用时，狐狸气泡里的提示语
  const [notice, setNotice] = useState(() => (supported ? '' : '这台手机暂不支持语音识别，请点“我读好了”继续'))
  const [speechUnavailable, setSpeechUnavailable] = useState(!supported)
  const talk = useRef({ begin: () => undefined, end: () => undefined, cancel: () => undefined })

  const dispatchResult = (result: { matched: boolean; transcript?: string; error?: string } | null): void => {
    if (settledRef.current) return
    settledRef.current = true
    pendingRef.current = null
    if (result === null) {
      setHeard('')
      setSpeechUnavailable(true)
      setNotice('这台手机暂不支持语音识别，请点“我读好了”继续')
      driver.dispatch({ type: 'speakResult', matched: false })
      return
    }
    const transcript = result.transcript?.trim() ?? ''
    if (result.error) console.warn('[speak] speech recognition error:', result.error)
    if (isSpeechUnavailable(result.error)) {
      setSpeechUnavailable(true)
      setHeard(transcript)
      setNotice(
        result.error === 'not-allowed' || result.error === 'audio-capture'
          ? '麦克风没有打开，请允许权限后再试，或点“我读好了”'
          : '手机没有返回语音结果，请再试一次，或点“我读好了”',
      )
      driver.dispatch({ type: 'speakResult', matched: false, transcript: transcript || undefined })
      return
    }
    if (result.error === 'no-speech' && !transcript) {
      setSpeechUnavailable(true)
      setHeard('')
      setNotice('没有听到声音，请检查麦克风后再试，或点“我读好了”')
      driver.dispatch({ type: 'speakResult', matched: false })
      return
    }
    setSpeechUnavailable(false)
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
      setSpeechUnavailable(false)
      setHolding(true)
      setHeard('')
      setNotice('')
      sfx.unlock()
      driver.dispatch({ type: 'speakStart' })
      if (!supported) {
        setHolding(false)
        setSpeechUnavailable(true)
        setNotice('这台手机暂不支持语音识别，请点“我读好了”继续')
        driver.dispatch({ type: 'speakResult', matched: false })
        return
      }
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
      if (!supported) return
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
        setSpeechUnavailable(false)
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
      setSpeechUnavailable(!supported)
    }
  }, [level])

  // 页面失焦时取消识别，避免切到权限提示或其他应用后继续占用麦克风
  useEffect(() => {
    const onBlur = (): void => talk.current.cancel()
    window.addEventListener('blur', onBlur)
    return () => {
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
        <div className="ss-speak-controls" data-fallback={speechUnavailable ? 'true' : 'false'}>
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
                aria-label={holding ? `正在听你读：${target}，点一下结束` : `点话筒开始读「${target}」，读完再点一下`}
                onContextMenu={(event) => event.preventDefault()}
                onClick={(event) => {
                  // 键盘 Enter / Space 由下面的 keydown / keyup 处理，避免 click 再开一遍识别。
                  if (event.detail === 0) return
                  if (holding) talk.current.end()
                  else talk.current.begin()
                }}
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
              {!holding && !speechUnavailable && <HandPointer className="ss-speak-mic-hint" size={44} />}
            </div>
          )}
          {speechUnavailable && (
            <button
              type="button"
              className="ss-pill-btn ss-speak-fallback"
              onClick={() => {
                setSpeechUnavailable(false)
                setNotice('')
                setHeard('')
                driver.dispatch({ type: 'speakFallback' })
              }}
            >
              <CheckGlyph size={22} />
              <span>我读好了</span>
            </button>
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
              : speechUnavailable
                ? '语音识别不可用，可以点“我读好了”继续'
                : `点话筒开始读「${target}」，读完再点一下`}
      </span>
    </div>
  )
}
