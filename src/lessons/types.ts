import type { ComponentType, CSSProperties } from 'react'
import type { LoadedLesson, StageType } from '@/content/types'
import type { Stage, StageAction } from '@/engine'

export interface LessonDriverLike {
  dispatch(action: StageAction): void
  replayVoice(): void
}

export interface LessonArtProps {
  className?: string
  style?: CSSProperties
  detailed?: boolean
}

export interface StageSceneProps {
  stage: Stage<unknown>
  lesson: LessonPackage
  driver: LessonDriverLike
}

export type StageScene = ComponentType<StageSceneProps>

export interface LessonPackage extends LoadedLesson {
  /** 地图顺序，不写按英文 id 排 */
  order?: number
  art: {
    preview: ComponentType<LessonArtProps>
    backdrops?: Partial<Record<StageType, ComponentType>>
  }
  scenes: Partial<Record<StageType, StageScene>>
}
