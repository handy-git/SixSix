import { describe, expect, it } from 'vitest'
import { sixContent } from './content'

describe('six lesson content', () => {
  it('拼句是 4–6 个汉字且包含「六」，组词也都含「六」', () => {
    const sentence = sixContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('六')
    expect(sixContent.learn.words.length).toBeGreaterThan(0)
    for (const word of sixContent.learn.words) {
      expect(word.text).toContain('六')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(sixContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of sixContent.practice.tasks) {
      expect(task.distractors).not.toContain('六')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(sixContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是 六 → 六个 → 六只小蜜蜂', () => {
    expect(sixContent.write.strokeNames).toEqual(['点', '横', '撇', '点'])
    expect(sixContent.play.goal).toBe(3)
    expect(sixContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(sixContent.speak.levels.map((level) => level.text)).toEqual(['六', '六个', '六只小蜜蜂'])
  })
})
