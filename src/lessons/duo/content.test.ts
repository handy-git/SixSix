import { describe, expect, it } from 'vitest'
import { duoContent } from './content'

const STROKE_NAMES = ['撇', '横折弯', '横', '竖', '撇', '捺']

describe('duo lesson content', () => {
  it('句子 4–6 个纯汉字且包含「朵」，组词都含本字', () => {
    expect([...duoContent.learn.sentence].length).toBeGreaterThanOrEqual(4)
    expect([...duoContent.learn.sentence].length).toBeLessThanOrEqual(6)
    expect(duoContent.learn.sentence).toContain('朵')
    for (const word of duoContent.learn.words) {
      expect(word.text).toContain('朵')
    }
  })

  it('练环节三种题型齐全，每题干扰字互不重复、不含目标字且够 4 个选项', () => {
    const tasks = duoContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.distractors).not.toContain('朵')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(duoContent.practice.perRound)
    }
  })

  it('笔画名与标准列表逐项一致，共 6 笔', () => {
    expect(duoContent.write.strokeNames).toEqual(STROKE_NAMES)
  })

  it('玩环节目标次数不超过 6', () => {
    expect(duoContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(duoContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句三级，文本含本字', () => {
    const levels = duoContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe('朵')
    expect(levels[1]!.text).toBe(duoContent.learn.words[0]!.text)
    expect(levels[2]!.text).toContain('朵')
    expect(duoContent.speak.successLine).toBe('都读对啦！')
  })

  it('五步和结算始终把花朵和目标字「朵」连在一起', () => {
    expect(duoContent.play.speech).toContain('花朵的「朵」')
    expect(duoContent.learn.speech).toContain('花朵的朵')
    expect(duoContent.write.speech).toContain('花朵的“朵”')
    expect(duoContent.result.line).toContain('「朵」')
    expect(duoContent.result.speech).toContain('“朵”字')
  })
})
