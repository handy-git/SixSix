import { useRef } from 'react'
import { Button } from 'animal-island-ui'
import { Stars } from '@/three/Fx'
import { LittleKid, PathPebbles, WordStone } from '@/three/HomeKid'
import { ISLAND_Y } from '@/three/IslandScene'
import { useStageArea } from '@/three/useStageArea'
import { useAppStore } from '@/store/useAppStore'
import { Dialog, highlight, useInset } from '@/ui/Hud'

/** Canvas 里的部分：第一块字牌立在岛上，小朋友在上面等着一起闯关 */
export function HomeWorld() {
  const area = useStageArea()
  const lesson = useAppStore((state) => state.nextLesson)
  const stars = useAppStore((state) => (lesson ? (state.progress[lesson.content.id]?.stars ?? 0) : 0))
  const openLesson = useAppStore((state) => state.openLesson)

  if (!lesson) return null
  const stoneWidth = Math.min(area.width * 0.28, area.height * 0.58)
  const stoneHeight = stoneWidth * 0.84
  const centerX = area.width > 14 ? area.width * 0.05 : 0
  const groundY = ISLAND_Y + 0.02
  const stoneY = groundY + stoneHeight / 2 + stoneWidth * 0.095
  const stoneTop = stoneY + stoneHeight / 2
  const pathSpan = Math.min(stoneWidth * 3.1, area.width * 0.4)
  const start = (): void => {
    void openLesson(lesson.content.id)
  }

  return (
    <group
      onPointerDown={(event) => {
        event.stopPropagation()
        start()
      }}
    >
      <group position={[centerX, ISLAND_Y + 0.09, 0]}>
        <PathPebbles stoneWidth={stoneWidth} span={pathSpan} />
      </group>
      <group position={[centerX, stoneY, 0.45]}>
        <WordStone hanzi={lesson.hanzi} width={stoneWidth} />
      </group>
      <LittleKid position={[centerX, stoneTop + 0.02, 1.16]} scale={stoneWidth * 0.39} />
      {stars > 0 && (
        <group position={[centerX + stoneWidth * 0.72, stoneTop + stoneWidth * 0.7, 1.2]}>
          <Stars count={3} earned={stars} size={stoneWidth * 0.13} />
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
        <div className="ss-home-topbar">
          <div className="ss-wordmark">六六识字</div>
          <div className="ss-level-pill">第 1 关 · 大</div>
        </div>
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
              <>小岛上的{highlight(`「${lesson.content.char}」`, lesson.content.char)}字牌亮起来了</>
            )
          }
          extra={
            <div className="ss-home-tip">
              <span className="ss-meta">和小伙伴一起闯五关</span>
              <span className="ss-home-steps">玩 · 认 · 练 · 写 · 说</span>
            </div>
          }
          actions={
            <div className="ss-actions">
              <Button size="large" type="primary" className="ss-main-button" onClick={() => void openLesson(lesson.content.id)}>
                {stars > 0 ? '再闯一次' : '出发闯关'}
              </Button>
            </div>
          }
        />
      )}
    </>
  )
}
