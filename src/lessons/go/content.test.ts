import { describe, expect, it } from 'vitest'
import { goContent } from './content'

const STANDARD_STROKE_NAMES = ['横', '竖', '横', '撇折', '点']

describe('go lesson content', () => {
  it('拼句是 4–6 个汉字且包含「去」，组词也都含「去」', () => {
    const sentence = goContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('去')
    expect(goContent.learn.words.length).toBeGreaterThan(0)
    for (const word of goContent.learn.words) {
      expect(word.text).toContain('去')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(goContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of goContent.practice.tasks) {
      expect(task.distractors).not.toContain('去')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(goContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(goContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = goContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('去')
    expect(levels[1]?.text).toBe(goContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('去')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「去」连在一起', () => {
    expect(goContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(goContent.play.goal).toBeLessThanOrEqual(6)
    expect(goContent.play.speech).toContain('“去”')
    expect(goContent.learn.speech).toContain('出去的去')
    expect(goContent.write.speech).toContain('出去的“去”')
    expect(goContent.result.line).toContain('「去」')
    expect(goContent.result.speech).toContain('“去”字')
  })
})
