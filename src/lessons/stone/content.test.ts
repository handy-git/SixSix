import { describe, expect, it } from 'vitest'
import { stoneContent } from './content'

describe('stone lesson content', () => {
  it('拼句是 4–6 个汉字且包含「石」，组词也都含「石」', () => {
    const sentence = stoneContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('石')
    expect(stoneContent.learn.words.length).toBeGreaterThan(0)
    for (const word of stoneContent.learn.words) {
      expect(word.text).toContain('石')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(stoneContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of stoneContent.practice.tasks) {
      expect(task.distractors).not.toContain('石')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(stoneContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是石 → 石头 → 捡起小石头', () => {
    expect(stoneContent.write.strokeNames).toEqual(['横', '撇', '竖', '横折', '横'])
    expect(stoneContent.play.goal).toBe(3)
    expect(stoneContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(stoneContent.speak.levels.map((level) => level.text)).toEqual(['石', '石头', '捡起小石头'])
  })
})
