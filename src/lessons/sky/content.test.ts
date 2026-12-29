import { describe, expect, it } from 'vitest'
import { skyContent } from './content'

describe('sky lesson content', () => {
  it('拼句是 4–6 个汉字且包含「天」，组词也都含「天」', () => {
    const sentence = skyContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('天')
    expect(skyContent.learn.words.length).toBeGreaterThan(0)
    for (const word of skyContent.learn.words) {
      expect(word.text).toContain('天')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(skyContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of skyContent.practice.tasks) {
      expect(task.distractors).not.toContain('天')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(skyContent.practice.perRound)
    }
  })

  it('写环节是四笔，说环节是 天 → 天空 → 天上飘着白云', () => {
    expect(skyContent.write.strokeNames).toEqual(['横', '横', '撇', '捺'])
    expect(skyContent.play.goal).toBe(3)
    expect(skyContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(skyContent.speak.levels.map((level) => level.text)).toEqual(['天', '天空', '天上飘着白云。'])
  })

  it('五步和结算始终把蓝天和目标字「天」连在一起', () => {
    expect(skyContent.play.speech).toContain('天空的「天」')
    expect(skyContent.learn.speech).toContain('天空的天')
    expect(skyContent.write.speech).toContain('天空的“天”')
    expect(skyContent.result.line).toContain('「天」')
    expect(skyContent.result.speech).toContain('“天”字')
  })
})
