import { describe, expect, it } from 'vitest'
import { boyContent } from './content'

const STANDARD_STROKE_NAMES = ['竖', '横折', '横', '竖', '横', '横折钩', '撇']

describe('boy lesson content', () => {
  it('拼句是 4–6 个汉字且包含「男」，组词也都含「男」', () => {
    const sentence = boyContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('男')
    expect(boyContent.learn.words.length).toBeGreaterThan(0)
    for (const word of boyContent.learn.words) {
      expect(word.text).toContain('男')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(boyContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of boyContent.practice.tasks) {
      expect(task.distractors).not.toContain('男')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(boyContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(boyContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = boyContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('男')
    expect(levels[1]?.text).toBe(boyContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('男')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「男」连在一起', () => {
    expect(boyContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(boyContent.play.goal).toBeLessThanOrEqual(6)
    expect(boyContent.play.speech).toContain('“男”')
    expect(boyContent.learn.speech).toContain('男孩的男')
    expect(boyContent.write.speech).toContain('男孩的“男”')
    expect(boyContent.result.line).toContain('「男」')
    expect(boyContent.result.speech).toContain('“男”字')
  })
})
