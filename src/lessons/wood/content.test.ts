import { describe, expect, it } from 'vitest'
import { woodContent } from './content'

describe('wood lesson content', () => {
  it('拼句是 4–6 个汉字且包含「木」，组词也都含「木」', () => {
    const sentence = woodContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('木')
    expect(woodContent.learn.words.length).toBeGreaterThan(0)
    for (const word of woodContent.learn.words) {
      expect(word.text).toContain('木')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(woodContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of woodContent.practice.tasks) {
      expect(task.distractors).not.toContain('木')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(woodContent.practice.perRound)
    }
  })

  it('写环节笔画名与标准列表逐项一致：横、竖、撇、捺', () => {
    expect(woodContent.write.strokeNames).toEqual(['横', '竖', '撇', '捺'])
  })

  it('玩环节 goal 不超过 6', () => {
    expect(woodContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(woodContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为单字、词语、短句三级，文本含本字', () => {
    const levels = woodContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe('木')
    expect(levels[1]!.text).toContain('木')
    expect(levels[2]!.text).toContain('木')
    for (const level of levels) {
      expect(level.speech).toContain(level.text.replace(/。$/u, ''))
    }
  })
})
