import { describe, expect, it } from 'vitest'
import { fourContent } from './content'

describe('four lesson content', () => {
  it('拼句是 4–6 个汉字且包含「四」，组词也都含「四」', () => {
    const sentence = fourContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('四')
    expect(fourContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fourContent.learn.words) {
      expect(word.text).toContain('四')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fourContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fourContent.practice.tasks) {
      expect(task.distractors).not.toContain('四')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fourContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是 四 → 四个 → 四只小鼓响', () => {
    expect(fourContent.write.strokeNames).toEqual(['竖', '横折', '撇', '竖弯', '横'])
    expect(fourContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(fourContent.play.goal).toBeLessThanOrEqual(6)
    expect(fourContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(fourContent.speak.levels.map((level) => level.text)).toEqual(['四', '四个', '四只小鼓响'])
  })
})
