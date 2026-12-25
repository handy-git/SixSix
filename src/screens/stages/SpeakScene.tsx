import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import type { LoadedLesson } from '@/content/types'
import type { SpeakState, Stage } from '@/engine'
import { asStage, useStageValue, type LessonDriver } from '@/lesson/LessonRuntime'
import { Board } from '@/three/Board'
import { LeafBurst } from '@/three/Fx'
import { HanziMesh } from '@/three/HanziMesh'
import { ISLAND_Y } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'

interface Props {
  stage: Stage<unknown>
  lesson: LoadedLesson
  driver: LessonDriver
  offsetX?: number
}

/** 说：把字摆在面前，听孩子读出来 */
export function SpeakScene(props: Props) {
  return (
    <SpeakStageView
      stage={asStage<SpeakState>(props.stage)}
      lesson={props.lesson}
      driver={props.driver}
      offsetX={props.offsetX ?? 0}
    />
  )
}

function SpeakStageView({
  stage,
  lesson,
  driver,
  offsetX,
}: {
  stage: Stage<SpeakState>
  lesson: LoadedLesson
  driver: LessonDriver
  offsetX: number
}) {
  const area = useStageArea()
  const size = Math.min(area.width * 0.62, area.height * 0.76)
  const centerY = areaCenterY(area)
  const charScale = size * 0.84
  const legLength = Math.max(0, centerY - size * 0.545 - ISLAND_Y + 0.2)
  const phase = useStageValue(stage, (state) => state.phase)
  const charRoot = useRef<THREE.Group>(null)
  const halo = useRef<THREE.Group>(null)
  const haloMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const haloInnerMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const [burst, setBurst] = useState(0)

  useEffect(() => {
    if (phase === 'done') setBurst((previous) => previous + 1)
  }, [phase])

  useFrame(({ clock }, delta) => {
    const listening = phase === 'listening'
    const time = clock.elapsedTime
    const pulse = listening ? 1 + Math.sin(time * 3.4) * 0.04 : 1
    if (halo.current) {
      halo.current.visible = phase !== 'done'
      halo.current.scale.setScalar(pulse)
    }
    if (haloMaterial.current) {
      haloMaterial.current.opacity = listening ? 0.42 + Math.sin(time * 4.2) * 0.12 : 0.12
    }
    if (haloInnerMaterial.current) {
      haloInnerMaterial.current.opacity = listening ? 0.2 + Math.sin(time * 4.2 + 1) * 0.06 : 0.06
    }

    const char = charRoot.current
    if (char) {
      const target = listening ? 1 + Math.sin(time * 3.4) * 0.014 : phase === 'done' ? 1.025 : 1
      const current = char.scale.x
      const next = current + (charScale * target - current) * (1 - Math.exp(-Math.min(delta, 0.05) * 12))
      char.scale.setScalar(next)
    }
  })

  return (
    <group
      position={[offsetX, centerY, 0]}
      onPointerDown={(event) => {
        if (phase !== 'prompt') return
        event.stopPropagation()
        driver.dispatch({ type: 'speakStart' })
      }}
    >
      <Board size={size} legLength={legLength}>
        <group ref={halo} position-z={size * 0.03}>
          <mesh>
            <ringGeometry args={[size * 0.49, size * 0.525, 48]} />
            <meshBasicMaterial ref={haloMaterial} color={palette.accent} transparent opacity={0.12} depthWrite={false} />
          </mesh>
          <mesh>
            <ringGeometry args={[size * 0.57, size * 0.585, 48]} />
            <meshBasicMaterial ref={haloInnerMaterial} color={palette.accent} transparent opacity={0.06} depthWrite={false} />
          </mesh>
        </group>
        <group ref={charRoot} position-z={size * 0.045} scale={charScale}>
          <HanziMesh hanzi={lesson.hanzi} color={palette.ink} />
        </group>
      </Board>
      <LeafBurst trigger={burst} origin={[0, size * 0.2, 0.6]} />
    </group>
  )
}
