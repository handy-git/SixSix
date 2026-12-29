import { describe, expect, it } from 'vitest'
import { girlContent } from './content'

describe('girl lesson content', () => {
  it('拼句是 4–6 个汉字且包含「女」，组词也都含「女」', () => {
    const sentence = girlContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('女')
    expect(girlContent.learn.words.length).toBeGreaterThan(0)
    for (const word of girlContent.learn.words) {
      expect(word.text).toContain('女')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(girlContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of girlContent.practice.tasks) {
      expect(task.distractors).not.toContain('女')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(girlContent.practice.perRound)
    }
  })

  it('写环节是三笔撇点撇横，说环节是女 → 女孩 → 小女孩笑哈哈', () => {
    expect(girlContent.write.strokeNames).toEqual(['撇点', '撇', '横'])
    expect(girlContent.play.goal).toBe(3)
    expect(girlContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(girlContent.speak.levels.map((level) => level.text)).toEqual(['女', '女孩', '小女孩笑哈哈。'])
  })
})
