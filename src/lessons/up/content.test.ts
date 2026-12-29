import { describe, expect, it } from 'vitest'
import { upContent } from './content'

describe('up lesson content', () => {
  it('拼句是 4–6 个汉字且包含「上」，组词也都含「上」', () => {
    const sentence = upContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('上')
    expect(upContent.learn.words.length).toBeGreaterThan(0)
    for (const word of upContent.learn.words) {
      expect(word.text).toContain('上')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(upContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of upContent.practice.tasks) {
      expect(task.distractors).not.toContain('上')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(upContent.practice.perRound)
    }
  })

  it('写环节是三笔，说环节是 上 → 上面 → 火箭向上飞', () => {
    expect(upContent.write.strokeNames).toEqual(['竖', '横', '横'])
    expect(upContent.play.goal).toBe(3)
    expect(upContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(upContent.speak.levels.map((level) => level.text)).toEqual(['上', '上面', '火箭向上飞'])
  })
})
