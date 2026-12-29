import { describe, expect, it } from 'vitest'
import { openContent } from './content'

describe('open lesson content', () => {
  it('拼句是 4–6 个汉字且包含「开」，组词也都含「开」', () => {
    const sentence = openContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('开')
    expect(openContent.learn.words.length).toBeGreaterThan(0)
    for (const word of openContent.learn.words) {
      expect(word.text).toContain('开')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(openContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of openContent.practice.tasks) {
      expect(task.distractors).not.toContain('开')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(openContent.practice.perRound)
    }
  })

  it('写环节笔画名与标准列表一致，玩环节 goal 为 3', () => {
    expect(openContent.write.strokeNames).toEqual(['横', '横', '撇', '竖'])
    expect(openContent.play.goal).toBe(3)
  })

  it('说环节为单字、词语、短句三级，文本都含本字', () => {
    expect(openContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    for (const level of openContent.speak.levels) {
      expect(level.text).toContain('开')
    }
  })
})
