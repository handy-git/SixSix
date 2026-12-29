import { describe, expect, it } from 'vitest'
import { faceContent } from './content'

const STANDARD_STROKE_NAMES = ['横', '撇', '竖', '横折', '竖', '竖', '横', '横', '横']

describe('face lesson content', () => {
  it('拼句是 4–6 个汉字且包含「面」，组词也都含「面」', () => {
    const sentence = faceContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('面')
    expect(faceContent.learn.words.length).toBeGreaterThan(0)
    for (const word of faceContent.learn.words) {
      expect(word.text).toContain('面')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(faceContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of faceContent.practice.tasks) {
      expect(task.distractors).not.toContain('面')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(faceContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(faceContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = faceContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('面')
    expect(levels[1]?.text).toBe(faceContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('面')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「面」连在一起', () => {
    expect(faceContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(faceContent.play.goal).toBeLessThanOrEqual(6)
    expect(faceContent.play.speech).toContain('“面”')
    expect(faceContent.learn.speech).toContain('面包的面')
    expect(faceContent.write.speech).toContain('面包的“面”')
    expect(faceContent.result.line).toContain('「面」')
    expect(faceContent.result.speech).toContain('“面”字')
  })
})
