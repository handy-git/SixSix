import { describe, expect, it } from 'vitest'
import { compareContent } from './content'

describe('compare lesson 内容规则', () => {
  it('句子 4–6 个纯汉字且包含本字，组词都含本字', () => {
    const chars = [...compareContent.learn.sentence]
    expect(chars.length).toBeGreaterThanOrEqual(4)
    expect(chars.length).toBeLessThanOrEqual(6)
    expect(compareContent.learn.sentence).toContain(compareContent.char)
    for (const word of compareContent.learn.words) {
      expect(word.text).toContain(compareContent.char)
    }
  })

  it('三道题分别是听音 / 看图 / 看字形，干扰字互不重复且不含目标字', () => {
    const tasks = compareContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.distractors).not.toContain(compareContent.char)
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(compareContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致，玩法目标次数不超过 6', () => {
    expect(compareContent.write.strokeNames).toEqual(['横', '竖提', '撇', '竖弯钩'])
    expect(compareContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(compareContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句三级，文本都围绕本字', () => {
    const levels = compareContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe(compareContent.char)
    expect(levels[1]!.text).toBe(compareContent.learn.words[0]!.text)
    expect(levels[2]!.text).toContain(compareContent.char)
  })

  it('五步和结算都把比高矮和目标字「比」连在一起', () => {
    expect(compareContent.play.speech).toContain('比较的“比”')
    expect(compareContent.learn.speech).toContain('比较的比')
    expect(compareContent.write.speech).toContain('比较的“比”')
    expect(compareContent.result.line).toContain('「比」')
    expect(compareContent.result.speech).toContain('“比”')
  })
})
