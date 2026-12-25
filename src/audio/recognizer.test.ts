import { describe, expect, it } from 'vitest'
import { normalizeSpeech, transcriptMatches } from './recognizer'

describe('语音识别匹配', () => {
  it('忽略标点和空白', () => {
    expect(normalizeSpeech(' 大，大！ ')).toBe('大大')
  })

  it('识别结果包含目标字即算通过', () => {
    expect(transcriptMatches('我读 大', '大')).toBe(true)
    expect(transcriptMatches('天', '大')).toBe(false)
  })
})
