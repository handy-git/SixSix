import { describe, expect, it } from 'vitest'
import { buContent } from './content'

describe('bu lesson content', () => {
  it('拼句是 4–6 个汉字且包含「不」，组词也都含「不」', () => {
    const sentence = buContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('不')
    expect(buContent.learn.words.length).toBeGreaterThan(0)
    for (const word of buContent.learn.words) {
      expect(word.text).toContain('不')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(buContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of buContent.practice.tasks) {
      expect(task.distractors).not.toContain('不')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(buContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是 不 → 不要 → 不要哭鼻子', () => {
    expect(buContent.write.strokeNames).toEqual(['横', '撇', '竖', '点'])
    expect(buContent.play.goal).toBe(3)
    expect(buContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(buContent.speak.levels.map((level) => level.text)).toEqual(['不', '不要', '不要哭鼻子'])
  })
})
