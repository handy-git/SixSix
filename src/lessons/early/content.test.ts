import { describe, expect, it } from 'vitest'
import { earlyContent } from './content'

describe('early lesson content', () => {
  it('拼句是 4–6 个汉字且包含「早」，组词也都含「早」', () => {
    const sentence = earlyContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('早')
    expect(earlyContent.learn.words.length).toBeGreaterThan(0)
    for (const word of earlyContent.learn.words) {
      expect(word.text).toContain('早')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(earlyContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of earlyContent.practice.tasks) {
      expect(task.distractors).not.toContain('早')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(earlyContent.practice.perRound)
    }
  })

  it('写环节是六笔，说环节是 早 → 早上 → 早起身体好', () => {
    expect(earlyContent.write.strokeNames).toEqual(['竖', '横折', '横', '横', '横', '竖'])
    expect(earlyContent.play.goal).toBe(3)
    expect(earlyContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(earlyContent.speak.levels.map((level) => level.text)).toEqual(['早', '早上', '早起身体好'])
  })
})
