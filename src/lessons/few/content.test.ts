import { describe, expect, it } from 'vitest'
import { fewContent } from './content'

describe('few lesson content', () => {
  it('拼句是 4–6 个汉字且包含「少」，组词也都含「少」', () => {
    const sentence = fewContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('少')
    expect(fewContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fewContent.learn.words) {
      expect(word.text).toContain('少')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fewContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fewContent.practice.tasks) {
      expect(task.distractors).not.toContain('少')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fewContent.practice.perRound)
    }
  })

  it('玩环节 goal 为 3，且不超过 6', () => {
    expect(fewContent.play.goal).toBe(3)
    expect(fewContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('笔顺与标准笔画名完全一致：竖、撇、点、撇', () => {
    expect(fewContent.write.strokeNames).toEqual(['竖', '撇', '点', '撇'])
  })

  it('说环节固定为单字、词语、短句三级，文本都含「少」', () => {
    expect(fewContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    const [charLevel, wordLevel, sentenceLevel] = fewContent.speak.levels
    expect(charLevel?.text).toBe('少')
    expect(wordLevel?.text).toContain('少')
    expect(sentenceLevel?.text).toContain('少')
  })
})
