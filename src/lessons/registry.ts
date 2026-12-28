import { LESSON_ORDER } from './order'
import type { LessonPackage } from './types'

type LessonModule = { default: LessonPackage }

/** 自动发现 `src/lessons/<英文名>/index.ts`，新增字包不需要改任何公共文件 */
const lessonModules = import.meta.glob<LessonModule>(['./*/index.ts', '!./_*/index.ts'])

function idFromPath(path: string): string {
  return path.slice(2).replace(/\/index\.ts$/, '')
}

function compareIds(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

export function listLessonIds(): string[] {
  const ids = Object.keys(lessonModules).map(idFromPath)
  for (const id of ids) {
    if (!/^[a-z][a-z0-9-]*$/.test(id)) {
      throw new Error(`字包目录 "${id}" 只能使用小写英文、数字和短横线`)
    }
  }
  return ids.sort(compareIds)
}

export async function loadLesson(id: string): Promise<LessonPackage> {
  const loader = lessonModules[`./${id}/index.ts`]
  if (!loader) throw new Error(`没有找到字包：${id}`)
  const module = await loader()
  const lesson = module.default
  if (!lesson) throw new Error(`字包 ${id} 需要默认导出 LessonPackage`)
  if (lesson.content.id !== id) throw new Error(`字包目录 ${id} 与 content.id ${lesson.content.id} 不一致`)
  return lesson
}

const orderRank = new Map(LESSON_ORDER.map((id, index) => [id, index]))

export async function loadAllLessons(): Promise<LessonPackage[]> {
  const lessons = await Promise.all(listLessonIds().map(loadLesson))
  // 统一按 src/lessons/order.ts 的顺序排；没登记的排最后，按 id 字母序
  return lessons.sort(
    (a, b) =>
      (orderRank.get(a.content.id) ?? Number.MAX_SAFE_INTEGER) -
        (orderRank.get(b.content.id) ?? Number.MAX_SAFE_INTEGER) || compareIds(a.content.id, b.content.id),
  )
}
