import { describe, expect, it } from 'vitest'
import { moonContent } from './content'

describe('moon lesson content', () => {
  it('拼句是 4–6 个汉字且包含「月」，组词也都含「月」', () => {
    const sentence = moonContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('月')
    expect(moonContent.learn.words.length).toBeGreaterThan(0)
    for (const word of moonContent.learn.words) {
      expect(word.text).toContain('月')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(moonContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of moonContent.practice.tasks) {
      expect(task.distractors).not.toContain('月')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(moonContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺一致，共四笔', () => {
    expect(moonContent.write.strokeNames).toEqual(['撇', '横折钩', '横', '横'])
  })

  it('玩环节 goal 为 3，在 1–6 之间', () => {
    expect(moonContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(moonContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为 单字 → 词语 → 短句 三级，文本含本字', () => {
    const levels = moonContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe('月')
    expect(levels[1]!.text).toContain('月')
    expect(levels[2]!.text).toContain('月')
  })
})
