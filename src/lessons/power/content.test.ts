import { describe, expect, it } from 'vitest'
import { powerContent } from './content'

describe('power lesson content', () => {
  it('拼句是 4–6 个汉字且包含「力」，组词也都含「力」', () => {
    const sentence = powerContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('力')
    expect(powerContent.learn.words.length).toBeGreaterThan(0)
    for (const word of powerContent.learn.words) {
      expect(word.text).toContain('力')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(powerContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of powerContent.practice.tasks) {
      expect(task.distractors).not.toContain('力')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(powerContent.practice.perRound)
    }
  })

  it('写环节是两笔，说环节是力 → 力气 → 大力拔萝卜', () => {
    expect(powerContent.write.strokeNames).toEqual(['横折钩', '撇'])
    expect(powerContent.play.goal).toBe(3)
    expect(powerContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(powerContent.speak.levels.map((level) => level.text)).toEqual(['力', '力气', '大力拔萝卜'])
  })
})
