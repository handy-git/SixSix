import { describe, expect, it } from 'vitest'
import { kingContent } from './content'

describe('king lesson content', () => {
  it('拼句是 4–6 个汉字且包含「王」，组词也都含「王」', () => {
    const sentence = kingContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('王')
    expect(kingContent.learn.words.length).toBeGreaterThan(0)
    for (const word of kingContent.learn.words) {
      expect(word.text).toContain('王')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(kingContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of kingContent.practice.tasks) {
      expect(task.distractors).not.toContain('王')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(kingContent.practice.perRound)
    }
  })

  it('写环节是四笔标准笔顺，说环节是 王 → 大王 → 老虎是大王', () => {
    expect(kingContent.write.strokeNames).toEqual(['横', '横', '竖', '横'])
    expect(kingContent.play.goal).toBe(3)
    expect(kingContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(kingContent.speak.levels.map((level) => level.text)).toEqual(['王', '大王', '老虎是大王'])
  })
})
