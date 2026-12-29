import { describe, expect, it } from 'vitest'
import { fieldContent } from './content'

describe('field lesson content', () => {
  it('拼句是 4–6 个汉字且包含「田」，组词也都含「田」', () => {
    const sentence = fieldContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('田')
    expect(fieldContent.learn.words.length).toBeGreaterThan(0)
    for (const word of fieldContent.learn.words) {
      expect(word.text).toContain('田')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(fieldContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of fieldContent.practice.tasks) {
      expect(task.distractors).not.toContain('田')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(fieldContent.practice.perRound)
    }
  })

  it('玩环节是自己家的稻田捉虫：goal 为 3，不超过 6', () => {
    expect(fieldContent.play.goal).toBe(3)
    expect(fieldContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('笔顺笔画名与标准列表完全一致', () => {
    expect(fieldContent.write.strokeNames).toEqual(['竖', '横折', '横', '竖', '横'])
  })

  it('说环节是字 → 词 → 句三级，文本含本字', () => {
    expect(fieldContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(fieldContent.speak.levels.map((level) => level.text)).toEqual(['田', '田地', '小青蛙在田里。'])
    expect(fieldContent.speak.levels[1]?.text).toBe(fieldContent.learn.words[0]?.text)
  })
})
