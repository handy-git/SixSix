import { describe, expect, it } from 'vitest'
import { geContent } from './content'

describe('ge lesson content', () => {
  it('拼句是 4–6 个汉字且包含「个」，组词也都含「个」', () => {
    const sentence = geContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('个')
    expect(geContent.learn.words.length).toBeGreaterThan(0)
    for (const word of geContent.learn.words) {
      expect(word.text).toContain('个')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(geContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of geContent.practice.tasks) {
      expect(task.distractors).not.toContain('个')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(geContent.practice.perRound)
    }
  })

  it('写环节是三笔撇捺竖，说环节是 个 → 一个 → 一个红苹果', () => {
    expect(geContent.write.strokeNames).toEqual(['撇', '捺', '竖'])
    expect(geContent.play.goal).toBe(3)
    expect(geContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(geContent.speak.levels.map((level) => level.text)).toEqual(['个', '一个', '一个红苹果。'])
  })
})
