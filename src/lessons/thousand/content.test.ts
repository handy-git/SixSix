import { describe, expect, it } from 'vitest'
import { thousandContent } from './content'

describe('thousand lesson content', () => {
  it('拼句是 4–6 个汉字且包含「千」，组词也都含「千」', () => {
    const sentence = thousandContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('千')
    expect(thousandContent.learn.words.length).toBeGreaterThan(0)
    for (const word of thousandContent.learn.words) {
      expect(word.text).toContain('千')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(thousandContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of thousandContent.practice.tasks) {
      expect(task.distractors).not.toContain('千')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(thousandContent.practice.perRound)
    }
  })

  it('写环节是三笔（撇、横、竖），说环节是 千 → 秋千 → 秋千荡得高', () => {
    expect(thousandContent.write.strokeNames).toEqual(['撇', '横', '竖'])
    expect(thousandContent.play.goal).toBe(3)
    expect(thousandContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(thousandContent.speak.levels.map((level) => level.text)).toEqual(['千', '秋千', '秋千荡得高'])
  })
})
