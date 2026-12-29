import { describe, expect, it } from 'vitest'
import { cloudContent } from './content'

describe('cloud lesson content', () => {
  it('拼句是 4–6 个汉字且包含「云」，组词也都含「云」', () => {
    const sentence = cloudContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('云')
    expect(cloudContent.learn.words.length).toBeGreaterThan(0)
    for (const word of cloudContent.learn.words) {
      expect(word.text).toContain('云')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(cloudContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of cloudContent.practice.tasks) {
      expect(task.distractors).not.toContain('云')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(cloudContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是 云 → 白云 → 天上白云飘', () => {
    expect(cloudContent.write.strokeNames).toEqual(['横', '横', '撇折', '点'])
    expect(cloudContent.play.goal).toBe(3)
    expect(cloudContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(cloudContent.speak.levels.map((level) => level.text)).toEqual(['云', '白云', '天上白云飘。'])
  })

  it('五步和结算始终把白云和目标字「云」连在一起', () => {
    expect(cloudContent.play.speech).toContain('白云的「云」')
    expect(cloudContent.learn.speech).toContain('白云的云')
    expect(cloudContent.write.speech).toContain('白云的“云”')
    expect(cloudContent.result.line).toContain('「云」')
    expect(cloudContent.result.speech).toContain('“云”字')
  })
})
