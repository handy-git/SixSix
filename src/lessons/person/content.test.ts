import { describe, expect, it } from 'vitest'
import { personContent } from './content'

describe('person lesson content', () => {
  it('拼句是 4–6 个汉字且包含「人」，组词也都含「人」', () => {
    const sentence = personContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('人')
    expect(personContent.learn.words.length).toBeGreaterThan(0)
    for (const word of personContent.learn.words) {
      expect(word.text).toContain('人')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(personContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of personContent.practice.tasks) {
      expect(task.distractors).not.toContain('人')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(personContent.practice.perRound)
    }
  })

  it('写环节是两笔，说环节是人 → 家人 → 一家人手拉手', () => {
    expect(personContent.write.strokeNames).toEqual(['撇', '捺'])
    expect(personContent.play.goal).toBe(3)
    expect(personContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(personContent.speak.levels.map((level) => level.text)).toEqual(['人', '家人', '一家人手拉手。'])
  })
})
