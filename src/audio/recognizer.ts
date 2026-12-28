export interface RecognitionOutcome {
  matched: boolean
  transcript: string
  error?: string
}

interface RecognitionAlternative {
  transcript: string
}

interface RecognitionResult {
  length: number
  [index: number]: RecognitionAlternative | undefined
}

interface RecognitionResultList {
  length: number
  [index: number]: RecognitionResult | undefined
}

interface RecognitionEvent {
  results: RecognitionResultList
}

interface RecognitionErrorEvent {
  error: string
}

interface RecognitionLike {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: RecognitionEvent) => void) | null
  onerror: ((event: RecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}

type RecognitionConstructor = new () => RecognitionLike

interface SpeechRecognitionWindow {
  SpeechRecognition?: RecognitionConstructor
  webkitSpeechRecognition?: RecognitionConstructor
}

function recognitionConstructor(): RecognitionConstructor | null {
  if (typeof window === 'undefined') return null
  const api = window as unknown as SpeechRecognitionWindow
  return api.SpeechRecognition ?? api.webkitSpeechRecognition ?? null
}

export function supportsSpeechRecognition(): boolean {
  return recognitionConstructor() !== null
}

export function normalizeSpeech(text: string): string {
  return text
    .replace(/[\s，。！？、,.!?]/g, '')
    .toLowerCase()
}

/** 一段话是否命中某个目标说法：完整包含算过；三字以上的短句允许漏一两个字 */
function matchesOne(said: string, target: string): boolean {
  if (!target) return false
  if (said.includes(target)) return true
  if (target.length < 3) return false
  let hits = 0
  const pool = [...said]
  for (const ch of target) {
    const index = pool.indexOf(ch)
    if (index >= 0) {
      hits += 1
      pool.splice(index, 1)
    }
  }
  return hits / target.length >= 0.7
}

/**
 * 识别结果是否匹配目标。目标可以是一个字/词，也可以是若干近音说法；
 * 说的内容是短句时，孩子漏一两个字也算通过。
 */
export function transcriptMatches(transcript: string, target: string | readonly string[]): boolean {
  const said = normalizeSpeech(transcript)
  if (!said) return false
  const targets = typeof target === 'string' ? [target] : target
  return targets.some((item) => matchesOne(said, normalizeSpeech(item)))
}

export interface ListenHandle {
  /** 按住说话松手后调用：收尾并给出判定结果 */
  stop(): void
  /** 放弃这次识别：不回调结果 */
  cancel(): void
}

/**
 * 识别服务是否属于“不可用”而不是“孩子读错了”：
 * 除了 no-speech / aborted 之外的错误（network、not-allowed、service-not-allowed、
 * audio-capture、language-not-supported、unsupported 等）都应该直接放行，不能让孩子无限重试。
 */
export function isSpeechUnavailable(error?: string): boolean {
  return Boolean(error) && error !== 'no-speech' && error !== 'aborted'
}

const noop = (): void => undefined

export function listenForCharacter(
  target: string | readonly string[],
  onResult: (outcome: RecognitionOutcome) => void,
  options: { hold?: boolean } = {},
): ListenHandle {
  const hold = options.hold === true
  const Constructor = recognitionConstructor()
  if (!Constructor) {
    onResult({ matched: false, transcript: '', error: 'unsupported' })
    return { stop: noop, cancel: noop }
  }

  let settled = false
  let cancelled = false
  // 非按住模式没有“松手”动作，一开始就视为已松手
  let released = !hold
  // 有些浏览器（移动端尤其明显）会在孩子还按着时提前结束一次识别：
  // 把已经识别到的部分记进 committed，再悄悄开一次继续听，直到真正松手。
  let committed = ''
  let current = ''
  let recognition: RecognitionLike | null = null
  let stopTimer = 0
  let restartTimer = 0
  let graceTimer = 0
  let restarts = 0
  let sessionSeq = 0

  const clearTimers = (): void => {
    if (stopTimer) window.clearTimeout(stopTimer)
    if (restartTimer) window.clearTimeout(restartTimer)
    if (graceTimer) window.clearTimeout(graceTimer)
    stopTimer = 0
    restartTimer = 0
    graceTimer = 0
  }

  const transcript = (): string => `${committed}${current}`.replace(/\s+/g, '')

  const outcome = (error?: string): RecognitionOutcome => {
    const said = transcript()
    if (!said) return { matched: false, transcript: '', error: error ?? 'no-speech' }
    return { matched: transcriptMatches(said, target), transcript: said }
  }

  const finish = (result: RecognitionOutcome): void => {
    if (settled) return
    settled = true
    clearTimers()
    recognition = null
    onResult(result)
  }

  const commit = (): void => {
    const part = current.trim()
    if (part) committed = `${committed}${part}`
    current = ''
  }

  const scheduleRestart = (): void => {
    if (settled || cancelled || released) return
    restarts += 1
    if (restarts > 4) {
      finish(outcome('no-speech'))
      return
    }
    if (restartTimer) return
    restartTimer = window.setTimeout(() => {
      restartTimer = 0
      startSession()
    }, 60)
  }

  const startSession = (): void => {
    if (settled || cancelled) return
    const seq = ++sessionSeq
    let rec: RecognitionLike
    try {
      rec = new Constructor()
    } catch (error) {
      finish({ matched: false, transcript: transcript(), error: error instanceof Error ? error.message : 'unavailable' })
      return
    }
    recognition = rec
    rec.lang = 'zh-CN'
    rec.continuous = hold
    // 打开中间结果：既能在按住期间尽早拿到文字，也方便收尾时按已有内容兜底
    rec.interimResults = true
    rec.maxAlternatives = 3

    const alive = (): boolean => !settled && !cancelled && seq === sessionSeq && recognition === rec

    rec.onresult = (event) => {
      if (!alive()) return
      const parts: string[] = []
      for (let i = 0; i < event.results.length; i++) {
        const alt = event.results[i]?.[0]?.transcript
        if (alt) parts.push(alt)
      }
      const said = parts.join(' ').trim()
      if (said) current = said
      if (!hold) finish(outcome())
    }

    rec.onerror = (event) => {
      if (!alive()) return
      const error = event.error
      if (error === 'no-speech' || error === 'aborted') {
        if (released) {
          finish(outcome(error))
          return
        }
        commit()
        recognition = null
        scheduleRestart()
        return
      }
      // 网络、权限、麦克风等不可用错误：立刻把错误交给上层兜底，不当作读错
      finish({ matched: false, transcript: transcript(), error })
    }

    rec.onend = () => {
      if (!alive()) return
      if (!released) {
        commit()
        recognition = null
        scheduleRestart()
        return
      }
      // 松手后等一小会儿：个别浏览器 onend 会早于最终的 onresult，别把结果丢掉
      if (graceTimer) window.clearTimeout(graceTimer)
      graceTimer = window.setTimeout(() => {
        graceTimer = 0
        finish(outcome())
      }, 180)
    }

    try {
      rec.start()
    } catch (error) {
      finish({ matched: false, transcript: transcript(), error: error instanceof Error ? error.message : 'unavailable' })
    }
  }

  startSession()

  return {
    stop: () => {
      if (settled) return
      released = true
      if (restartTimer) {
        // 两次识别之间正等着续听：直接按已经拿到的内容判定
        window.clearTimeout(restartTimer)
        restartTimer = 0
        finish(outcome())
        return
      }
      const rec = recognition
      if (rec) {
        try {
          rec.stop()
        } catch {
          // 已经结束就直接走兜底
        }
      }
      // 有的浏览器 stop() 后不回调 onend：等一会儿按手里的识别文字兜底
      if (hold && !stopTimer) {
        stopTimer = window.setTimeout(() => {
          stopTimer = 0
          finish(outcome())
        }, 2500)
      }
    },
    cancel: () => {
      if (settled) return
      settled = true
      cancelled = true
      clearTimers()
      const rec = recognition
      recognition = null
      try {
        rec?.abort()
      } catch {
        // 浏览器已经结束时无需再中止
      }
    },
  }
}
