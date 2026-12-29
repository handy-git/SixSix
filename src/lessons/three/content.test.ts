import { describe, expect, it } from 'vitest'
import { threeContent } from './content'

describe('three lesson content', () => {
  it('拼句是 4–6 个汉字且包含「三」，组词也都含「三」', () => {
    const sentence = threeContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('三')
    expect(threeContent.learn.words.length).toBeGreaterThan(0)
    for (const word of threeContent.learn.words) {
      expect(word.text).toContain('三')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(threeContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of threeContent.practice.tasks) {
      expect(task.distractors).not.toContain('三')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(threeContent.practice.perRound)
    }
  })

  it('写环节是三横，说环节是三 → 三个 → 三只小鸟飞', () => {
    expect(threeContent.write.strokeNames).toEqual(['横', '横', '横'])
    expect(threeContent.play.goal).toBe(3)
    expect(threeContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(threeContent.speak.levels.map((level) => level.text)).toEqual(['三', '三个', '三只小鸟飞'])
  })
})
