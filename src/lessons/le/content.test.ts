import { describe, expect, it } from 'vitest'
import { leContent } from './content'

describe('le lesson content', () => {
  it('拼句是 4–6 个汉字且包含「了」，组词也都含「了」', () => {
    const sentence = leContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('了')
    expect(leContent.learn.words.length).toBeGreaterThan(0)
    for (const word of leContent.learn.words) {
      expect(word.text).toContain('了')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(leContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of leContent.practice.tasks) {
      expect(task.distractors).not.toContain('了')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(leContent.practice.perRound)
    }
  })

  it('写环节是两笔横撇、竖钩，说环节是 了 → 好了 → 花儿开了', () => {
    expect(leContent.write.strokeNames).toEqual(['横撇', '竖钩'])
    expect(leContent.play.goal).toBe(3)
    expect(leContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(leContent.speak.levels.map((level) => level.text)).toEqual(['了', '好了', '花儿开了'])
  })
})
