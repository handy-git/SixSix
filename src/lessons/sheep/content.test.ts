import { describe, expect, it } from 'vitest'
import { sheepContent } from './content'

describe('sheep lesson 内容规则', () => {
  it('句子 4–6 个纯汉字且包含本字，组词都含本字', () => {
    const chars = [...sheepContent.learn.sentence]
    expect(chars.length).toBeGreaterThanOrEqual(4)
    expect(chars.length).toBeLessThanOrEqual(6)
    expect(sheepContent.learn.sentence).toContain(sheepContent.char)
    for (const word of sheepContent.learn.words) {
      expect(word.text).toContain(sheepContent.char)
    }
  })

  it('三道题分别是听音 / 看图 / 看字形，干扰字互不重复且不含目标字', () => {
    const tasks = sheepContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.distractors).not.toContain(sheepContent.char)
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(sheepContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致，玩法目标次数不超过 6', () => {
    expect(sheepContent.write.strokeNames).toEqual(['点', '撇', '横', '横', '横', '竖'])
    expect(sheepContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(sheepContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句三级，文本都围绕本字', () => {
    const levels = sheepContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe(sheepContent.char)
    expect(levels[1]!.text).toBe(sheepContent.learn.words[0]!.text)
    expect(levels[2]!.text).toContain(sheepContent.char)
  })

  it('五步和结算都把小羊和目标字「羊」连在一起', () => {
    expect(sheepContent.play.speech).toContain('“羊”')
    expect(sheepContent.learn.speech).toContain('小羊的羊')
    expect(sheepContent.write.speech).toContain('小羊的“羊”')
    expect(sheepContent.result.line).toContain('「羊」')
    expect(sheepContent.result.speech).toContain('“羊”字')
  })
})
