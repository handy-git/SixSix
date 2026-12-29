import { describe, expect, it } from 'vitest'
import { middleContent } from './content'

describe('middle lesson content', () => {
  it('拼句是 4–6 个汉字且包含「中」，组词也都含「中」', () => {
    const sentence = middleContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('中')
    expect(middleContent.learn.words.length).toBeGreaterThan(0)
    for (const word of middleContent.learn.words) {
      expect(word.text).toContain('中')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(middleContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of middleContent.practice.tasks) {
      expect(task.distractors).not.toContain('中')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(middleContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是中 → 中间 → 我站在正中间', () => {
    expect(middleContent.write.strokeNames).toEqual(['竖', '横折', '横', '竖'])
    expect(middleContent.play.goal).toBe(3)
    expect(middleContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(middleContent.speak.levels.map((level) => level.text)).toEqual(['中', '中间', '我站在正中间'])
  })
})
