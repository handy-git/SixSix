import { describe, expect, it } from 'vitest'
import { rainContent } from './content'

describe('rain lesson content', () => {
  it('拼句是 4–6 个汉字且包含「雨」，组词也都含「雨」', () => {
    const sentence = rainContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('雨')
    expect(rainContent.learn.words.length).toBeGreaterThan(0)
    for (const word of rainContent.learn.words) {
      expect(word.text).toContain('雨')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(rainContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of rainContent.practice.tasks) {
      expect(task.distractors).not.toContain('雨')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(rainContent.practice.perRound)
    }
  })

  it('写环节是八笔，说环节是雨 → 雨伞 → 小雨滴答滴答', () => {
    expect(rainContent.write.strokeNames).toEqual(['横', '竖', '横折钩', '竖', '点', '点', '点', '点'])
    expect(rainContent.play.goal).toBe(3)
    expect(rainContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(rainContent.speak.levels.map((level) => level.text)).toEqual(['雨', '雨伞', '小雨滴答滴答。'])
  })
})
