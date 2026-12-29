import { describe, expect, it } from 'vitest'
import { knifeContent } from './content'

describe('knife lesson 内容规则', () => {
  it('句子 4–6 个纯汉字且包含本字，组词都含本字', () => {
    const chars = [...knifeContent.learn.sentence]
    expect(chars.length).toBeGreaterThanOrEqual(4)
    expect(chars.length).toBeLessThanOrEqual(6)
    expect(knifeContent.learn.sentence).toContain(knifeContent.char)
    for (const word of knifeContent.learn.words) {
      expect(word.text).toContain(knifeContent.char)
    }
  })

  it('三道题分别是听音 / 看图 / 看字形，干扰字互不重复且不含目标字', () => {
    const tasks = knifeContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.distractors).not.toContain(knifeContent.char)
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(knifeContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致，玩法目标次数不超过 6', () => {
    expect(knifeContent.write.strokeNames).toEqual(['横折钩', '撇'])
    expect(knifeContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(knifeContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句三级，文本都围绕本字', () => {
    const levels = knifeContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe(knifeContent.char)
    expect(levels[1]!.text).toBe(knifeContent.learn.words[0]!.text)
    expect(levels[2]!.text).toContain(knifeContent.char)
  })

  it('五步和结算都把小刀和目标字「刀」连在一起', () => {
    expect(knifeContent.play.speech).toContain('“刀”')
    expect(knifeContent.learn.speech).toContain('小刀的刀')
    expect(knifeContent.write.speech).toContain('小刀的“刀”')
    expect(knifeContent.result.line).toContain('「刀」')
    expect(knifeContent.result.speech).toContain('“刀”字')
  })
})
