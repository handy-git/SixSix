import { describe, expect, it } from 'vitest'
import { workContent } from './content'

const STANDARD_STROKE_NAMES = ['横', '竖', '横']

describe('work lesson content', () => {
  it('拼句是 4–6 个汉字且包含「工」，组词也都含「工」', () => {
    const sentence = workContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('工')
    expect(workContent.learn.words.length).toBeGreaterThan(0)
    for (const word of workContent.learn.words) {
      expect(word.text).toContain('工')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(workContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of workContent.practice.tasks) {
      expect(task.distractors).not.toContain('工')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(workContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致', () => {
    expect(workContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('说环节固定为单字 → 词语 → 短句，三级都含本字延伸', () => {
    const levels = workContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe('工')
    expect(levels[1]?.text).toBe(workContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain('工')
  })

  it('玩环节 goal 不超过 6，且各环节文案都把本字「工」连在一起', () => {
    expect(workContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(workContent.play.goal).toBeLessThanOrEqual(6)
    expect(workContent.play.speech).toContain('“工”')
    expect(workContent.learn.speech).toContain('工人的工')
    expect(workContent.write.speech).toContain('工人的“工”')
    expect(workContent.result.line).toContain('「工」')
    expect(workContent.result.speech).toContain('“工”字')
  })
})
