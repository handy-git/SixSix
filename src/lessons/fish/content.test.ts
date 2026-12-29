import { describe, expect, it } from 'vitest'
import { fishContent } from './content'

const STANDARD_STROKE_NAMES = ['撇', '横撇', '竖', '横折', '横', '竖', '横', '横']

describe('fish lesson content', () => {
  it('拼句是 4–6 个汉字且包含「鱼」，组词也都含「鱼」', () => {
    const sentence = fishContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('鱼')
    expect(fishContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fishContent.learn.words) {
      expect(word.text).toContain('鱼')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fishContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fishContent.practice.tasks) {
      expect(task.distractors).not.toContain('鱼')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fishContent.practice.perRound)
      expect(task.distractors.length).toBeGreaterThanOrEqual(4)
    }
  })

  it('笔画名与标准列表逐项一致', () => {
    expect(fishContent.write.strokeNames).toEqual(STANDARD_STROKE_NAMES)
  })

  it('玩环节 goal 不超过 6，说环节三级齐全且文本含本字', () => {
    expect(fishContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(fishContent.play.goal).toBeLessThanOrEqual(6)
    expect(fishContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(fishContent.speak.levels[0]!.text).toBe('鱼')
    expect(fishContent.speak.levels[1]!.text).toContain('鱼')
    expect(fishContent.speak.levels[2]!.text).toContain('鱼')
  })
})
