import { describe, expect, it } from 'vitest'
import { umbrellaContent } from './content'

describe('umbrella lesson content', () => {
  it('拼句是 4–6 个汉字且包含「伞」，组词也都含「伞」', () => {
    const sentence = umbrellaContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('伞')
    expect(umbrellaContent.learn.words.length).toBeGreaterThan(0)
    for (const word of umbrellaContent.learn.words) {
      expect(word.text).toContain('伞')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(umbrellaContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of umbrellaContent.practice.tasks) {
      expect(task.distractors).not.toContain('伞')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(umbrellaContent.practice.perRound)
    }
  })

  it('写环节是六笔，说环节是伞 → 雨伞 → 小花伞真好看', () => {
    expect(umbrellaContent.write.strokeNames).toEqual(['撇', '捺', '点', '撇', '横', '竖'])
    expect(umbrellaContent.play.goal).toBe(3)
    expect(umbrellaContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(umbrellaContent.speak.levels.map((level) => level.text)).toEqual(['伞', '雨伞', '小花伞真好看。'])
  })
})
