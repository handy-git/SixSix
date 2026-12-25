import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { sfx } from '@/audio'
import type { LoadedLesson } from '@/content/types'
import { HanziMesh, type HanziHandle } from '@/three/HanziMesh'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'

/** 初识：三笔按笔顺从两侧飞进来，合成一个字 */
export function IntroScene({ lesson }: { lesson: LoadedLesson }) {
  const area = useStageArea()
  const size = Math.min(area.width * 0.78, area.height * 0.64)
  const group = useRef<THREE.Group>(null)
  const hanzi = useRef<HanziHandle>(null)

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
        { x: size * 1.06, y: size * 1.06, z: size * 1.06 },
        { x: size, y: size, z: size, duration: 0.4, ease: 'power2.out' },
        end,
      )
    })
    return () => {
      ctx.revert()
    }
  }, [size])

  return (
    <group position={[0, areaCenterY(area), 0]}>
      <group ref={group} scale={size}>
        <HanziMesh ref={hanzi} hanzi={lesson.hanzi} color={palette.ink} />
      </group>
    </group>
  )
}
