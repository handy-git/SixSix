import { describe, expect, it } from 'vitest'
import { zhiContent } from './content'

describe('zhi 字包内容', () => {
  it('句子 4–6 个汉字且含本字，组词也都含本字', () => {
    const sentence = [...zhiContent.learn.sentence]
    expect(sentence.length).toBeGreaterThanOrEqual(4)
    expect(sentence.length).toBeLessThanOrEqual(6)
    expect(zhiContent.learn.sentence).toContain(zhiContent.char)
    for (const word of zhiContent.learn.words) {
      expect(word.text).toContain(zhiContent.char)
    }
  })

  it('三种题型按顺序排列，干扰字互不重复且够撑 4 个选项', () => {
    const tasks = zhiContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors).not.toContain(zhiContent.char)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(zhiContent.practice.perRound)
    }
  })

  it('笔画名与标准列表完全一致，玩环节目标次数不超过 6', () => {
    expect(zhiContent.write.strokeNames).toEqual(['竖', '横折', '横', '撇', '点'])
    expect(zhiContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为单字 → 词语 → 短句三级，文本都围绕一只小鸟', () => {
    const levels = zhiContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe(zhiContent.char)
    expect(levels[1]?.text).toBe(zhiContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain(zhiContent.char)
  })

  it('五步和结算都把小鸟主题和目标字「只」连在一起', () => {
    expect(zhiContent.play.speech).toContain('一只的“只”')
    expect(zhiContent.learn.speech).toContain('一只小鸟的只')
    expect(zhiContent.write.speech).toContain('一只小鸟的“只”')
    expect(zhiContent.result.line).toContain('「只」')
    expect(zhiContent.result.speech).toContain('“只”字')
  })
})
