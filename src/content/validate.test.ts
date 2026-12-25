import { describe, expect, it } from 'vitest'
import curriculumJson from '../../public/content/curriculum.json'
import hanziDa from '../../public/content/hanzi/u5927.json'
import lessonJson from '../../public/content/lessons/da.json'
import { hanziFileName } from './types'
import { ContentError, assertCurriculum, assertHanzi, assertLesson, assertLessonMatchesHanzi } from './validate'

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T

describe('内容校验', () => {
  it('真实内容文件通过校验', () => {
    const lesson = assertLesson(lessonJson)
    const hanzi = assertHanzi(hanziDa, '大')
    expect(() => assertLessonMatchesHanzi(lesson, hanzi)).not.toThrow()
    expect(assertCurriculum(curriculumJson).lessons).toEqual(['da'])
    expect(lesson.stages).toEqual(['play', 'learn', 'practice', 'write', 'speak', 'result'])
  })

  it('笔画名数量和笔画数对不上时报错', () => {
    const lesson = clone(lessonJson)
    lesson.write.strokeNames = ['横']
    expect(() => assertLessonMatchesHanzi(assertLesson(lesson), assertHanzi(hanziDa, '大'))).toThrow(ContentError)
  })

  it('组词里不含目标字时报错', () => {
    const lesson = clone(lessonJson)
    lesson.learn.words[0]!.text = '老虎'
    expect(() => assertLessonMatchesHanzi(assertLesson(lesson), assertHanzi(hanziDa, '大'))).toThrow('老虎')
  })

  it('未知环节类型报错并给出可用的类型', () => {
    const lesson = clone(lessonJson)
    lesson.stages = ['play', 'magic']
    expect(() => assertLesson(lesson)).toThrow('magic')
  })

  it('轮廓和骨架线数量不一致时报错', () => {
    const hanzi = clone(hanziDa)
    hanzi.medians.pop()
    expect(() => assertHanzi(hanzi, '大')).toThrow('骨架线')
  })

  it('目标字不能是自己的干扰字', () => {
    const lesson = clone(lessonJson)
    lesson.practice.distractors.push('大')
    expect(() => assertLesson(lesson)).toThrow('目标字')
  })

  it('文件名按 Unicode 码位生成', () => {
    expect(hanziFileName('大')).toBe('u5927.json')
    expect(hanziFileName('𠮷')).toBe('u20BB7.json')
  })
})
