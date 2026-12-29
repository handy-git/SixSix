import { describe, expect, it } from 'vitest'
import { fiveContent } from './content'

describe('five lesson content', () => {
  it('拼句是 4–6 个汉字且包含「五」，组词也都含「五」', () => {
    const sentence = fiveContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('五')
    expect(fiveContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fiveContent.learn.words) {
      expect(word.text).toContain('五')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fiveContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fiveContent.practice.tasks) {
      expect(task.distractors).not.toContain('五')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fiveContent.practice.perRound)
    }
  })

  it('写环节是横、竖、横折、横，说环节是 五 → 五个 → 五只蝴蝶飞', () => {
    expect(fiveContent.write.strokeNames).toEqual(['横', '竖', '横折', '横'])
    expect(fiveContent.play.goal).toBe(5)
    expect(fiveContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(fiveContent.speak.levels.map((level) => level.text)).toEqual(['五', '五个', '五只蝴蝶飞'])
  })
})
