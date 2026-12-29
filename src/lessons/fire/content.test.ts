import { describe, expect, it } from 'vitest'
import { fireContent } from './content'

describe('fire lesson content', () => {
  it('拼句是 4–6 个汉字且包含「火」，组词也都含「火」', () => {
    const sentence = fireContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('火')
    expect(fireContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fireContent.learn.words) {
      expect(word.text).toContain('火')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fireContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fireContent.practice.tasks) {
      expect(task.distractors).not.toContain('火')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fireContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺一致：点、撇、撇、捺', () => {
    expect(fireContent.write.strokeNames).toEqual(['点', '撇', '撇', '捺'])
  })

  it('玩环节 goal 不超过 6', () => {
    expect(fireContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(fireContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为单字、词语、短句三级，文本都含本字', () => {
    expect(fireContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(fireContent.speak.levels[0]!.text).toBe('火')
    expect(fireContent.speak.levels[1]!.text).toContain('火')
    expect(fireContent.speak.levels[2]!.text).toContain('火')
  })
})
