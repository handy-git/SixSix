import { describe, expect, it } from 'vitest'
import { flowerContent } from './content'

const STANDARD_STROKE_NAMES = ['横', '竖', '竖', '撇', '竖', '撇', '竖弯钩']

describe('flower lesson content', () => {
  it('拼句是 4–6 个汉字且包含「花」，组词也都含「花」', () => {
    const sentence = flowerContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('花')
    expect(flowerContent.learn.words.length).toBeGreaterThan(0)
    for (const word of flowerContent.learn.words) {
      expect(word.text).toContain('花')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(flowerContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of flowerContent.practice.tasks) {
      expect(task.distractors).not.toContain('花')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(flowerContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(flowerContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = flowerContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('花')
    expect(levels[1]?.text).toBe(flowerContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('花')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「花」连在一起', () => {
    expect(flowerContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(flowerContent.play.goal).toBeLessThanOrEqual(6)
    expect(flowerContent.play.speech).toContain('“花”')
    expect(flowerContent.learn.speech).toContain('花朵的花')
    expect(flowerContent.write.speech).toContain('花朵的“花”')
    expect(flowerContent.result.line).toContain('「花」')
    expect(flowerContent.result.speech).toContain('“花”字')
  })
})
