import { describe, expect, it } from 'vitest'
import { doorContent } from './content'

describe('door lesson content', () => {
  it('拼句是 4–6 个汉字且包含「门」，组词也都含「门」', () => {
    const sentence = doorContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('门')
    expect(doorContent.learn.words.length).toBeGreaterThan(0)
    for (const word of doorContent.learn.words) {
      expect(word.text).toContain('门')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(doorContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of doorContent.practice.tasks) {
      expect(task.distractors).not.toContain('门')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(doorContent.practice.perRound)
    }
  })

  it('玩环节是自己家的敲敲门找朋友：goal 为 3', () => {
    expect(doorContent.play.goal).toBe(3)
  })

  it('笔顺笔画名与标准列表完全一致：点、竖、横折钩', () => {
    expect(doorContent.write.strokeNames).toEqual(['点', '竖', '横折钩'])
  })

  it('说环节是 单字 → 大门 → 打开小木门 三级', () => {
    expect(doorContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(doorContent.speak.levels[0]?.text).toBe('门')
    expect(doorContent.speak.levels[1]?.text).toBe('大门')
    expect(doorContent.speak.levels[2]?.text).toBe('打开小木门。')
  })
})
