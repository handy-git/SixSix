import { describe, expect, it } from 'vitest'
import { riceContent } from './content'

describe('rice lesson content', () => {
  it('句子 4–6 个汉字且包含「米」，组词也都含「米」', () => {
    const chars = [...riceContent.learn.sentence]
    expect(chars.length).toBeGreaterThanOrEqual(4)
    expect(chars.length).toBeLessThanOrEqual(6)
    expect(riceContent.learn.sentence).toContain('米')
    for (const word of riceContent.learn.words) {
      expect(word.text).toContain('米')
    }
  })

  it('练题依次是 listen/picture/shape，干扰字互不重复且不含目标字', () => {
    const tasks = riceContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors).not.toContain('米')
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(riceContent.practice.perRound)
    }
  })

  it('笔顺名与标准列表逐项一致，共 6 笔', () => {
    expect(riceContent.write.strokeNames).toEqual(['点', '撇', '横', '竖', '撇', '捺'])
  })

  it('玩环节目标次数不超过 6', () => {
    expect(riceContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(riceContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为字→词→句三级，文本都含「米」', () => {
    const levels = riceContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe('米')
    expect(levels[1]!.text).toBe('大米')
    expect(levels[2]!.text).toContain('米')
  })
})
