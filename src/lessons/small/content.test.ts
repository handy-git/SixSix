import { describe, expect, it } from 'vitest'
import { smallContent } from './content'

describe('small lesson content', () => {
  it('拼句是 4–6 个汉字且包含「小」，组词也都含「小」', () => {
    const sentence = smallContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('小')
    expect(smallContent.learn.words.length).toBeGreaterThan(0)
    for (const word of smallContent.learn.words) {
      expect(word.text).toContain('小')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(smallContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of smallContent.practice.tasks) {
      expect(task.distractors).not.toContain('小')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(smallContent.practice.perRound)
    }
  })

  it('玩环节 goal 为 3，且不超过 6', () => {
    expect(smallContent.play.goal).toBe(3)
    expect(smallContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('笔顺与标准笔画名完全一致：竖钩、撇、点', () => {
    expect(smallContent.write.strokeNames).toEqual(['竖钩', '撇', '点'])
  })

  it('说环节固定为单字、词语、短句三级，文本都含「小」', () => {
    expect(smallContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    const [charLevel, wordLevel, sentenceLevel] = smallContent.speak.levels
    expect(charLevel?.text).toBe('小')
    expect(wordLevel?.text).toContain('小')
    expect(sentenceLevel?.text).toContain('小')
  })
})
