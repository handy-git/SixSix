import { describe, expect, it } from 'vitest'
import { loadAllLessons } from '@/lessons/registry'
import { ordinal } from '@/engine/stages'
import type { LessonContent } from '@/content/types'
import { findVoiceClip } from './index'

function collectSpokenTexts(content: LessonContent): string[] {
  const texts = new Set<string>()
  const add = (text: string | undefined | null): void => {
    if (text) texts.add(text)
  }

  add(content.char)
  add(`${content.char}。`)

  add(content.play.speech)
  add(content.play.doneSpeech)

  add(`${content.learn.line}。${content.learn.speech}`)
  add(`记住这句话：${content.learn.sentence}。`)
  const sentenceChars = [...content.learn.sentence].filter((ch) => /\p{Script=Han}/u.test(ch))
  const lastChar = sentenceChars.at(-1)
  add(`${lastChar}。${content.learn.doneSpeech ?? `${content.learn.sentence}。拼好啦！`}`)
  for (const ch of sentenceChars) {
    add(`${ch}。`)
  }
  add('把字拖回原位。')

  // 练习木牌文字只展示不朗读，只校验进入题目时真正播放的 speech
  for (const task of content.practice.tasks) {
    add(task.speech)
  }
  add(`答对了，这是「${content.char}」字。`)
  add('答错了。')

  add(content.write.speech ?? content.write.line)
  add(content.write.doneLine)
  // 第一笔在 write.speech 里带过，从第二笔开始才有单独的笔顺播报
  content.write.strokeNames?.slice(1).forEach((name, i) => add(`${ordinal(i + 2)}笔，${name}`))

  add(content.speak.speech)
  for (const level of content.speak.levels) {
    add(level.speech)
    add(level.text)
  }
  add(content.speak.successLine)

  add(content.result.speech)

  return [...texts]
}

// 通过 registry 自动遍历所有字包，新增字包后不需要回来改这里
const lessons = await loadAllLessons()

describe.each(lessons.map((lesson) => lesson.content))('$id 预生成语音覆盖', (content) => {
  it('引擎和场景实际会朗读的固定文案都有音频', () => {
    const missing = collectSpokenTexts(content).filter((text) => !findVoiceClip(text))
    expect(missing).toEqual([])
  })
})