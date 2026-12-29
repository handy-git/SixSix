import { describe, expect, it } from 'vitest'
import { deContent } from './content'

const STANDARD_STROKE_NAMES = ['撇', '竖', '横折', '横', '横', '撇', '横折钩', '点']

describe('de lesson content', () => {
  it('句子 4–6 个纯汉字且含「的」，组词都含本字', () => {
    const sentence = deContent.learn.sentence
    expect([...sentence]).toHaveLength(5)
    expect(/^[\u4e00-\u9fff]+$/.test(sentence)).toBe(true)
    expect(sentence).toContain('的')
    for (const word of deContent.learn.words) {
      expect(word.text).toContain('的')
    }
  })

  it('练环节三题题型齐全，干扰字互不重复且不含目标字', () => {
    const tasks = deContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors).not.toContain('的')
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(deContent.practice.perRound)
    }
  })

  it('笔顺名称与标准列表逐项一致', () => {
    expect(deContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('玩环节目标次数在 1–6 之间', () => {
    expect(deContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(deContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为字、词、句三级，文本含本字', () => {
    const levels = deContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe('的')
    expect(levels[1]!.text).toContain('的')
    expect(levels[2]!.text).toContain('的')
    expect(deContent.speak.successLine).toBe('都读对啦！')
  })
})
