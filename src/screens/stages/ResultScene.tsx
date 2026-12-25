import { useLayoutEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import type { LoadedLesson } from '@/content/types'
import type { ResultState, Stage } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import { HanziMesh } from '@/three/HanziMesh'
import { LeafBurst, Stars } from '@/three/Fx'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'

interface Props {
  stage: Stage<unknown>
  lesson: LoadedLesson
}

/** 结算：学会的字立在小岛上，星星依次弹出 */
export function ResultScene({ stage, lesson, offsetX = 0 }: Props & { offsetX?: number }) {
  const result = asStage<ResultState>(stage)
  const stars = useStageValue(result, (s) => s.stars)
  const area = useStageArea()
  const size = Math.min(area.width * 0.56, area.height * 0.6)
  const centerY = areaCenterY(area) - size * 0.1
  const group = useRef<THREE.Group>(null)
  const [burst, setBurst] = useState(0)

  useLayoutEffect(() => {
    const target = group.current
    if (!target) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        target.scale,
        { x: size * 0.5, y: size * 0.5, z: size * 0.5 },
        { x: size, y: size, z: size, duration: 0.55, ease: 'back.out(1.7)' },
      )
    })
    const timer = window.setTimeout(() => setBurst((n) => n + 1), 350)
    return () => {
      ctx.revert()
      window.clearTimeout(timer)
    }
  }, [size])

  return (
    <>
      <group position={[offsetX, centerY, 0]}>
        <group ref={group} scale={size}>
          <HanziMesh hanzi={lesson.hanzi} color={palette.ink} />
        </group>
      </group>
      <group position={[offsetX, centerY + size * 0.68, 0.4]}>
        <Stars count={3} earned={stars} size={size * 0.2} />
      </group>
      <LeafBurst trigger={burst} origin={[offsetX, centerY + size * 0.3, 0.6]} />
    </>
  )
}
