import { describe, expect, it } from 'vitest'
import { fruitContent } from './content'

const STANDARD_STROKES = ['竖', '横折', '横', '横', '横', '竖', '撇', '捺']

describe('fruit lesson 内容校验', () => {
  it('认环节句子 4–6 个纯汉字且包含「果」，组词都含本字', () => {
    const sentence = fruitContent.learn.sentence
    expect([...sentence]).toHaveLength(6)
    expect(sentence).toMatch(/^[\u4e00-\u9fff]+$/)
    expect(sentence).toContain('果')
    for (const word of fruitContent.learn.words) {
      expect(word.text).toContain('果')
    }
  })

  it('练环节三题题型固定，干扰字互不重复、不含目标字且够 4 个选项', () => {
    const tasks = fruitContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(task.distractors).not.toContain('果')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fruitContent.practice.perRound)
    }
  })

  it('写环节笔画名与标准列表逐项一致', () => {
    expect(fruitContent.write.strokeNames).toEqual(STANDARD_STROKES)
  })

  it('玩环节目标次数不超过 6', () => {
    expect(fruitContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(fruitContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句三级，文本都指向「果」', () => {
    const levels = fruitContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    const [charLevel, wordLevel, sentenceLevel] = levels
    expect(charLevel?.text).toBe('果')
    expect(wordLevel?.text).toBe('水果')
    expect(sentenceLevel?.text).toContain('果')
    expect(fruitContent.speak.successLine).toBe('都读对啦！')
  })

  it('五步和结算都把果园与目标字「果」连在一起', () => {
    expect(fruitContent.play.speech).toContain('水果的「果」')
    expect(fruitContent.learn.speech).toContain('水果的果')
    expect(fruitContent.write.speech).toContain('水果的“果”')
    expect(fruitContent.result.line).toContain('「果」')
    expect(fruitContent.result.speech).toContain('“果”字')
  })
})
