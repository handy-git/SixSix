import { describe, expect, it } from 'vitest'
import { comeContent } from './content'

describe('come lesson content', () => {
  it('拼句是 4–6 个汉字且包含「来」，组词也都含「来」', () => {
    const sentence = comeContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('来')
    expect(comeContent.learn.words.length).toBeGreaterThan(0)
    for (const word of comeContent.learn.words) {
      expect(word.text).toContain('来')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(comeContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of comeContent.practice.tasks) {
      expect(task.distractors).not.toContain('来')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(comeContent.practice.perRound)
    }
  })

  it('写环节七笔，说环节是来 → 走来 → 客人来我家', () => {
    expect(comeContent.write.strokeNames).toEqual(['横', '点', '撇', '横', '竖', '撇', '捺'])
    expect(comeContent.play.goal).toBeLessThanOrEqual(6)
    expect(comeContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(comeContent.speak.levels.map((level) => level.text)).toEqual(['来', '走来', '客人来我家'])
  })
})
