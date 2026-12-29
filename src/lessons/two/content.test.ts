import { describe, expect, it } from 'vitest'
import { twoContent } from './content'

describe('two lesson content', () => {
  it('拼句是 4–6 个汉字且包含「二」，组词也都含「二」', () => {
    const sentence = twoContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('二')
    expect(twoContent.learn.words.length).toBeGreaterThan(0)
    for (const word of twoContent.learn.words) {
      expect(word.text).toContain('二')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(twoContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of twoContent.practice.tasks) {
      expect(task.distractors).not.toContain('二')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(twoContent.practice.perRound)
    }
  })

  it('玩环节 goal 不超过 6，笔顺名与「二」两横一致', () => {
    expect(twoContent.play.goal).toBeLessThanOrEqual(6)
    expect(twoContent.write.strokeNames).toEqual(['横', '横'])
  })

  it('说环节是 单字 → 词语 → 短句 三级，文本都含本字', () => {
    expect(twoContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(twoContent.speak.levels[0]!.text).toBe('二')
    expect(twoContent.speak.levels[1]!.text).toContain('二')
    expect(twoContent.speak.levels[2]!.text).toContain('二')
  })
})
