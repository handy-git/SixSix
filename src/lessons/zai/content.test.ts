import { describe, expect, it } from 'vitest'
import { zaiContent } from './content'

describe('zai lesson content', () => {
  it('拼句是 4–6 个汉字且包含「在」，组词也都含「在」', () => {
    const sentence = zaiContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('在')
    expect(zaiContent.learn.words.length).toBeGreaterThan(0)
    for (const word of zaiContent.learn.words) {
      expect(word.text).toContain('在')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(zaiContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of zaiContent.practice.tasks) {
      expect(task.distractors).not.toContain('在')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(zaiContent.practice.perRound)
    }
  })

  it('写环节是六笔，说环节是在 → 现在 → 小兔在草地上', () => {
    expect(zaiContent.write.strokeNames).toEqual(['横', '撇', '竖', '横', '竖', '横'])
    expect(zaiContent.play.goal).toBe(3)
    expect(zaiContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(zaiContent.speak.levels.map((level) => level.text)).toEqual(['在', '现在', '小兔在草地上'])
  })
})
