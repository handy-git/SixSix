import { describe, expect, it } from 'vitest'
import { sunContent } from './content'

describe('sun lesson content', () => {
  it('拼句是 4–6 个汉字且包含「日」，组词也都含「日」', () => {
    const sentence = sunContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('日')
    expect(sunContent.learn.words.length).toBeGreaterThan(0)
    for (const word of sunContent.learn.words) {
      expect(word.text).toContain('日')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(sunContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of sunContent.practice.tasks) {
      expect(task.distractors).not.toContain('日')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(sunContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是 日 → 日出 → 日出东方红', () => {
    expect(sunContent.write.strokeNames).toEqual(['竖', '横折', '横', '横'])
    expect(sunContent.play.goal).toBe(3)
    expect(sunContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(sunContent.speak.levels.map((level) => level.text)).toEqual(['日', '日出', '日出东方红'])
  })
})
