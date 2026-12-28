import { afterEach, describe, expect, it } from 'vitest'
import {
  isSpeechUnavailable,
  listenForCharacter,
  normalizeSpeech,
  transcriptMatches,
  type RecognitionOutcome,
} from './recognizer'

describe('语音识别匹配', () => {
  it('忽略标点和空白', () => {
    expect(normalizeSpeech(' 苹，果！ ')).toBe('苹果')
  })

  it('识别结果包含目标字即算通过', () => {
    expect(transcriptMatches('我读 苹果', '苹果')).toBe(true)
    expect(transcriptMatches('花', '苹果')).toBe(false)
  })

  it('可以传入多个近音说法', () => {
    expect(transcriptMatches('平', '苹')).toBe(false)
    expect(transcriptMatches('平', ['苹', '平', '评'])).toBe(true)
    expect(transcriptMatches('花', ['苹', '平', '评'])).toBe(false)
  })

  it('短句允许漏一两个字，但不能差太远', () => {
    expect(transcriptMatches('苹果红红的甜甜的', '苹果红红的，甜甜的。')).toBe(true)
    expect(transcriptMatches('苹果红红甜甜', '苹果红红的，甜甜的。')).toBe(true)
    expect(transcriptMatches('苹果', '苹果红红的，甜甜的。')).toBe(false)
  })
})

class FakeRecognition {
  static instances: FakeRecognition[] = []
  lang = ''
  continuous = false
  interimResults = false
  maxAlternatives = 1
  onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null = null
  onerror: ((event: { error: string }) => void) | null = null
  onend: (() => void) | null = null
  started = false
  stopped = false
  aborted = false

  constructor() {
    FakeRecognition.instances.push(this)
  }

  start(): void {
    this.started = true
  }

  stop(): void {
    this.stopped = true
  }

  abort(): void {
    this.aborted = true
  }

  emitResult(...texts: string[]): void {
    const results = texts.map((text) => ({ 0: { transcript: text } }))
    this.onresult?.({ results })
  }

  emitError(error: string): void {
    this.onerror?.({ error })
  }

  end(): void {
    this.onend?.()
  }
}

function installFakeSpeech(): void {
  FakeRecognition.instances = []
  ;(globalThis as unknown as { window: unknown }).window = {
    webkitSpeechRecognition: FakeRecognition,
    setTimeout: globalThis.setTimeout.bind(globalThis),
    clearTimeout: globalThis.clearTimeout.bind(globalThis),
  }
}

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

describe('语音识别错误分类', () => {
  it('网络、权限等错误视为不可用，no-speech / aborted 视为本次没读好', () => {
    expect(isSpeechUnavailable('network')).toBe(true)
    expect(isSpeechUnavailable('not-allowed')).toBe(true)
    expect(isSpeechUnavailable('service-not-allowed')).toBe(true)
    expect(isSpeechUnavailable('unsupported')).toBe(true)
    expect(isSpeechUnavailable('no-speech')).toBe(false)
    expect(isSpeechUnavailable('aborted')).toBe(false)
    expect(isSpeechUnavailable(undefined)).toBe(false)
  })
})

describe('按住说话识别流程', () => {
  afterEach(() => {
    delete (globalThis as unknown as { window?: unknown }).window
  })

  it('语音服务报 network 时立刻把错误交给上层，不当作读错', async () => {
    installFakeSpeech()
    const result = new Promise<RecognitionOutcome>((resolve) => {
      listenForCharacter('水', resolve, { hold: true })
    })
    FakeRecognition.instances[0]!.emitError('network')
    await expect(result).resolves.toEqual({ matched: false, transcript: '', error: 'network' })
  })

  it('按住期间识别提前结束会自动续听并累计结果', async () => {
    installFakeSpeech()
    const outcomes: RecognitionOutcome[] = []
    const handle = listenForCharacter('苹果', (outcome) => outcomes.push(outcome), { hold: true })
    const first = FakeRecognition.instances[0]!
    expect(first.continuous).toBe(false)
    first.emitResult('苹')
    first.end()
    await wait(220)
    expect(FakeRecognition.instances).toHaveLength(2)
    const second = FakeRecognition.instances[1]!
    second.emitResult('果')
    handle.stop()
    second.end()
    await wait(260)
    expect(outcomes).toEqual([{ matched: true, transcript: '苹果' }])
  })

  it('松手后识别没有结果时返回 no-speech，方便上层提示没听清', async () => {
    installFakeSpeech()
    const outcomes: RecognitionOutcome[] = []
    const handle = listenForCharacter('水', (outcome) => outcomes.push(outcome), { hold: true })
    handle.stop()
    FakeRecognition.instances[0]!.emitError('no-speech')
    await wait(20)
    expect(outcomes).toEqual([{ matched: false, transcript: '', error: 'no-speech' }])
  })

  it('按住时 no-speech 会继续续听，直到孩子松手', async () => {
    installFakeSpeech()
    const outcomes: RecognitionOutcome[] = []
    const handle = listenForCharacter('水', (outcome) => outcomes.push(outcome), { hold: true })
    FakeRecognition.instances[0]!.emitError('no-speech')
    await wait(220)
    expect(FakeRecognition.instances).toHaveLength(2)
    expect(outcomes).toEqual([])
    handle.stop()
    FakeRecognition.instances[1]!.emitError('no-speech')
    await wait(20)
    expect(outcomes).toEqual([{ matched: false, transcript: '', error: 'no-speech' }])
  })
})
