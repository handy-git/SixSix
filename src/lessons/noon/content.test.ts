import { describe, expect, it } from 'vitest'
import { noonContent } from './content'

describe('noon lesson content', () => {
  it('拼句是 4–6 个汉字且包含「午」，组词也都含「午」', () => {
    const sentence = noonContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('午')
    expect(noonContent.learn.words.length).toBeGreaterThan(0)
    for (const word of noonContent.learn.words) {
      expect(word.text).toContain('午')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(noonContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of noonContent.practice.tasks) {
      expect(task.distractors).not.toContain('午')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(noonContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是 午 → 中午 → 中午吃午饭', () => {
    expect(noonContent.write.strokeNames).toEqual(['撇', '横', '横', '竖'])
    expect(noonContent.play.goal).toBe(3)
    expect(noonContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(noonContent.speak.levels.map((level) => level.text)).toEqual(['午', '中午', '中午吃午饭'])
  })
})
