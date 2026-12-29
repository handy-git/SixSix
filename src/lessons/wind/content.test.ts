import { describe, expect, it } from 'vitest'
import { windContent } from './content'

describe('wind lesson content', () => {
  it('拼句是 4–6 个汉字且包含「风」，组词也都含「风」', () => {
    const sentence = windContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('风')
    expect(windContent.learn.words.length).toBeGreaterThan(0)
    for (const word of windContent.learn.words) {
      expect(word.text).toContain('风')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(windContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of windContent.practice.tasks) {
      expect(task.distractors).not.toContain('风')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(windContent.practice.perRound)
    }
  })

  it('写环节是四笔且笔画名与标准笔顺一致，说环节是风 → 风车 → 风吹风车转', () => {
    expect(windContent.write.strokeNames).toEqual(['撇', '横斜钩', '撇', '点'])
    expect(windContent.play.goal).toBe(3)
    expect(windContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(windContent.speak.levels.map((level) => level.text)).toEqual(['风', '风车', '风吹风车转。'])
  })
})
