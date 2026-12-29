import { describe, expect, it } from 'vitest'
import { flyContent } from './content'

describe('fly lesson content', () => {
  it('拼句是 4–6 个汉字且包含「飞」，组词也都含「飞」', () => {
    const sentence = flyContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('飞')
    expect(flyContent.learn.words.length).toBeGreaterThan(0)
    for (const word of flyContent.learn.words) {
      expect(word.text).toContain('飞')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(flyContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of flyContent.practice.tasks) {
      expect(task.distractors).not.toContain('飞')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(flyContent.practice.perRound)
    }
  })

  it('写环节是三笔，说环节是 飞 → 飞鸟 → 小鸟飞上天', () => {
    expect(flyContent.write.strokeNames).toEqual(['横斜钩', '撇', '点'])
    expect(flyContent.play.goal).toBe(3)
    expect(flyContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(flyContent.speak.levels.map((level) => level.text)).toEqual(['飞', '飞鸟', '小鸟飞上天'])
  })
})
