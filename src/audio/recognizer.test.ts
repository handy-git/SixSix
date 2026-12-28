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