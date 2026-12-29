import { describe, expect, it } from 'vitest'
import { haveContent } from './content'

describe('have lesson content', () => {
  it('拼句是 4–6 个汉字且包含「有」，组词也都含「有」', () => {
    const sentence = haveContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('有')
    expect(haveContent.learn.words.length).toBeGreaterThan(0)
    for (const word of haveContent.learn.words) {
      expect(word.text).toContain('有')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(haveContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of haveContent.practice.tasks) {
      expect(task.distractors).not.toContain('有')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(haveContent.practice.perRound)
    }
  })

  it('玩环节 goal 为 3，写环节六笔笔顺与下发标准一致', () => {
    expect(haveContent.play.goal).toBe(3)
    expect(haveContent.write.strokeNames).toEqual(['横', '撇', '竖', '横折钩', '横', '横'])
  })

  it('说环节是 有 → 没有 → 我有一双小手', () => {
    expect(haveContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(haveContent.speak.levels.map((level) => level.text)).toEqual(['有', '没有', '我有一双小手。'])
  })
})
