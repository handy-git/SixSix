import { describe, expect, it } from 'vitest'
import { birdContent } from './content'

describe('bird lesson content', () => {
  it('拼句是 4–6 个汉字且包含「鸟」，组词也都含「鸟」', () => {
    const sentence = birdContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('鸟')
    expect(birdContent.learn.words.length).toBeGreaterThan(0)
    for (const word of birdContent.learn.words) {
      expect(word.text).toContain('鸟')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(birdContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of birdContent.practice.tasks) {
      expect(task.distractors).not.toContain('鸟')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(birdContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是 鸟 → 小鸟 → 小鸟站枝头', () => {
    expect(birdContent.write.strokeNames).toEqual(['撇', '横折钩', '点', '竖折折钩', '横'])
    expect(birdContent.play.goal).toBe(3)
    expect(birdContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(birdContent.speak.levels.map((level) => level.text)).toEqual(['鸟', '小鸟', '小鸟站枝头'])
  })
})
