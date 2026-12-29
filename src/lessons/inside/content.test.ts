import { describe, expect, it } from 'vitest'
import { insideContent } from './content'

const STANDARD_STROKE_NAMES = ['竖', '横折', '横', '横', '竖', '横', '横']

describe('inside lesson content', () => {
  it('拼句是 4–6 个汉字且包含「里」，组词也都含「里」', () => {
    const sentence = insideContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('里')
    expect(insideContent.learn.words.length).toBeGreaterThan(0)
    for (const word of insideContent.learn.words) {
      expect(word.text).toContain('里')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(insideContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of insideContent.practice.tasks) {
      expect(task.distractors).not.toContain('里')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(insideContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(insideContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = insideContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('里')
    expect(levels[1]?.text).toBe(insideContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('里')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「里」连在一起', () => {
    expect(insideContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(insideContent.play.goal).toBeLessThanOrEqual(6)
    expect(insideContent.play.speech).toContain('“里”')
    expect(insideContent.learn.speech).toContain('里面的里')
    expect(insideContent.write.speech).toContain('里面的“里”')
    expect(insideContent.result.line).toContain('「里」')
    expect(insideContent.result.speech).toContain('“里”字')
  })
})
