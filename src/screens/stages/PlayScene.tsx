import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type { LoadedLesson } from '@/content/types'
import type { PlayState, Stage } from '@/engine'
import { asStage, useStageValue, type LessonDriver } from '@/lesson/LessonRuntime'
import { Board } from '@/three/Board'
import { LeafBurst } from '@/three/Fx'
import { HanziMesh, type HanziHandle } from '@/three/HanziMesh'
import { ISLAND_Y } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'

interface Props {
  stage: Stage<unknown>
  lesson: LoadedLesson
  driver: LessonDriver
  offsetX?: number
}

/** 玩：每点一下，就有一笔从底稿里长出来 */
export function PlayScene(props: Props) {
  return (
    <PlayStageView
      stage={asStage<PlayState>(props.stage)}
      lesson={props.lesson}
      driver={props.driver}
      offsetX={props.offsetX ?? 0}
    />
  )
}

function PlayStageView({
  stage,
  lesson,
  driver,
  offsetX,
}: {
  stage: Stage<PlayState>
  lesson: LoadedLesson
  driver: LessonDriver
  offsetX: number
}) {
  const area = useStageArea()
  const size = Math.min(area.width * 0.62, area.height * 0.76)
  const centerY = areaCenterY(area)
  const legLength = Math.max(0, centerY - size * 0.545 - ISLAND_Y + 0.2)
  const taps = useStageValue(stage, (state) => state.taps)
  const tapTick = useStageValue(stage, (state) => state.tapTick)
  const hanzi = useRef<HanziHandle>(null)
  const [burst, setBurst] = useState({ n: 0, at: [0, 0, 0] as [number, number, number] })

  useEffect(() => {
    if (tapTick === 0) return
    setBurst((previous) => ({ n: previous.n + 1, at: [0, size * 0.05, 0.5] }))
  }, [size, tapTick])

  useFrame((_, delta) => {
    const handle = hanzi.current
    if (!handle) return
    const step = 1 - Math.exp(-Math.min(delta, 0.05) * 14)
    handle.strokes.forEach((stroke, index) => {
      const target = index < taps ? 1 : 0
      const current = stroke.material.reveal.value
      if (Math.abs(target - current) < 0.002) {
        stroke.material.reveal.value = target
      } else {
        stroke.material.reveal.value = current + (target - current) * step
      }
    })
  })

  return (
    <group
      position={[offsetX, centerY, 0]}
      onPointerDown={(event) => {
        event.stopPropagation()
        driver.dispatch({ type: 'playTap' })
      }}
    >
      <Board size={size} legLength={legLength}>
        <group scale={size * 0.84}>
          <HanziMesh ref={hanzi} hanzi={lesson.hanzi} color={palette.ink} ghostColor={palette.guide} reveal={0} />
        </group>
      </Board>
      <LeafBurst trigger={burst.n} origin={burst.at} />
      <mesh position-z={-0.08}>
        <planeGeometry args={[size * 1.18, size * 1.18]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
