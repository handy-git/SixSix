import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { gsap } from 'gsap'
import type { LoadedLesson } from '@/content/types'
import type { PracticeState, Stage } from '@/engine'
import { asStage, useStageValue, type LessonDriver } from '@/lesson/LessonRuntime'
import { CharacterCard } from '@/three/CharacterCard'
import { LeafBurst } from '@/three/Fx'
import { ISLAND_Y, CAMERA_TARGET } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import { useStageArea, type StageArea } from '@/three/useStageArea'
import { useAppStore } from '@/store/useAppStore'

interface Props {
  stage: Stage<unknown>
  lesson: LoadedLesson
  driver: LessonDriver
}

interface CardSpot {
  x: number
  /** 相对相机注视点的高度 */
  y: number
  tilt: number
}

/** 杆子露出草地的那一截 */
const POST = 0.8

/**
 * 竖屏三个选项时摆成“品”字形，牌子能大一些；
 * 其余情况排成一行（四个以上排两列）。都贴着下方留白区的底边立，杆子不会太长。
 */
function layoutCards(count: number, area: StageArea): { width: number; spots: CardSpot[] } {
  if (count === 3 && area.width < area.height) {
    const width = Math.min(area.width * 0.3, area.height * 0.3)
    const low = area.bottom + POST + width / 2
    return {
      width,
      spots: [
        { x: -width * 1.12, y: low, tilt: 0.05 },
        { x: 0, y: low + width * 0.8, tilt: 0 },
        { x: width * 1.12, y: low, tilt: -0.05 },
      ],
    }
  }
  const columns = count > 3 ? 2 : count
  const rows = Math.ceil(count / columns)
  const width = Math.min(
    (area.width * 0.94) / (columns + 0.4 * (columns - 1)),
    (area.height * 0.86) / (rows + 0.45 * (rows - 1)),
  )
  const low = area.bottom + POST + width / 2
  const spots = Array.from({ length: count }, (_, i): CardSpot => {
    const column = i % columns
    const row = Math.floor(i / columns)
    return { x: (column - (columns - 1) / 2) * width * 1.4, y: low + (rows - 1 - row) * width * 1.45, tilt: 0 }
  })
  return { width, spots }
}

/** 练字：几块字牌立在小岛上，点出写着目标字的那一块 */
export function ChooseScene(props: Props) {
  return <ChooseStageView stage={asStage<PracticeState>(props.stage)} lesson={props.lesson} driver={props.driver} />
}

interface ViewProps {
  stage: Stage<PracticeState>
  lesson: LoadedLesson
  driver: LessonDriver
}

function ChooseStageView({ stage, lesson, driver }: ViewProps) {
  const area = useStageArea()
  const options = useStageValue(stage, (s) => s.options)
  const round = useStageValue(stage, (s) => s.round)
  const correctTick = useStageValue(stage, (s) => s.correctTick)
  const wrongTick = useStageValue(stage, (s) => s.wrongTick)
  const wrongIndex = useStageValue(stage, (s) => s.wrongIndex)
  const hanziMap = useAppStore((state) => state.hanzi)
  const [burst, setBurst] = useState({ n: 0, at: [0, 0, 0] as [number, number, number] })

  const layout = useMemo(() => layoutCards(options.length, area), [options.length, area])
  const { width: cardWidth, spots } = layout

  const cards = useRef<Array<THREE.Group | null>>([])
  const { gl, camera } = useThree()

  // 开发时把每块木牌的屏幕坐标暴露出来，方便用脚本模拟点选
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const probe = new THREE.Vector3()
    Object.assign(window, {
      __choose: {
        options,
        centers: options.map((_, i) => {
          const card = cards.current[i]
          if (!card) return [0, 0]
          probe.setFromMatrixPosition(card.matrixWorld)
          probe.project(camera)
          const rect = gl.domElement.getBoundingClientRect()
          return [rect.left + ((probe.x + 1) / 2) * rect.width, rect.top + ((1 - probe.y) / 2) * rect.height]
        }),
      },
    })
  })

  // 每换一轮，木牌依次弹出
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cards.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card.scale,
          { x: 0.01, y: 0.01, z: 0.01 },
          { x: 1, y: 1, z: 1, duration: 0.4, ease: 'back.out(1.8)', delay: 0.05 + i * 0.07 },
        )
      })
    })
    return () => {
      ctx.revert()
    }
  }, [round, options.length])

  // 答对：那块牌跳一下并撒花
  useEffect(() => {
    if (correctTick === 0) return
    const card = cards.current[options.indexOf(lesson.content.char)]
    if (!card) return
    const groundY = card.position.y
    setBurst((previous) => ({ n: previous.n + 1, at: [card.position.x, groundY, 0.4] }))
    const tween = gsap.to(card.position, {
      y: groundY + cardWidth * 0.14,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out',
    })
    return () => {
      tween.kill()
      card.position.y = groundY
    }
  }, [correctTick, options, lesson.content.char, cardWidth])

  // 点错：那块牌左右摇一下
  useEffect(() => {
    if (wrongTick === 0 || wrongIndex === null) return
    const card = cards.current[wrongIndex]
    const spot = spots[wrongIndex]
    if (!card || !spot) return
    const tween = gsap.fromTo(card.position, { x: spot.x - cardWidth * 0.07 }, { x: spot.x, duration: 0.5, ease: 'elastic.out(1, 0.3)' })
    return () => {
      tween.kill()
      card.position.x = spot.x
    }
  }, [wrongTick, wrongIndex, cardWidth, spots])

  return (
    <>
      {options.map((charName, i) => {
        const spot = spots[i]
        const data = hanziMap[charName]
        if (!spot || !data) return null
        const worldY = CAMERA_TARGET.y + spot.y
        const postLength = worldY - cardWidth / 2 - ISLAND_Y + 0.3
        return (
          <group
            key={`${round}-${i}-${charName}`}
            ref={(node) => {
              cards.current[i] = node
            }}
            position={[spot.x, worldY, 0]}
            rotation-z={spot.tilt}
          >
            <CharacterCard hanzi={data} width={cardWidth} onPick={() => driver.dispatch({ type: 'choose', index: i })} />
            <mesh position={[0, -cardWidth / 2 - postLength / 2 + 0.1, -cardWidth * 0.08]}>
              <boxGeometry args={[cardWidth * 0.09, postLength, cardWidth * 0.09]} />
              <meshToonMaterial color={palette.woodDark} />
            </mesh>
          </group>
        )
      })}
      <LeafBurst trigger={burst.n} origin={burst.at} />
    </>
  )
}
