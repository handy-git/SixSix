import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import type { HanziStrokeData } from '@/content/types'
import { HanziMesh } from './HanziMesh'
import { palette } from './palette'
import { toonGradient } from './toon'

function StoneGrid({ size }: { size: number }) {
  const bars = useMemo(() => {
    const inner = size * 0.92
    const half = inner / 2
    const slot = inner / 14
    const dash = slot * 0.62
    const thickness = size * 0.008
    const list: Array<{ position: [number, number, number]; args: [number, number, number] }> = [
      { position: [0, half, 0], args: [inner + thickness, thickness, 0.008] },
      { position: [0, -half, 0], args: [inner + thickness, thickness, 0.008] },
      { position: [half, 0, 0], args: [thickness, inner + thickness, 0.008] },
      { position: [-half, 0, 0], args: [thickness, inner + thickness, 0.008] },
    ]
    for (let i = 0; i < 7; i++) {
      const offset = -half + slot * (i + 0.5)
      list.push({ position: [offset, 0, 0], args: [dash, thickness, 0.008] })
      list.push({ position: [0, offset, 0], args: [thickness, dash, 0.008] })
    }
    return list
  }, [size])

  return (
    <>
      {bars.map((bar, index) => (
        <mesh key={index} position={bar.position}>
          <boxGeometry args={bar.args} />
          <meshToonMaterial color={palette.stoneGrid} />
        </mesh>
      ))}
    </>
  )
}

interface WordStoneProps {
  hanzi: HanziStrokeData
  width: number
}

/** 首页地图上的第一个字块 */
export function WordStone({ hanzi, width }: WordStoneProps) {
  const height = width * 0.84
  const depth = width * 0.28
  const face = width * 0.78
  const gradientMap = toonGradient()

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={-height / 2 - width * 0.06}>
        <ringGeometry args={[width * 0.49, width * 0.56, 32]} />
        <meshBasicMaterial color={palette.accent} transparent opacity={0.24} depthWrite={false} />
      </mesh>
      <RoundedBox
        args={[width * 1.06, width * 0.12, width * 0.44]}
        radius={width * 0.055}
        smoothness={3}
        position={[0, -height / 2 - width * 0.035, -width * 0.02]}
      >
        <meshToonMaterial color={palette.stoneDark} gradientMap={gradientMap} />
      </RoundedBox>
      <RoundedBox args={[width, height, depth]} radius={width * 0.13} smoothness={4}>
        <meshToonMaterial color={palette.stone} gradientMap={gradientMap} />
      </RoundedBox>
      <mesh position={[-width * 0.31, height * 0.28, depth / 2 + 0.01]} scale={[0.16, 0.07, 0.02]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <RoundedBox
        args={[face, face, depth * 0.22]}
        radius={width * 0.075}
        smoothness={3}
        position-z={depth / 2 + width * 0.022}
      >
        <meshToonMaterial color={palette.stoneFace} gradientMap={gradientMap} />
      </RoundedBox>
      <group position-z={depth / 2 + width * 0.05}>
        <StoneGrid size={face * 0.86} />
      </group>
      <HanziMesh hanzi={hanzi} scale={width * 0.62} position-z={depth / 2 + width * 0.09} />
    </group>
  )
}

interface LittleKidProps {
  position: [number, number, number]
  scale?: number
}

