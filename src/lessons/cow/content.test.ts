import { describe, expect, it } from 'vitest'
import { cowContent } from './content'

describe('cow lesson content', () => {
  it('拼句是 4–6 个汉字且包含「牛」，组词也都含「牛」', () => {
    const sentence = cowContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('牛')
    expect(cowContent.learn.words.length).toBeGreaterThan(0)
    for (const word of cowContent.learn.words) {
      expect(word.text).toContain('牛')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(cowContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of cowContent.practice.tasks) {
      expect(task.distractors).not.toContain('牛')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(cowContent.practice.perRound)
    }
  })

  it('笔画名与标准笔顺完全一致：撇、横、横、竖', () => {
    expect(cowContent.write.strokeNames).toEqual(['撇', '横', '横', '竖'])
  })

  it('玩环节 goal 不超过 6，说环节固定单字 → 词语 → 短句三级', () => {
    expect(cowContent.play.goal).toBeGreaterThanOrEqual(1)
    expect(cowContent.play.goal).toBeLessThanOrEqual(6)
    expect(cowContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(cowContent.speak.levels[0]!.text).toBe('牛')
    expect(cowContent.speak.levels[1]!.text).toBe('小牛')
    expect(cowContent.speak.levels[2]!.text).toContain('牛')
  })
})
