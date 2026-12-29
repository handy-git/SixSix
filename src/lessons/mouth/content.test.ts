import { describe, expect, it } from 'vitest'
import { mouthContent } from './content'

describe('mouth lesson content', () => {
  it('拼句是 4–6 个汉字且包含「口」，组词也都含「口」', () => {
    const sentence = mouthContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('口')
    expect(mouthContent.learn.words.length).toBeGreaterThan(0)
    for (const word of mouthContent.learn.words) {
      expect(word.text).toContain('口')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(mouthContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of mouthContent.practice.tasks) {
      expect(task.distractors).not.toContain('口')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(mouthContent.practice.perRound)
    }
  })

  it('笔顺名与标准三笔一致：竖、横折、横', () => {
    expect(mouthContent.write.strokeNames).toEqual(['竖', '横折', '横'])
  })

  it('玩环节是喂小河马：goal 为 3，不超过 6', () => {
    expect(mouthContent.play.goal).toBe(3)
    expect(mouthContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节按 单字 → 词语 → 短句 三级，词语取自 learn.words[0]', () => {
    const levels = mouthContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]!.text).toBe('口')
    expect(levels[1]!.text).toBe(mouthContent.learn.words[0]!.text)
    expect(levels[2]!.text).toContain('口')
    for (const level of levels) {
      expect(level.speech).toContain('请说')
    }
  })
})