/** 站在当前字块上、轻轻跳动的卡通小朋友 */
export function LittleKid({ position, scale = 1 }: LittleKidProps) {
  const root = useRef<THREE.Group>(null)
  const armLeft = useRef<THREE.Group>(null)
  const armRight = useRef<THREE.Group>(null)
  const baseY = position[1]
  const gradientMap = toonGradient()

  useFrame(({ clock }) => {
    const kid = root.current
    if (!kid) return
    const time = clock.elapsedTime
    const bounce = Math.abs(Math.sin(time * 2.15))
    kid.position.y = baseY + bounce * 0.18 * scale
    kid.rotation.z = Math.sin(time * 2.15) * 0.035
    if (armLeft.current) armLeft.current.rotation.z = -0.62 - bounce * 0.16
    if (armRight.current) armRight.current.rotation.z = 0.62 + bounce * 0.16 + Math.sin(time * 3.1) * 0.1
  })

  return (
    <>
      <mesh
        position={[position[0], position[1] + 0.025, position[2] + 0.04]}
        rotation-x={-Math.PI / 2}
        scale={scale}
      >
        <circleGeometry args={[0.31, 24]} />
        <meshBasicMaterial color="#286f69" transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <group ref={root} position={position} scale={scale}>
        {[-0.16, 0.16].map((x) => (
          <group key={x} position-x={x}>
            <mesh position-y={0.26}>
              <capsuleGeometry args={[0.105, 0.22, 6, 12]} />
              <meshToonMaterial color={palette.kidPants} gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 0.07, 0.075]} scale={[1, 0.62, 1.22]}>
              <sphereGeometry args={[0.14, 16, 12]} />
              <meshToonMaterial color={palette.kidShoe} gradientMap={gradientMap} />
            </mesh>
          </group>
        ))}

        <RoundedBox args={[0.58, 0.55, 0.36]} radius={0.17} smoothness={3} position-y={0.72}>
          <meshToonMaterial color={palette.kidShirt} gradientMap={gradientMap} />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.27, 0.06]} radius={0.08} smoothness={3} position={[0, 0.66, 0.2]}>
          <meshToonMaterial color={palette.kidPants} gradientMap={gradientMap} />
        </RoundedBox>

        <group ref={armLeft} position={[-0.37, 0.83, 0.01]} rotation-z={-0.62}>
          <mesh position-y={-0.17}>
            <capsuleGeometry args={[0.09, 0.26, 6, 12]} />
            <meshToonMaterial color={palette.kidShirt} gradientMap={gradientMap} />
          </mesh>
          <mesh position-y={-0.37}>
            <sphereGeometry args={[0.105, 14, 10]} />
            <meshToonMaterial color={palette.kidSkin} gradientMap={gradientMap} />
          </mesh>
        </group>
        <group ref={armRight} position={[0.37, 0.83, 0.01]} rotation-z={0.62}>
          <mesh position-y={-0.17}>
            <capsuleGeometry args={[0.09, 0.26, 6, 12]} />
            <meshToonMaterial color={palette.kidShirt} gradientMap={gradientMap} />
          </mesh>
          <mesh position-y={-0.37}>
            <sphereGeometry args={[0.105, 14, 10]} />
            <meshToonMaterial color={palette.kidSkin} gradientMap={gradientMap} />
          </mesh>
        </group>

        <mesh position={[0, 1.35, 0]}>
          <sphereGeometry args={[0.43, 24, 18]} />
          <meshToonMaterial color={palette.kidSkin} gradientMap={gradientMap} />
        </mesh>
        {[-0.42, 0.42].map((x) => (
          <mesh key={x} position={[x, 1.35, 0]}>
            <sphereGeometry args={[0.11, 14, 10]} />
            <meshToonMaterial color={palette.kidSkin} gradientMap={gradientMap} />
          </mesh>
        ))}
        <mesh position={[0, 1.58, -0.06]} scale={[1.05, 0.62, 1.02]}>
          <sphereGeometry args={[0.43, 20, 16]} />
          <meshToonMaterial color={palette.kidHair} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.15, 1.64, 0.28]} scale={[0.9, 0.5, 0.45]}>
          <sphereGeometry args={[0.16, 16, 12]} />
          <meshToonMaterial color={palette.kidHair} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.15, 1.66, 0.29]} scale={[0.9, 0.5, 0.45]}>
          <sphereGeometry args={[0.16, 16, 12]} />
          <meshToonMaterial color={palette.kidHair} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.05, 1.93, -0.02]} scale={[0.5, 0.65, 0.5]}>
          <sphereGeometry args={[0.16, 14, 10]} />
          <meshToonMaterial color={palette.kidHair} gradientMap={gradientMap} />
        </mesh>

        {[-0.15, 0.15].map((x) => (
          <group key={x}>
            <mesh position={[x, 1.4, 0.39]}>
              <sphereGeometry args={[0.055, 14, 10]} />
              <meshBasicMaterial color={palette.kidHair} />
            </mesh>
            <mesh position={[x + 0.015, 1.415, 0.438]}>
              <sphereGeometry args={[0.016, 8, 6]} />
              <meshBasicMaterial color={palette.white} />
            </mesh>
          </group>
        ))}
        {[-0.27, 0.27].map((x) => (
          <mesh key={x} position={[x, 1.24, 0.36]} scale={[1, 0.58, 0.36]}>
            <sphereGeometry args={[0.095, 14, 10]} />
            <meshToonMaterial color={palette.kidBlush} gradientMap={gradientMap} />
          </mesh>
        ))}
        <mesh position={[0, 1.29, 0.435]}>
          <sphereGeometry args={[0.035, 10, 8]} />
          <meshToonMaterial color={palette.kidBlush} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 1.19, 0.42]} rotation-z={Math.PI}>
          <torusGeometry args={[0.105, 0.022, 8, 18, Math.PI]} />
          <meshBasicMaterial color={palette.kidHair} />
        </mesh>
      </group>
    </>
  )
}

const PEBBLES = [
  { span: 1.14, z: 0.52, scale: 0.32, tilt: 0.28 },
  { span: 0.92, z: 0.3, scale: 0.37, tilt: -0.2 },
  { span: 0.7, z: 0.1, scale: 0.42, tilt: 0.24 },
  { span: 0.48, z: -0.08, scale: 0.47, tilt: -0.18 },
  { span: 0.28, z: -0.18, scale: 0.52, tilt: 0.16 },
] as const

/** 通向第一个字块的小石路 */
export function PathPebbles({ stoneWidth, span }: { stoneWidth: number; span: number }) {
  const gradientMap = toonGradient()
  return (
    <group>
      {PEBBLES.map((pebble, index) => (
        <RoundedBox
          key={index}
          args={[stoneWidth * pebble.scale, stoneWidth * 0.06, stoneWidth * pebble.scale * 0.82]}
          radius={stoneWidth * 0.07}
          smoothness={3}
          position={[-span * pebble.span, 0, pebble.z]}
          rotation-y={pebble.tilt}
        >
          <meshToonMaterial color={palette.path} gradientMap={gradientMap} />
        </RoundedBox>
      ))}
    </group>
  )
}
