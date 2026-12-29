import { describe, expect, it } from 'vitest'
import { baContent } from './content'

describe('ba lesson content', () => {
  it('拼句是 4–6 个汉字且包含「巴」，组词也都含「巴」', () => {
    const sentence = baContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('巴')
    expect(baContent.learn.words.length).toBeGreaterThan(0)
    for (const word of baContent.learn.words) {
      expect(word.text).toContain('巴')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(baContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of baContent.practice.tasks) {
      expect(task.distractors).not.toContain('巴')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(baContent.practice.perRound)
    }
  })

  it('写环节四笔名称固定，说环节是 巴 → 尾巴 → 松鼠大尾巴', () => {
    expect(baContent.write.strokeNames).toEqual(['横折', '竖', '横', '竖弯钩'])
    expect(baContent.play.goal).toBe(3)
    expect(baContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(baContent.speak.levels.map((level) => level.text)).toEqual(['巴', '尾巴', '松鼠大尾巴。'])
  })
})
