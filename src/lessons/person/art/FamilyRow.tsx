import type { LessonArtProps } from '@/lessons/types'
import { LittlePerson } from './LittlePerson'

const PEOPLE = [
  { tone: '#ff8a5c', dx: 0 },
  { tone: '#5cb8e8', dx: 72 },
  { tone: '#8fc95c', dx: 144 },
] as const

/** 三个手拉手排一队的小人儿：地图预览、认字卡和练环节题面共用 */
export function FamilyRow({ className, style, detailed = true }: LessonArtProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 264 150" aria-hidden focusable="false">
      {detailed && <ellipse cx="132" cy="143" rx="110" ry="9" fill="#3d7a2e" opacity="0.18" />}
      {PEOPLE.map((person, i) => (
        <svg key={i} x={person.dx} y="0" width="120" height="150" viewBox="0 0 120 150">
          <LittlePerson tone={person.tone} armPose="side" mood={i === 1 ? 'happy' : 'look'} />
        </svg>
      ))}
    </svg>
  )
}
