import { describe, expect, it } from 'vitest'
import { headContent } from './content'

describe('head lesson content', () => {
  it('句子 4–6 个汉字且含「头」，组词都含目标字', () => {
    const chars = [...headContent.learn.sentence]
    expect(chars.length).toBeGreaterThanOrEqual(4)
    expect(chars.length).toBeLessThanOrEqual(6)
    expect(headContent.learn.sentence).toContain('头')
    for (const word of headContent.learn.words) {
      expect(word.text).toContain('头')
    }
  })

  it('练环节三种题型齐全，干扰字互不重复且不含目标字', () => {
    const tasks = headContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(headContent.practice.perRound)
      expect(task.distractors).not.toContain('头')
    }
  })

  it('笔顺名与标准五笔完全一致', () => {
    expect(headContent.write.strokeNames).toEqual(['点', '点', '横', '撇', '点'])
  })

  it('玩环节目标次数不超过 6，说环节三级齐全', () => {
    expect(headContent.play.goal).toBeLessThanOrEqual(6)
    expect(headContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(headContent.speak.levels[0]!.text).toBe('头')
    expect(headContent.speak.levels[1]!.text).toBe('头发')
    expect(headContent.speak.levels[2]!.text).toContain('头')
  })
})
