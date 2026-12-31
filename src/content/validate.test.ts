import { describe, expect, it } from 'vitest'
import { appleContent as lessonJson, appleHanzi as hanziPing } from '@/lessons/apple'
import { listLessonIds, loadAllLessons } from '@/lessons/registry'
import { ContentError, assertHanzi, assertLesson, assertLessonMatchesHanzi } from './validate'

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T

describe('内容校验', () => {
  it('真实内容文件通过校验', () => {
    const lesson = assertLesson(lessonJson)
    const hanzi = assertHanzi(hanziPing, '苹')
    expect(() => assertLessonMatchesHanzi(lesson, hanzi)).not.toThrow()
    expect(lesson.stages).toEqual(['play', 'learn', 'practice', 'write', 'speak', 'result'])
  })

  it('自动发现 lessons 下的字包，新增目录不用改公共文件', async () => {
    const ids = listLessonIds()
    expect(ids).toContain('apple')
    expect(new Set(ids).size).toBe(ids.length)
    const lessons = await loadAllLessons()
    expect(lessons.map((lesson) => lesson.content.id).sort()).toEqual([...ids].sort())
  })

  it('笔画名数量和笔画数对不上时报错', () => {
    const lesson = clone(lessonJson)
    lesson.write.strokeNames = ['横']
    expect(() => assertLessonMatchesHanzi(assertLesson(lesson), assertHanzi(hanziPing, '苹'))).toThrow(ContentError)
  })

  it('组词里不含目标字时报错', () => {
    const lesson = clone(lessonJson)
    lesson.learn.words[0]!.text = '老虎'
    expect(() => assertLessonMatchesHanzi(assertLesson(lesson), assertHanzi(hanziPing, '苹'))).toThrow('老虎')
  })

  it('未知环节类型报错并给出可用的类型', () => {
    const lesson = clone(lessonJson)
    lesson.stages = ['play', 'magic'] as unknown as typeof lesson.stages
    expect(() => assertLesson(lesson)).toThrow('magic')
  })

  it('环节顺序必须固定为玩认练写说结算，不能调换或缺少', () => {
    const swapped = clone(lessonJson)
    swapped.stages = ['learn', 'play', 'practice', 'write', 'speak', 'result'] as typeof lessonJson.stages
    expect(() => assertLesson(swapped)).toThrow('必须固定为')

    const missing = clone(lessonJson)
    missing.stages = ['play', 'learn', 'practice', 'write', 'result'] as unknown as typeof missing.stages
    expect(() => assertLesson(missing)).toThrow('必须固定为')

    const duplicated = clone(lessonJson)
    duplicated.stages = ['play', 'play', 'practice', 'write', 'speak', 'result']
    expect(() => assertLesson(duplicated)).toThrow('必须固定为')
  })

  it('练习每轮选项数量不能超过可用汉字数量', () => {
    const lesson = clone(lessonJson)
    lesson.practice.perRound = 5
    expect(() => assertLesson(lesson)).toThrow('perRound')
  })

  it('轮廓和骨架线数量不一致时报错', () => {
    const hanzi = clone(hanziPing)
    hanzi.medians.pop()
    expect(() => assertHanzi(hanzi, '苹')).toThrow('骨架线')
  })

  it('目标字不能是自己的干扰字', () => {
    const lesson = clone(lessonJson)
    lesson.practice.tasks[0]!.distractors.push('苹')
    expect(() => assertLesson(lesson)).toThrow('目标字')
  })

  it('认的句子必须是 4–6 个汉字且包含目标字', () => {
    const tooShort = clone(lessonJson)
    tooShort.learn.sentence = '苹果好'
    expect(() => assertLesson(tooShort)).toThrow('4–6 个汉字')

    const tooLong = clone(lessonJson)
    tooLong.learn.sentence = '苹果真好吃呀真香'
    expect(() => assertLesson(tooLong)).toThrow('4–6 个汉字')

    const noChar = clone(lessonJson)
    noChar.learn.sentence = '香蕉真好吃'
    expect(() => assertLesson(noChar)).toThrow('必须包含目标字')

    const punctuated = clone(lessonJson)
    punctuated.learn.sentence = '苹果，真好吃'
    expect(() => assertLesson(punctuated)).toThrow('4–6 个汉字')
  })

  it('玩环节的操作次数 goal 只能是 1–6，不写默认 3', () => {
    const zero = clone(lessonJson) as unknown as { play: { goal?: number } }
    zero.play.goal = 0
    expect(() => assertLesson(zero)).toThrow(ContentError)
    const tooBig = clone(lessonJson) as unknown as { play: { goal?: number } }
    tooBig.play.goal = 7
    expect(() => assertLesson(tooBig)).toThrow('1–6')
    const noGoal = clone(lessonJson) as unknown as { play: { goal?: number } }
    delete noGoal.play.goal
    expect(assertLesson(noGoal).play.goal).toBeUndefined()
  })

  it('练的题型和说的级别必须是已知类型', () => {
    const badTask = clone(lessonJson)
    badTask.practice.tasks[0]!.kind = 'magic' as unknown as typeof badTask.practice.tasks[0]['kind']
    expect(() => assertLesson(badTask)).toThrow('未知题型')

    const badLevel = clone(lessonJson)
    badLevel.speak.levels[0]!.kind = 'poem' as unknown as typeof badLevel.speak.levels[0]['kind']
    expect(() => assertLesson(badLevel)).toThrow('未知级别')
  })
  it('字形分组最多 3 组，且每组都是非负整数', () => {
    const tooMany = clone(lessonJson)
    tooMany.learn.shape!.groups = [[0], [1], [2], [3, 4, 5, 6, 7]]
    expect(() => assertLesson(tooMany)).toThrow('最多 3 组')

    const badIndex = clone(lessonJson)
    badIndex.learn.shape!.groups = [[0, 1, 2], [-1, 3, 4, 5, 6, 7]] as unknown as number[][]
    expect(() => assertLesson(badIndex)).toThrow('非负整数')
  })

  it('字形分组要覆盖全部笔画且不能重复', () => {
    const missing = clone(lessonJson)
    missing.learn.shape!.groups = [[0, 1, 2], [3, 4, 5, 6]]
    expect(() =>
      assertLessonMatchesHanzi(assertLesson(missing), assertHanzi(hanziPing, '苹')),
    ).toThrow('全部 8 笔')

    const duplicated = clone(lessonJson)
    duplicated.learn.shape!.groups = [[0, 1, 2], [3, 4, 5, 6, 7, 7]]
    expect(() =>
      assertLessonMatchesHanzi(assertLesson(duplicated), assertHanzi(hanziPing, '苹')),
    ).toThrow('重复')

    const outOfRange = clone(lessonJson)
    outOfRange.learn.shape!.groups = [[0, 1, 2], [3, 4, 5, 6, 8]]
    expect(() =>
      assertLessonMatchesHanzi(assertLesson(outOfRange), assertHanzi(hanziPing, '苹')),
    ).toThrow('超出')
  })

})
