import { describe, expect, it } from 'vitest'
import { fatherContent } from './content'

describe('father lesson content', () => {
  it('拼句是 4–6 个汉字且包含「父」，组词也都含「父」', () => {
    const sentence = fatherContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('父')
    expect(fatherContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fatherContent.learn.words) {
      expect(word.text).toContain('父')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fatherContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fatherContent.practice.tasks) {
      expect(task.distractors).not.toContain('父')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fatherContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是父 → 父亲 → 父亲爱宝宝', () => {
    expect(fatherContent.write.strokeNames).toEqual(['撇', '点', '撇', '捺'])
    expect(fatherContent.play.goal).toBe(3)
    expect(fatherContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(fatherContent.speak.levels.map((level) => level.text)).toEqual(['父', '父亲', '父亲爱宝宝'])
  })
})
