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
  return text.replace(/[\s，。！？、,.!?]/g, '')
}

export function transcriptMatches(transcript: string, char: string): boolean {
  return normalizeSpeech(transcript).includes(char)
}

export function listenForCharacter(char: string, onResult: (outcome: RecognitionOutcome) => void): () => void {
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
    finish({ matched: transcriptMatches(transcript, char), transcript })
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
