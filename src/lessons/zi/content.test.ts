import { describe, expect, it } from 'vitest'
import { ziContent } from './content'

describe('zi 字包内容', () => {
  it('句子 4–6 个汉字且含本字，组词也都含本字', () => {
    const sentence = [...ziContent.learn.sentence]
    expect(sentence.length).toBeGreaterThanOrEqual(4)
    expect(sentence.length).toBeLessThanOrEqual(6)
    expect(ziContent.learn.sentence).toContain(ziContent.char)
    for (const word of ziContent.learn.words) {
      expect(word.text).toContain(ziContent.char)
    }
  })

  it('三种题型按顺序排列，干扰字互不重复且够撑 4 个选项', () => {
    const tasks = ziContent.practice.tasks
    expect(tasks.map((task) => task.kind)).toEqual(['listen', 'picture', 'shape'])
    for (const task of tasks) {
      expect(new Set(task.distractors).size).toBe(task.distractors.length)
      expect(task.distractors).not.toContain(ziContent.char)
      expect(task.distractors.length + 1).toBeGreaterThanOrEqual(ziContent.practice.perRound)
    }
  })

  it('笔画名与标准列表完全一致，玩环节目标次数不超过 6', () => {
    expect(ziContent.write.strokeNames).toEqual(['横撇', '竖钩', '横'])
    expect(ziContent.play.goal).toBeLessThanOrEqual(6)
  })

  it('说环节为单字 → 词语 → 短句三级，文本都围绕小种子', () => {
    const levels = ziContent.speak.levels
    expect(levels.map((level) => level.kind)).toEqual(['char', 'word', 'sentence'])
    expect(levels[0]?.text).toBe(ziContent.char)
    expect(levels[1]?.text).toBe(ziContent.learn.words[0]?.text)
    expect(levels[2]?.text).toContain(ziContent.char)
  })

  it('五步和结算都把小种子主题和目标字「子」连在一起', () => {
    expect(ziContent.play.speech).toContain('“子”')
    expect(ziContent.learn.speech).toContain('种子的子')
    expect(ziContent.write.speech).toContain('种子的“子”')
    expect(ziContent.result.line).toContain('「子」')
    expect(ziContent.result.speech).toContain('“子”字')
  })
})
