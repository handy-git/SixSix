import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { gsap } from 'gsap'
import type { LoadedLesson } from '@/content/types'
import type { Stage, TraceState } from '@/engine'
import { asStage, useStageValue, type LessonDriver } from '@/lesson/LessonRuntime'
import { Board } from '@/three/Board'
import { HanziMesh, type HanziHandle } from '@/three/HanziMesh'
import { samplePath, toUnitX, toUnitY } from '@/three/hanziGeometry'
import { ISLAND_Y } from '@/three/IslandScene'
import { palette } from '@/three/palette'
import { areaCenterY, useStageArea } from '@/three/useStageArea'
import { useTracePointer } from '@/three/useTracePointer'

interface Props {
  stage: Stage<unknown>
  lesson: LoadedLesson
  driver: LessonDriver
}

/** 书写：在田字格木牌上按笔顺描红 */
export function TraceScene(props: Props) {
  return <TraceStageView stage={asStage<TraceState>(props.stage)} lesson={props.lesson} driver={props.driver} />
}

interface ViewProps {
  stage: Stage<TraceState>
  lesson: LoadedLesson
  driver: LessonDriver
}

function TraceStageView({ stage, lesson, driver }: ViewProps) {
  const area = useStageArea()
  const size = Math.min(area.width * 0.86, area.height * 0.8)
  const charScale = size * 0.84
  const centerY = areaCenterY(area)
  const legLength = centerY - size / 2 - ISLAND_Y + 0.2

  const board = useRef<THREE.Group>(null)
  const paper = useRef<THREE.Group>(null)
  const hanzi = useRef<HanziHandle>(null)
  const dot = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const ringMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const cursor = useRef<THREE.Mesh>(null)

  const shown = useRef(0)
  const lastStroke = useRef(-1)
  const hintUntil = useRef(0)
  const finger = useMemo(() => new THREE.Vector2(), [])

  const { gl, camera } = useThree()

  // 开发时把“字坐标 → 屏幕坐标”暴露出来，方便用脚本模拟手指描红
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const probe = new THREE.Vector3()
    const toScreen = (x: number, y: number): [number, number] => {
      const target = paper.current
      if (!target) return [0, 0]
      probe.set(toUnitX(x), toUnitY(y), 0.12)
      target.localToWorld(probe)
      probe.project(camera)
      const rect = gl.domElement.getBoundingClientRect()
      return [rect.left + ((probe.x + 1) / 2) * rect.width, rect.top + ((1 - probe.y) / 2) * rect.height]
    }
    Object.assign(window, { __trace: { toScreen } })
    return () => {
      delete (window as unknown as Record<string, unknown>).__trace
    }
  }, [gl, camera])

  const strokeDoneTick = useStageValue(stage, (s) => s.strokeDoneTick)
  const wrongTick = useStageValue(stage, (s) => s.wrongTick)
  const hintTick = useStageValue(stage, (s) => s.hintTick)
  const done = useStageValue(stage, (s) => s.done)

  useTracePointer(
    paper,
    {
      start: (point) => driver.dispatch({ type: 'traceStart', point }),
      move: (point) => {
        finger.set(toUnitX(point[0]), toUnitY(point[1]))
        driver.dispatch({ type: 'traceMove', point })
      },
      end: () => driver.dispatch({ type: 'traceEnd' }),
    },
    !done,
  )

  useFrame(({ clock }, delta) => {
    const handle = hanzi.current
    if (!handle) return
    const state = stage.getState()
    const dt = Math.min(delta, 0.05)

    // 换到下一笔时，上一笔直接显满
    if (state.strokeIndex !== lastStroke.current) {
      const previous = handle.strokes[lastStroke.current]
      if (previous) previous.material.reveal.value = 1
      lastStroke.current = state.strokeIndex
      shown.current = state.done ? 1 : state.progress
    }

    // 显现进度平滑地追上引擎的进度；演示期间交给 GSAP
    if (performance.now() >= hintUntil.current) {
      const target = state.done ? 1 : state.progress
      shown.current += (target - shown.current) * (1 - Math.exp(-dt * 26))
      const current = handle.strokes[state.strokeIndex]
      if (current) current.material.reveal.value = shown.current
    }

    // 起笔点停在“该落笔的位置”，没在写的时候一圈圈往外扩提醒孩子
    const stroke = handle.strokes[state.strokeIndex]
    const waiting = !!stroke && !state.tracing && !state.done
    if (stroke) {
      const at = samplePath(stroke.built.path, stroke.built.arc, state.progress)
      dot.current?.position.set(at.x, at.y, 0.1)
      ring.current?.position.set(at.x, at.y, 0.09)
    }
    if (dot.current) dot.current.visible = waiting
    if (ring.current) ring.current.visible = waiting
    if (waiting && ring.current && ringMaterial.current) {
      const phase = (clock.elapsedTime % 1.2) / 1.2
      ring.current.scale.setScalar(1 + phase * 0.9)
      ringMaterial.current.opacity = 0.7 * (1 - phase)
    }

    if (cursor.current) {
      cursor.current.visible = state.tracing
      cursor.current.position.set(finger.x, finger.y, 0.12)
    }
  })

  // 木牌入场
  useEffect(() => {
    const target = board.current
    if (!target) return
    const tween = gsap.fromTo(target.scale, { x: 0.9, y: 0.9, z: 0.9 }, { x: 1, y: 1, z: 1, duration: 0.45, ease: 'power3.out' })
    return () => {
      tween.kill()
    }
  }, [])

  // 写完一笔：这一笔鼓一下
  useEffect(() => {
    const mesh = hanzi.current?.strokes[stage.getState().strokeIndex - 1]?.mesh
    if (!mesh) return
    const tween = gsap.fromTo(
      mesh.scale,
      { x: 1.1, y: 1.1, z: 1.7 },
      { x: 1, y: 1, z: 1, duration: 0.45, ease: 'power2.out', overwrite: true },
    )
    return () => {
      tween.kill()
    }
  }, [stage, strokeDoneTick])

  // 起笔位置错了：木牌左右晃一下
  useEffect(() => {
    const target = board.current
    if (wrongTick === 0 || !target) return
    const tween = gsap.fromTo(target.position, { x: -size * 0.025 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.25)' })
    return () => {
      tween.kill()
    }
  }, [wrongTick, size])

  // 演示笔顺：整笔写一遍再回到孩子写到的地方
  useEffect(() => {
    const state = stage.getState()
    const stroke = hanzi.current?.strokes[state.strokeIndex]
    if (!stroke || state.done) return
    hintUntil.current = performance.now() + 1700
    const tween = gsap.fromTo(
      stroke.material.reveal,
      { value: state.progress },
      {
        value: 1,
        duration: 0.75,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          hintUntil.current = 0
        },
      },
    )
    return () => {
      tween.kill()
      hintUntil.current = 0
    }
  }, [stage, hintTick])

  return (
    <group ref={board} position={[0, centerY, 0]}>
      <Board size={size} legLength={legLength}>
        <group ref={paper} scale={charScale}>
          <HanziMesh ref={hanzi} hanzi={lesson.hanzi} color={palette.ink} ghostColor={palette.guide} reveal={0} />
          <mesh ref={ring}>
            <ringGeometry args={[0.05, 0.062, 32]} />
            <meshBasicMaterial ref={ringMaterial} color={palette.accent} transparent opacity={0.7} depthWrite={false} />
          </mesh>
          <mesh ref={dot}>
            <sphereGeometry args={[0.032, 16, 12]} />
            <meshToonMaterial color={palette.accent} />
          </mesh>
          <mesh ref={cursor} visible={false}>
            <sphereGeometry args={[0.055, 16, 12]} />
            <meshBasicMaterial color={palette.accent} transparent opacity={0.5} depthWrite={false} />
          </mesh>
        </group>
      </Board>
    </group>
  )
}
