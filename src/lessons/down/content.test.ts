import { describe, expect, it } from 'vitest'
import { downContent } from './content'

describe('down lesson content', () => {
  it('拼句是 4–6 个汉字且包含「下」，组词也都含「下」', () => {
    const sentence = downContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('下')
    expect(downContent.learn.words.length).toBeGreaterThan(0)
    for (const word of downContent.learn.words) {
      expect(word.text).toContain('下')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(downContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of downContent.practice.tasks) {
      expect(task.distractors).not.toContain('下')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(downContent.practice.perRound)
    }
  })

  it('笔顺名称与标准列表完全一致：横、竖、点', () => {
    expect(downContent.write.strokeNames).toEqual(['横', '竖', '点'])
  })

  it('玩环节 goal 为 3，不超过 6', () => {
    expect(downContent.play.goal).toBe(3)
    expect(downContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节固定字 → 词 → 句三级，文本都含「下」', () => {
    expect(downContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    const [charLevel, wordLevel, sentenceLevel] = downContent.speak.levels
    expect(charLevel?.text).toBe('下')
    expect(wordLevel?.text).toContain('下')
    expect(sentenceLevel?.text).toContain('下')
    expect([...(sentenceLevel?.text ?? '')].filter((ch) => /\p{Script=Han}/u.test(ch)).length).toBeLessThanOrEqual(10)
  })
})
