import { describe, expect, it } from 'vitest'
import { returnContent } from './content'

const STANDARD_STROKE_NAMES = ['竖', '横折', '竖', '横折', '横', '横']

describe('return lesson content', () => {
  it('拼句是 4–6 个汉字且包含「回」，组词也都含「回」', () => {
    const sentence = returnContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('回')
    expect(returnContent.learn.words.length).toBeGreaterThan(0)
    for (const word of returnContent.learn.words) {
      expect(word.text).toContain('回')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(returnContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of returnContent.practice.tasks) {
      expect(task.distractors).not.toContain('回')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(returnContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(returnContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = returnContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('回')
    expect(levels[1]?.text).toBe(returnContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('回')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「回」连在一起', () => {
    expect(returnContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(returnContent.play.goal).toBeLessThanOrEqual(6)
    expect(returnContent.play.speech).toContain('“回”')
    expect(returnContent.learn.speech).toContain('回来的回')
    expect(returnContent.write.speech).toContain('回来的“回”')
    expect(returnContent.result.line).toContain('「回」')
    expect(returnContent.result.speech).toContain('“回”字')
  })
})
