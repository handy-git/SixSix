import { describe, expect, it } from 'vitest'
import { severalContent } from './content'

const STANDARD_STROKE_NAMES = ['撇', '横折弯钩']

describe('several lesson content', () => {
  it('拼句是 4–6 个汉字且包含「几」，组词也都含「几」', () => {
    const sentence = severalContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('几')
    expect(severalContent.learn.words.length).toBeGreaterThan(0)
    for (const word of severalContent.learn.words) {
      expect(word.text).toContain('几')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(severalContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of severalContent.practice.tasks) {
      expect(task.distractors).not.toContain('几')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(severalContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(severalContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = severalContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('几')
    expect(levels[1]?.text).toBe(severalContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('几')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「几」连在一起', () => {
    expect(severalContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(severalContent.play.goal).toBeLessThanOrEqual(6)
    expect(severalContent.play.speech).toContain('“几”')
    expect(severalContent.learn.speech).toContain('几个的几')
    expect(severalContent.write.speech).toContain('几个的“几”')
    expect(severalContent.result.line).toContain('「几」')
    expect(severalContent.result.speech).toContain('“几”字')
  })
})
