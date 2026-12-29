import { describe, expect, it } from 'vitest'
import { mountainContent } from './content'

describe('mountain lesson content', () => {
  it('拼句是 4–6 个汉字且包含「山」，组词也都含「山」', () => {
    const sentence = mountainContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('山')
    expect(mountainContent.learn.words.length).toBeGreaterThan(0)
    for (const word of mountainContent.learn.words) {
      expect(word.text).toContain('山')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(mountainContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of mountainContent.practice.tasks) {
      expect(task.distractors).not.toContain('山')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(mountainContent.practice.perRound)
    }
  })

  it('写环节是三笔，说环节是山 → 大山 → 小鸟飞上山', () => {
    expect(mountainContent.write.strokeNames).toEqual(['竖', '竖折', '竖'])
    expect(mountainContent.play.goal).toBe(3)
    expect(mountainContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(mountainContent.speak.levels.map((level) => level.text)).toEqual(['山', '大山', '小鸟飞上山'])
  })
})
