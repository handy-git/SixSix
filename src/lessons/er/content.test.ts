import { describe, expect, it } from 'vitest'
import { erContent } from './content'

describe('er lesson content', () => {
  it('拼句是 4–6 个汉字且包含「儿」，组词也都含「儿」', () => {
    const sentence = erContent.learn.sentence
    expect([...sentence].length).toBeGreaterThanOrEqual(4)
    expect([...sentence].length).toBeLessThanOrEqual(6)
    expect(sentence).toContain('儿')
    expect(erContent.learn.words.length).toBeGreaterThan(0)
    for (const word of erContent.learn.words) {
      expect(word.text).toContain('儿')
    }
  })

  it('三题题型齐全，干扰字不重复也不含目标字', () => {
    expect(erContent.practice.tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of erContent.practice.tasks) {
      expect(task.distractors).not.toContain('儿')
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(erContent.practice.perRound)
    }
  })

  it('写环节是两笔撇、竖弯钩，说环节是 儿 → 儿童 → 儿童节真快乐', () => {
    expect(erContent.write.strokeNames).toEqual(['撇', '竖弯钩'])
    expect(erContent.play.goal).toBeLessThanOrEqual(6)
    expect(erContent.speak.levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(erContent.speak.levels.map((level) => level.text)).toEqual(['儿', '儿童', '儿童节真快乐。'])
  })
})
