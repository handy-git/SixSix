import { afterEach, describe, expect, it } from 'vitest'
import { Narrator } from './narrator'

class FakeUtterance {
  lang = ''
  voice: unknown = null
  rate = 1
  pitch = 1
  onend: (() => void) | null = null
  onerror: (() => void) | null = null

  constructor(readonly text: string) {}
}

function installFakeSpeech(): {
  spoken: FakeUtterance[]
  cancelCount: () => number
} {
  const spoken: FakeUtterance[] = []
  let cancels = 0
  const synth = {
    getVoices: () => [{ name: 'Tingting', lang: 'zh-CN' }],
    addEventListener: () => undefined,
    speak: (utterance: FakeUtterance) => {
      spoken.push(utterance)
    },
    cancel: () => {
      cancels += 1
    },
  }
  const globals = globalThis as unknown as Record<string, unknown>
  globals.window = {
    speechSynthesis: synth,
    setTimeout: globalThis.setTimeout.bind(globalThis),
    clearTimeout: globalThis.clearTimeout.bind(globalThis),
  }
  globals.speechSynthesis = synth
  globals.SpeechSynthesisUtterance = FakeUtterance
  return { spoken, cancelCount: () => cancels }
}

afterEach(() => {
  const globals = globalThis as unknown as Record<string, unknown>
  delete globals.window
  delete globals.speechSynthesis
  delete globals.SpeechSynthesisUtterance
})

describe('Narrator', () => {
  it('上一句自然读完立刻接下一句时不 cancel，避免新句子被浏览器吞掉', () => {
    const { spoken, cancelCount } = installFakeSpeech()
    const narrator = new Narrator()
    narrator.say('看一遍「水」怎么写。', () => {
      narrator.say('记住这句话：乌鸦喝水')
    })
    expect(spoken.map((u) => u.text)).toEqual(['看一遍「水」怎么写。'])

    spoken[0]!.onend?.()

    expect(cancelCount()).toBe(0)
    expect(spoken.map((u) => u.text)).toEqual(['看一遍「水」怎么写。', '记住这句话：乌鸦喝水'])
  })

  it('打断正在读的上一句时先取消，再留一拍读新句子', async () => {
    const { spoken, cancelCount } = installFakeSpeech()
    const narrator = new Narrator()
    narrator.say('上一句')
    narrator.say('下一句')

    expect(cancelCount()).toBe(1)
    expect(spoken.map((u) => u.text)).toEqual(['上一句'])
    expect(spoken[0]!.onend).toBeNull()

    await new Promise((resolve) => setTimeout(resolve, 90))
    expect(spoken.map((u) => u.text)).toEqual(['上一句', '下一句'])
  })

  it('等待开口期间被 stop 后不再读旧句子', async () => {
    const { spoken } = installFakeSpeech()
    const narrator = new Narrator()
    narrator.say('上一句')
    narrator.say('下一句')
    narrator.stop()

    await new Promise((resolve) => setTimeout(resolve, 90))
    expect(spoken.map((u) => u.text)).toEqual(['上一句'])
  })
})