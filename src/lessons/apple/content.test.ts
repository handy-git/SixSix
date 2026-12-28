import { describe, expect, it } from 'vitest'
import { appleContent } from './content'

describe('apple lesson practice tasks', () => {
  it('三种题型的提示都明确指向苹果的“苹”字，且不用“果”做干扰字', () => {
    const tasks = appleContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.speech).toContain('苹果')
      expect(task.speech).toContain('“苹”字')
      expect(task.distractors).not.toContain('果')
      expect(task.distractors).not.toContain('苹')
    }
  })

  it('每题的干扰字互不重复，且足够撑起每轮 4 个选项', () => {
    for (const task of appleContent.practice.tasks) {
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(appleContent.practice.perRound)
    }
  })

  it('五步和结算始终把苹果和目标字“苹”连在一起', () => {
    expect(appleContent.play.speech).toContain('苹果的「苹」')
    expect(appleContent.learn.speech).toContain('苹果的苹')
    expect(appleContent.write.speech).toContain('苹果的“苹”')
    expect(appleContent.result.line).toContain('「苹」')
    expect(appleContent.result.speech).toContain('“苹”字')
  })
})
