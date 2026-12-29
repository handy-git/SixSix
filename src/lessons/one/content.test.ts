import { describe, expect, it } from 'vitest'
import { oneContent } from './content'

describe('one lesson content', () => {
  it('拼句是 4–6 个汉字且包含「一」，组词也都含「一」', () => {
    const sentence = oneContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('一')
    expect(oneContent.learn.words.length).toBeGreaterThan(0)
    for (const word of oneContent.learn.words) {
      expect(word.text).toContain('一')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(oneContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of oneContent.practice.tasks) {
      expect(task.distractors).not.toContain('一')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(oneContent.practice.perRound)
    }
  })

  it('写环节笔画名与标准列表完全一致：只有一笔「横」', () => {
    expect(oneContent.write.strokeNames).toEqual(['横'])
  })

  it('玩环节 goal 不超过 6，说环节固定字/词/句三级', () => {
    expect(oneContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(oneContent.play.goal).toBeLessThanOrEqual(6)
    expect(oneContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(oneContent.speak.levels[0]!.text).toBe('一')
    expect(oneContent.speak.levels[1]!.text).toContain('一')
    expect(oneContent.speak.levels[2]!.text).toContain('一')
  })
})
