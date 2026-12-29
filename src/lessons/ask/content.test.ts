import { describe, expect, it } from 'vitest'
import { askContent } from './content'

describe('ask lesson content', () => {
  it('拼句是 4–6 个汉字且包含「问」，组词也都含「问」', () => {
    const sentence = askContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('问')
    expect(askContent.learn.words.length).toBeGreaterThan(0)
    for (const word of askContent.learn.words) {
      expect(word.text).toContain('问')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字，够撑起每轮 4 个选项', () => {
    expect(askContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of askContent.practice.tasks) {
      expect(task.distractors).not.toContain('问')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(askContent.practice.perRound)
    }
  })

  it('写环节六笔与标准笔画名一致，说环节是 问 → 问题 → 你问我答', () => {
    expect(askContent.write.strokeNames).toEqual(['点', '竖', '横折钩', '竖', '横折', '横'])
    expect(askContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(askContent.play.goal).toBeLessThanOrEqual(6)
    expect(askContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(askContent.speak.levels.map((level) => level.text)).toEqual(['问', '问题', '你问我答。'])
  })
})
