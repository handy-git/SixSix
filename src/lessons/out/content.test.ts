import { describe, expect, it } from 'vitest'
import { outContent } from './content'

describe('out lesson content', () => {
  it('拼句是 4–6 个汉字且包含「出」，组词也都含「出」', () => {
    const sentence = outContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('出')
    expect(outContent.learn.words.length).toBeGreaterThan(0)
    for (const word of outContent.learn.words) {
      expect(word.text).toContain('出')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(outContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of outContent.practice.tasks) {
      expect(task.distractors).not.toContain('出')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(outContent.practice.perRound)
    }
  })

  it('写环节是五笔竖折/竖/竖/竖折/竖，说环节是 出 → 出来 → 太阳出来啦', () => {
    expect(outContent.write.strokeNames).toEqual(['竖折', '竖', '竖', '竖折', '竖'])
    expect(outContent.play.goal).toBe(3)
    expect(outContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(outContent.speak.levels.map((level) => level.text)).toEqual(['出', '出来', '太阳出来啦。'])
  })
})
