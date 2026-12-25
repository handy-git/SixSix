import { useRef } from 'react'
import { Button } from 'animal-island-ui'
import { Board } from '@/three/Board'
import { Stars } from '@/three/Fx'
import { HanziMesh } from '@/three/HanziMesh'
import { ISLAND_Y } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'
import { useAppStore } from '@/store/useAppStore'
import { Dialog, highlight, useInset } from '@/ui/Hud'

/** Canvas 里的部分：小岛中央立着一块田字格木牌，写着下一课要学的字 */
export function HomeWorld() {
  const area = useStageArea()
  const lesson = useAppStore((state) => state.nextLesson)
  const stars = useAppStore((state) => (lesson ? (state.progress[lesson.content.id]?.stars ?? 0) : 0))
  const openLesson = useAppStore((state) => state.openLesson)

  if (!lesson) return null
  const size = Math.min(area.width * 0.8, area.height * 0.62)
  const centerY = areaCenterY(area) + size * 0.06
  const start = (): void => {
    void openLesson(lesson.content.id)
  }

  return (
    <group
      position={[0, centerY, 0]}
      onPointerDown={(event) => {
        event.stopPropagation()
        start()
      }}
    >
      <Board size={size} legLength={centerY - size / 2 - ISLAND_Y + 0.2}>
        <group scale={size * 0.74}>
          <HanziMesh hanzi={lesson.hanzi} color={palette.ink} />
        </group>
      </Board>
      {stars > 0 && (
        <group position={[0, size * 0.7, 0.3]}>
          <Stars count={3} earned={stars} size={size * 0.13} />
        </group>
      )}
    </group>
  )
}

/** Canvas 上面的部分：名字 + 小兔的邀请 */
export function HomeHud() {
  const lesson = useAppStore((state) => state.nextLesson)
  const stars = useAppStore((state) => (lesson ? (state.progress[lesson.content.id]?.stars ?? 0) : 0))
  const openLesson = useAppStore((state) => state.openLesson)
  const top = useRef<HTMLDivElement>(null)
  useInset(top, 'top')

  return (
    <>
      <div className="ss-top" ref={top}>
        <div className="ss-wordmark">六六识字</div>
      </div>
      {lesson && (
        <Dialog
          lineKey={`${lesson.content.id}-${stars}`}
          line={
            stars > 0 ? (
              <>
                {highlight(lesson.content.result.line, lesson.content.char)}
                <span className="ss-meta"> · 最好成绩 {stars} 颗星</span>
              </>
            ) : (
              <>今天来认识{highlight(`「${lesson.content.char}」`, lesson.content.char)}</>
            )
          }
          actions={
            <div className="ss-actions">
              <Button size="large" type="primary" onClick={() => void openLesson(lesson.content.id)}>
                {stars > 0 ? '再学一次' : '开始学习'}
              </Button>
            </div>
          }
        />
      )}
    </>
  )
}
