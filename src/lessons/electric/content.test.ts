import { describe, expect, it } from 'vitest'
import { electricContent } from './content'

describe('electric lesson content', () => {
  it('拼句是 4–6 个汉字且包含「电」，组词也都含「电」', () => {
    const sentence = electricContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('电')
    expect(electricContent.learn.words.length).toBeGreaterThan(0)
    for (const word of electricContent.learn.words) {
      expect(word.text).toContain('电')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(electricContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of electricContent.practice.tasks) {
      expect(task.distractors).not.toContain('电')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(electricContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是 电 → 电灯 → 电灯亮晶晶', () => {
    expect(electricContent.write.strokeNames).toEqual(['竖', '横折', '横', '横', '竖弯钩'])
    expect(electricContent.play.goal).toBe(3)
    expect(electricContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(electricContent.speak.levels.map((level) => level.text)).toEqual(['电', '电灯', '电灯亮晶晶'])
  })
})
