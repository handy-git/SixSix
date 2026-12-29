import { describe, expect, it } from 'vitest'
import { manyContent } from './content'

describe('many lesson content', () => {
  it('拼句是 4–6 个汉字且包含「多」，组词也都含「多」', () => {
    const sentence = manyContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('多')
    expect(manyContent.learn.words.length).toBeGreaterThan(0)
    for (const word of manyContent.learn.words) {
      expect(word.text).toContain('多')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(manyContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of manyContent.practice.tasks) {
      expect(task.distractors).not.toContain('多')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(manyContent.practice.perRound)
    }
  })

  it('写环节是六笔撇横撇点撇横撇点，说环节是多 → 许多 → 许多好朋友', () => {
    expect(manyContent.write.strokeNames).toEqual(['撇', '横撇', '点', '撇', '横撇', '点'])
    expect(manyContent.play.goal).toBe(3)
    expect(manyContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(manyContent.speak.levels.map((level) => level.text)).toEqual(['多', '许多', '许多好朋友。'])
  })
})
