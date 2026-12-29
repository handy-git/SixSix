import { describe, expect, it } from 'vitest'
import { sitContent } from './content'

const STANDARD_STROKE_NAMES = ['撇', '点', '撇', '点', '横', '竖', '横']

describe('sit lesson content', () => {
  it('拼句是 4–6 个汉字且包含「坐」，组词也都含「坐」', () => {
    const sentence = sitContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('坐')
    expect(sitContent.learn.words.length).toBeGreaterThan(0)
    for (const word of sitContent.learn.words) {
      expect(word.text).toContain('坐')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(sitContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of sitContent.practice.tasks) {
      expect(task.distractors).not.toContain('坐')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(sitContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(sitContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = sitContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('坐')
    expect(levels[1]?.text).toBe(sitContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('坐')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「坐」连在一起', () => {
    expect(sitContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(sitContent.play.goal).toBeLessThanOrEqual(6)
    expect(sitContent.play.speech).toContain('“坐”')
    expect(sitContent.learn.speech).toContain('坐下的坐')
    expect(sitContent.write.speech).toContain('坐下的“坐”')
    expect(sitContent.result.line).toContain('「坐」')
    expect(sitContent.result.speech).toContain('“坐”字')
  })
})
