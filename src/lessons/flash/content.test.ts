import { describe, expect, it } from 'vitest'
import { flashContent } from './content'

describe('flash lesson content', () => {
  it('拼句是 4–6 个汉字且包含「闪」，组词也都含「闪」', () => {
    const sentence = flashContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('闪')
    expect(flashContent.learn.words.length).toBeGreaterThan(0)
    for (const word of flashContent.learn.words) {
      expect(word.text).toContain('闪')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(flashContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of flashContent.practice.tasks) {
      expect(task.distractors).not.toContain('闪')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(flashContent.practice.perRound)
    }
  })

  it('写环节是五笔，说环节是 闪 → 闪电 → 闪电亮晶晶', () => {
    expect(flashContent.write.strokeNames).toEqual(['点', '竖', '横折钩', '撇', '点'])
    expect(flashContent.play.goal).toBe(3)
    expect(flashContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(flashContent.speak.levels.map((level) => level.text)).toEqual(['闪', '闪电', '闪电亮晶晶'])
  })
})
