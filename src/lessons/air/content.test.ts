import { describe, expect, it } from 'vitest'
import { airContent } from './content'

describe('air lesson content', () => {
  it('拼句是 4–6 个汉字且包含「气」，组词也都含「气」', () => {
    const sentence = airContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('气')
    expect(airContent.learn.words.length).toBeGreaterThan(0)
    for (const word of airContent.learn.words) {
      expect(word.text).toContain('气')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(airContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of airContent.practice.tasks) {
      expect(task.distractors).not.toContain('气')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(airContent.practice.perRound)
    }
  })

  it('写环节是四笔且笔画名与标准笔顺一致，说环节是气 → 气球 → 气球飞上天', () => {
    expect(airContent.write.strokeNames).toEqual(['撇', '横', '横', '横折弯钩'])
    expect(airContent.play.goal).toBe(3)
    expect(airContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(airContent.speak.levels.map((level) => level.text)).toEqual(['气', '气球', '气球飞上天。'])
  })
})
