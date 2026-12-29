import { describe, expect, it } from 'vitest'
import { horseContent } from './content'

describe('horse lesson 内容规则', () => {
  it('句子 4–6 个纯汉字且包含本字，组词都含本字', () => {
    const chars = [...horseContent.learn.sentence]
    expect(chars.length).toBeGreaterThanOrEqual(4)
    expect(chars.length).toBeLessThanOrEqual(6)
    expect(horseContent.learn.sentence).toContain(horseContent.char)
    for (const word of horseContent.learn.words) {
      expect(word.text).toContain(horseContent.char)
    }
  })

  it('三道题分别是听音 / 看图 / 看字形，干扰字互不重复且不含目标字', () => {
    const tasks = horseContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.distractors).not.toContain(horseContent.char)
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(horseContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致，玩法目标次数不超过 6', () => {
    expect(horseContent.write.strokeNames).toEqual(['横折', '竖折折钩', '横'])
    expect(horseContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(horseContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句三级，文本都围绕本字', () => {
    const levels = horseContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe(horseContent.char)
    expect(levels[1]!.text).toBe(horseContent.learn.words[0]!.text)
    expect(levels[2]!.text).toContain(horseContent.char)
  })

  it('五步和结算都把小马和目标字「马」连在一起', () => {
    expect(horseContent.play.speech).toContain('小马')
    expect(horseContent.learn.speech).toContain('小马的马')
    expect(horseContent.write.speech).toContain('小马的“马”')
    expect(horseContent.result.line).toContain('「马」')
    expect(horseContent.result.speech).toContain('“马”')
  })
})
