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

export function listenForCharacter(
  target: string | readonly string[],
  onResult: (outcome: RecognitionOutcome) => void,
): () => void {
  const Constructor = recognitionConstructor()
  if (!Constructor) {
    onResult({ matched: false, transcript: '', error: 'unsupported' })
    return () => undefined
  }

  let settled = false
  const finish = (outcome: RecognitionOutcome): void => {
    if (settled) return
    settled = true
    onResult(outcome)
  }

  let recognition: RecognitionLike
  try {
    recognition = new Constructor()
  } catch (error) {
    finish({ matched: false, transcript: '', error: error instanceof Error ? error.message : 'unavailable' })
    return () => undefined
  }

  recognition.lang = 'zh-CN'
  recognition.continuous = false
  recognition.interimResults = false
  recognition.maxAlternatives = 3
  recognition.onresult = (event) => {
    const transcript = Array.from({ length: event.results.length }, (_, i) => {
      const result = event.results[i]
      return result?.[0]?.transcript ?? ''
    }).join(' ')
    finish({ matched: transcriptMatches(transcript, target), transcript })
  }
  recognition.onerror = (event) => finish({ matched: false, transcript: '', error: event.error })
  recognition.onend = () => finish({ matched: false, transcript: '' })

  try {
    recognition.start()
  } catch (error) {
    finish({ matched: false, transcript: '', error: error instanceof Error ? error.message : 'unavailable' })
  }

  return () => {
    if (settled) return
    settled = true
    try {
      recognition.abort()
    } catch {
      // 浏览器已经结束时无需再中止
    }
  }
}
