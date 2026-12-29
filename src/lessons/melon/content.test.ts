import { describe, expect, it } from 'vitest'
import { melonContent } from './content'

describe('melon lesson content', () => {
  it('拼句是 4–6 个汉字且包含「瓜」，组词也都含「瓜」', () => {
    const sentence = melonContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('瓜')
    expect(melonContent.learn.words.length).toBeGreaterThan(0)
    for (const word of melonContent.learn.words) {
      expect(word.text).toContain('瓜')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(melonContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of melonContent.practice.tasks) {
      expect(task.distractors).not.toContain('瓜')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(melonContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是 瓜 → 西瓜 → 西瓜大又甜', () => {
    expect(melonContent.write.strokeNames).toEqual(['撇', '撇', '竖提', '点', '捺'])
    expect(melonContent.play.goal).toBe(3)
    expect(melonContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(melonContent.speak.levels.map((level) => level.text)).toEqual(['瓜', '西瓜', '西瓜大又甜'])
  })
})
