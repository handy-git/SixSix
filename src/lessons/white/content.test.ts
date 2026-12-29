import { describe, expect, it } from 'vitest'
import { whiteContent } from './content'

describe('white lesson content', () => {
  it('拼句是 4–6 个汉字且包含「白」，组词也都含「白」', () => {
    const sentence = whiteContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('白')
    expect(whiteContent.learn.words.length).toBeGreaterThan(0)
    for (const word of whiteContent.learn.words) {
      expect(word.text).toContain('白')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(whiteContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of whiteContent.practice.tasks) {
      expect(task.distractors).not.toContain('白')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(whiteContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是白 → 白云 → 白白的云朵', () => {
    expect(whiteContent.write.strokeNames).toEqual(['撇', '竖', '横折', '横', '横'])
    expect(whiteContent.play.goal).toBe(3)
    expect(whiteContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(whiteContent.speak.levels.map((level) => level.text)).toEqual(['白', '白云', '白白的云朵。'])
  })
})
