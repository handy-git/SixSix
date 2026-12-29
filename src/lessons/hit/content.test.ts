import { describe, expect, it } from 'vitest'
import { hitContent } from './content'

const STANDARD_STROKE_NAMES = ['横', '竖钩', '提', '横', '竖钩']

describe('hit lesson content', () => {
  it('拼句是 4–6 个汉字且包含「打」，组词也都含「打」', () => {
    const sentence = hitContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('打')
    expect(hitContent.learn.words.length).toBeGreaterThan(0)
    for (const word of hitContent.learn.words) {
      expect(word.text).toContain('打')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(hitContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of hitContent.practice.tasks) {
      expect(task.distractors).not.toContain('打')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(hitContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(hitContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = hitContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('打')
    expect(levels[1]?.text).toBe(hitContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('打')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「打」连在一起', () => {
    expect(hitContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(hitContent.play.goal).toBeLessThanOrEqual(6)
    expect(hitContent.play.speech).toContain('“打”')
    expect(hitContent.learn.speech).toContain('打球的打')
    expect(hitContent.write.speech).toContain('打球的“打”')
    expect(hitContent.result.line).toContain('「打」')
    expect(hitContent.result.speech).toContain('“打”字')
  })
})
