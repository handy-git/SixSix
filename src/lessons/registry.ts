import { assertCurriculum } from '@/content/validate'
import type { Curriculum } from '@/content/types'
import curriculumJson from './curriculum.json'
import type { LessonPackage } from './types'

type LessonLoader = () => Promise<LessonPackage>

const lessonLoaders: Record<string, LessonLoader> = {
  apple: () => import('./apple').then(({ applePackage }) => applePackage),
}

export async function loadCurriculum(): Promise<Curriculum> {
  const curriculum = assertCurriculum(curriculumJson)
  for (const id of curriculum.lessons) {
    if (!lessonLoaders[id]) throw new Error(`没有找到字包：${id}`)
  }
  return curriculum
}

export async function loadLesson(id: string): Promise<LessonPackage> {
  const loader = lessonLoaders[id]
  if (!loader) throw new Error(`没有找到字包：${id}`)
  return loader()
}
