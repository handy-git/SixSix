import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { sfx } from '@/audio'
import type { LoadedLesson } from '@/content/types'
import { Board } from '@/three/Board'
import { HanziMesh, type HanziHandle } from '@/three/HanziMesh'
import { ISLAND_Y } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'

/** 认字：三笔按笔顺从两侧飞进来，合成一个字 */
export function IntroScene({ lesson, offsetX = 0 }: { lesson: LoadedLesson; offsetX?: number }) {
  const area = useStageArea()
  const boardSize = Math.min(area.width * 0.3, area.height * 0.8)
  const charScale = boardSize * 0.84
  const group = useRef<THREE.Group>(null)
  const hanzi = useRef<HanziHandle>(null)
  const centerY = areaCenterY(area)
  const legLength = Math.max(0, centerY - boardSize * 0.545 - ISLAND_Y + 0.2)

  useLayoutEffect(() => {
    const handle = hanzi.current
    const root = group.current
    if (!handle || !root) return
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline()
      handle.strokes.forEach((stroke, i) => {
        const from = i % 2 === 0 ? -1 : 1
        gsap.set(stroke.mesh.position, { x: from * 1.5, y: 1.1, z: 0.8 })
        gsap.set(stroke.mesh.scale, { x: 1.3, y: 1.3, z: 1.3 })
        const at = i * 0.34
        timeline.to(stroke.mesh.position, { x: 0, y: 0, z: 0, duration: 0.5, ease: 'power2.out' }, at)
        timeline.to(stroke.mesh.scale, { x: 1, y: 1, z: 1, duration: 0.45, ease: 'power2.out' }, at)
        timeline.call(() => sfx.play('pop'), undefined, at + 0.5)
      })
      // 最后一笔落定，整个字轻轻一顿
      const end = handle.strokes.length * 0.34 + 0.1
      timeline.fromTo(
        root.scale,
        { x: charScale * 1.06, y: charScale * 1.06, z: charScale * 1.06 },
        { x: charScale, y: charScale, z: charScale, duration: 0.4, ease: 'power2.out' },
        end,
      )
    })
    return () => {
      ctx.revert()
    }
  }, [charScale])

  return (
    <group position={[offsetX, centerY, 0]}>
      <Board size={boardSize} legLength={legLength}>
        <group ref={group} scale={charScale}>
          <HanziMesh ref={hanzi} hanzi={lesson.hanzi} color={palette.ink} />
        </group>
      </Board>
    </group>
  )
}
