import { describe, expect, it } from 'vitest'
import { carContent } from './content'

describe('car lesson content', () => {
  it('拼句是 4–6 个汉字且包含「车」，组词也都含「车」', () => {
    const sentence = carContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('车')
    expect(carContent.learn.words.length).toBeGreaterThan(0)
    for (const word of carContent.learn.words) {
      expect(word.text).toContain('车')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(carContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of carContent.practice.tasks) {
      expect(task.distractors).not.toContain('车')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(carContent.practice.perRound)
    }
  })

  it('写环节四笔名称固定，说环节是 车 → 汽车 → 爸爸开汽车', () => {
    expect(carContent.write.strokeNames).toEqual(['横', '撇折', '横', '竖'])
    expect(carContent.play.goal).toBe(3)
    expect(carContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(carContent.speak.levels.map((level) => level.text)).toEqual(['车', '汽车', '爸爸开汽车。'])
  })
})
