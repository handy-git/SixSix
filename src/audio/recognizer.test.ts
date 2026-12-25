import { describe, expect, it } from 'vitest'
import { normalizeSpeech, transcriptMatches } from './recognizer'

describe('语音识别匹配', () => {
  it('忽略标点和空白', () => {
    expect(normalizeSpeech(' 苹，果！ ')).toBe('苹果')
  })

  it('识别结果包含目标字即算通过', () => {
    expect(transcriptMatches('我读 苹果', '苹果')).toBe(true)
    expect(transcriptMatches('花', '苹果')).toBe(false)
  })
})
