import { describe, expect, it } from 'vitest'
import { soilContent } from './content'

describe('soil lesson content', () => {
  it('拼句是 4–6 个汉字且包含「土」，组词也都含「土」', () => {
    const sentence = soilContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('土')
    expect(soilContent.learn.words.length).toBeGreaterThan(0)
    for (const word of soilContent.learn.words) {
      expect(word.text).toContain('土')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(soilContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of soilContent.practice.tasks) {
      expect(task.distractors).not.toContain('土')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(soilContent.practice.perRound)
    }
  })

  it('写环节是三笔，说环节是 土 → 泥土 → 小花种在土里', () => {
    expect(soilContent.write.strokeNames).toEqual(['横', '竖', '横'])
    expect(soilContent.play.goal).toBe(3)
    expect(soilContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(soilContent.speak.levels.map((level) => level.text)).toEqual(['土', '泥土', '小花种在土里'])
  })
})
