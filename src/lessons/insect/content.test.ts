import { describe, expect, it } from 'vitest'
import { insectContent } from './content'

describe('insect lesson content', () => {
  it('拼句是 4–6 个汉字且包含「虫」，组词也都含「虫」', () => {
    const sentence = insectContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('虫')
    expect(insectContent.learn.words.length).toBeGreaterThan(0)
    for (const word of insectContent.learn.words) {
      expect(word.text).toContain('虫')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(insectContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of insectContent.practice.tasks) {
      expect(task.distractors).not.toContain('虫')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(insectContent.practice.perRound)
    }
  })

  it('写环节是六笔，说环节是 虫 → 虫子 → 小虫爬呀爬', () => {
    expect(insectContent.write.strokeNames).toEqual(['竖', '横折', '横', '竖', '提', '点'])
    expect(insectContent.play.goal).toBe(3)
    expect(insectContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(insectContent.speak.levels.map((level) => level.text)).toEqual(['虫', '虫子', '小虫爬呀爬'])
  })
})
