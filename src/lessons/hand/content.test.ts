import { describe, expect, it } from 'vitest'
import { handContent } from './content'

describe('hand lesson content', () => {
  it('拼句是 4–6 个汉字且包含「手」，组词也都含「手」', () => {
    const sentence = handContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('手')
    expect(handContent.learn.words.length).toBeGreaterThan(0)
    for (const word of handContent.learn.words) {
      expect(word.text).toContain('手')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(handContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of handContent.practice.tasks) {
      expect(task.distractors).not.toContain('手')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(handContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是手 → 小手 → 我有一双小手', () => {
    expect(handContent.write.strokeNames).toEqual(['撇', '横', '横', '竖钩'])
    expect(handContent.play.goal).toBeLessThanOrEqual(6)
    expect(handContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(handContent.speak.levels.map((level) => level.text)).toEqual(['手', '小手', '我有一双小手。'])
  })
})
