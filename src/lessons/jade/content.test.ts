import { describe, expect, it } from 'vitest'
import { jadeContent } from './content'

describe('jade lesson content', () => {
  it('拼句是 4–6 个汉字且包含「玉」，组词也都含「玉」', () => {
    const sentence = jadeContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('玉')
    expect(jadeContent.learn.words.length).toBeGreaterThan(0)
    for (const word of jadeContent.learn.words) {
      expect(word.text).toContain('玉')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(jadeContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of jadeContent.practice.tasks) {
      expect(task.distractors).not.toContain('玉')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(jadeContent.practice.perRound)
    }
  })

  it('笔顺名与下发标准列表一致，玩环节 goal 不超过 6', () => {
    expect(jadeContent.write.strokeNames).toEqual(['横', '横', '竖', '横', '点'])
    expect(jadeContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(jadeContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定单字 → 词语 → 短句，三级文本都含本字', () => {
    expect(jadeContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    for (const level of jadeContent.speak.levels) {
      expect(level.text).toContain('玉')
    }
    expect(jadeContent.speak.levels[1]!.text).toBe(jadeContent.learn.words[0]!.text)
  })
})
