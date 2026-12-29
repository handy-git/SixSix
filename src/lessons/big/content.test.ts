import { describe, expect, it } from 'vitest'
import { bigContent } from './content'

describe('big lesson content', () => {
  it('拼句是 4–6 个汉字且包含「大」，组词也都含「大」', () => {
    const sentence = bigContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('大')
    expect(bigContent.learn.words.length).toBeGreaterThan(0)
    for (const word of bigContent.learn.words) {
      expect(word.text).toContain('大')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(bigContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of bigContent.practice.tasks) {
      expect(task.distractors).not.toContain('大')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(bigContent.practice.perRound)
    }
  })

  it('写环节是三笔横撇捺，说环节是大 → 大象 → 大家一起玩', () => {
    expect(bigContent.write.strokeNames).toEqual(['横', '撇', '捺'])
    expect(bigContent.play.goal).toBe(3)
    expect(bigContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(bigContent.speak.levels.map((level) => level.text)).toEqual(['大', '大象', '大家一起玩。'])
  })
})
