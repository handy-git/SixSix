import { describe, expect, it } from 'vitest'
import { tallContent } from './content'

describe('tall lesson content', () => {
  it('拼句是 4–6 个汉字且包含「高」，组词也都含「高」', () => {
    const sentence = tallContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('高')
    expect(tallContent.learn.words.length).toBeGreaterThan(0)
    for (const word of tallContent.learn.words) {
      expect(word.text).toContain('高')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(tallContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tallContent.practice.tasks) {
      expect(task.distractors).not.toContain('高')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(tallContent.practice.perRound)
    }
  })

  it('写环节是十笔点横竖横折横竖横折钩竖横折横，说环节是高 → 高楼 → 大楼真高', () => {
    expect(tallContent.write.strokeNames).toEqual([
      '点',
      '横',
      '竖',
      '横折',
      '横',
      '竖',
      '横折钩',
      '竖',
      '横折',
      '横',
    ])
    expect(tallContent.play.goal).toBe(3)
    expect(tallContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(tallContent.speak.levels.map((level) => level.text)).toEqual(['高', '高楼', '大楼真高'])
  })
})
