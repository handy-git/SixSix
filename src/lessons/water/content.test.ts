import { describe, expect, it } from 'vitest'
import { waterContent } from './content'

describe('water lesson content', () => {
  it('拼句是 4–6 个汉字且包含「水」，组词也都含「水」', () => {
    const sentence = waterContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('水')
    expect(waterContent.learn.words.length).toBeGreaterThan(0)
    for (const word of waterContent.learn.words) {
      expect(word.text).toContain('水')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(waterContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of waterContent.practice.tasks) {
      expect(task.distractors).not.toContain('水')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(waterContent.practice.perRound)
    }
  })

  it('玩环节是自己家的乌鸦喝水：goal 为 3，不再用摘苹果的字段', () => {
    expect(waterContent.play.goal).toBe(3)
  })
})