import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { palette } from './palette'
import { toonGradient } from './toon'

/** 岛面的高度 */
export const ISLAND_Y = -1.7
export const CAMERA_POSITION = new THREE.Vector3(0, 3.3, 14.4)
export const CAMERA_TARGET = new THREE.Vector3(0, 0.4, 0)
export const CAMERA_FOV = 38

const SKY_VERTEX = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const SKY_FRAGMENT = /* glsl */ `
uniform vec3 top;
uniform vec3 horizon;
varying vec3 vDir;
void main() {
  float t = smoothstep(-0.02, 0.6, normalize(vDir).y);
  gl_FragColor = vec4(mix(horizon, top, t), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

/** 天空：跟着相机走的大球，地平线始终在视平线高度 */
function Sky() {
  const ref = useRef<THREE.Mesh>(null)
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color(palette.skyTop) },
          horizon: { value: new THREE.Color(palette.skyHorizon) },
        },
        vertexShader: SKY_VERTEX,
        fragmentShader: SKY_FRAGMENT,
      }),
    [],
  )
  useFrame(({ camera }) => {
    ref.current?.position.copy(camera.position)
  })
  return (
    <mesh ref={ref} material={material} frustumCulled={false}>
      <sphereGeometry args={[95, 32, 16]} />
    </mesh>
  )
}

function useGrassTexture(): THREE.CanvasTexture | null {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.fillStyle = palette.grass
    ctx.fillRect(0, 0, 128, 128)
    // 草地上一排排的小人字纹
    ctx.strokeStyle = palette.grassDark
    ctx.lineWidth = 7
    ctx.lineCap = 'round'
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const x = col * 32 + (row % 2) * 16 + 8
        const y = row * 32 + 12
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.quadraticCurveTo(x + 8, y + 10, x + 16, y)
        ctx.stroke()
      }
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(11, 11)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    return texture
  }, [])
}

function Sea() {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, ISLAND_Y - 1.25, -30]}>
      <planeGeometry args={[600, 600]} />
      <meshToonMaterial color={palette.sea} />
    </mesh>
  )
}

const ISLAND_RADIUS = 19
const ISLAND_Z = -3.5

function Island() {
  const grass = useGrassTexture()
  return (
    <group position={[0, ISLAND_Y, ISLAND_Z]}>
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[ISLAND_RADIUS, 64]} />
        {grass ? <meshToonMaterial map={grass} gradientMap={toonGradient()} /> : <meshToonMaterial color={palette.grass} />}
      </mesh>
      {/* 浅滩 */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.08}>
        <ringGeometry args={[ISLAND_RADIUS, ISLAND_RADIUS + 2.2, 64]} />
        <meshToonMaterial color={palette.beach} side={THREE.DoubleSide} />
      </mesh>
      {/* 岛身 */}
      <mesh position-y={-1.35}>
        <cylinderGeometry args={[ISLAND_RADIUS, ISLAND_RADIUS - 2, 2.5, 64]} />
        <meshToonMaterial color={palette.cliff} />
      </mesh>
      <mesh position-y={-2.9}>
        <cylinderGeometry args={[ISLAND_RADIUS - 2, ISLAND_RADIUS - 3, 0.8, 64]} />
        <meshToonMaterial color={palette.cliffDark} />
      </mesh>
    </group>
  )
}

function Tree({ position, scale }: { position: [number, number, number]; scale: number }) {
  const gradientMap = toonGradient()
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.16, 0.23, 1.4, 8]} />
        <meshToonMaterial color={palette.trunk} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[1.1, 16, 12]} />
        <meshToonMaterial color={palette.leaf} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-0.6, 1.65, 0.2]}>
        <sphereGeometry args={[0.72, 14, 10]} />
        <meshToonMaterial color={palette.leafLight} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.55, 1.7, 0.25]}>
        <sphereGeometry args={[0.78, 14, 10]} />
        <meshToonMaterial color={palette.leaf} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.1, 2.7, -0.2]}>
        <sphereGeometry args={[0.64, 12, 10]} />
        <meshToonMaterial color={palette.leafLight} gradientMap={gradientMap} />
      </mesh>
    </group>
  )
}

const TREES: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-3.6, 0, -6.5], scale: 0.95 },
  { position: [3.9, 0, -7.5], scale: 1.05 },
  { position: [-6.2, 0, -12.5], scale: 1.05 },
  { position: [5.6, 0, -13.5], scale: 1.2 },
  { position: [-13.5, 0, -9], scale: 1.3 },
  { position: [13.8, 0, -7.5], scale: 1.25 },
  { position: [-16.5, 0, 0.5], scale: 1.1 },
  { position: [16.8, 0, 1.5], scale: 1.15 },
]

const BUSHES: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-2.6, 0.1, 4.6], scale: 0.62 },
  { position: [2.7, 0.05, 5], scale: 0.5 },
]

interface DecorPosition {
  position: [number, number, number]
  color: string
  scale: number
}

const FLOWERS: DecorPosition[] = [
  { position: [-7.4, 0, 3.4], color: palette.flowerPink, scale: 0.85 },
  { position: [-5.8, 0, 5.4], color: palette.flowerYellow, scale: 0.7 },
  { position: [5.6, 0, 3.8], color: palette.flowerBlue, scale: 0.8 },
  { position: [7.8, 0, 1.4], color: palette.flowerPink, scale: 0.68 },
  { position: [-10.5, 0, 0.2], color: palette.flowerYellow, scale: 0.75 },
  { position: [10.2, 0, 4.8], color: palette.flowerPink, scale: 0.9 },
]

const MUSHROOM_SPOTS: Array<[number, number, number]> = [
  [-0.22, 0.78, 0.36],
  [0.18, 0.8, 0.28],
  [0.02, 0.72, 0.5],
]

function Flower({ position, color, scale }: DecorPosition) {
  const gradientMap = toonGradient()
  return (
    <group position={position} scale={scale}>
      <mesh position-y={0.36}>
        <cylinderGeometry args={[0.025, 0.035, 0.72, 6]} />
        <meshToonMaterial color={palette.leaf} gradientMap={gradientMap} />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.19, 0.82, Math.sin(angle) * 0.19]} scale={[0.23, 0.1, 0.23]}>
            <sphereGeometry args={[1, 12, 8]} />
            <meshToonMaterial color={color} gradientMap={gradientMap} />
          </mesh>
        )
      })}
      <mesh position-y={0.84}>
        <sphereGeometry args={[0.13, 12, 8]} />
        <meshToonMaterial color={palette.flowerYellow} gradientMap={gradientMap} />
      </mesh>
    </group>
  )
}

function Mushroom({ position, scale }: { position: [number, number, number]; scale: number }) {
  const gradientMap = toonGradient()
  return (
    <group position={position} scale={scale}>
      <mesh position-y={0.28}>
        <cylinderGeometry args={[0.16, 0.22, 0.56, 10]} />
        <meshToonMaterial color="#fff1cd" gradientMap={gradientMap} />
      </mesh>
      <mesh position-y={0.66} scale={[1, 0.55, 1]}>
        <sphereGeometry args={[0.58, 16, 10]} />
        <meshToonMaterial color={palette.mushroom} gradientMap={gradientMap} />
      </mesh>
      {MUSHROOM_SPOTS.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} scale={[0.1, 0.04, 0.1]}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshToonMaterial color={palette.mushroomSpot} gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  )
}

function Rock({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <mesh position={position} scale={[scale, scale * 0.72, scale]} rotation-y={0.4}>
      <dodecahedronGeometry args={[0.55, 0]} />
      <meshToonMaterial color={palette.rock} gradientMap={toonGradient()} />
    </mesh>
  )
}

function Hills() {
  const gradientMap = toonGradient()
  return (
    <group position={[0, ISLAND_Y - 0.7, -38]}>
      {[
        { x: -20, y: 0, scale: [9, 3.2, 5] as [number, number, number], color: '#8cdd7c' },
        { x: -4, y: 0.8, scale: [12, 4.4, 6] as [number, number, number], color: '#73d47a' },
        { x: 16, y: -0.1, scale: [10, 3.5, 5] as [number, number, number], color: '#8edc86' },
        { x: 34, y: -0.4, scale: [11, 3.8, 5] as [number, number, number], color: '#79cf7a' },
      ].map((hill) => (
        <mesh key={hill.x} position={[hill.x, hill.y, 0]} scale={hill.scale}>
          <sphereGeometry args={[1, 20, 12]} />
          <meshToonMaterial color={hill.color} gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  )
}

function Sun() {
  return (
    <group position={[-19, 12, -56]}>
      <mesh>
        <circleGeometry args={[2.6, 32]} />
        <meshBasicMaterial color="#fff1a3" transparent opacity={0.9} />
      </mesh>
      <mesh position-z={-0.02}>
        <circleGeometry args={[4.2, 32]} />
        <meshBasicMaterial color="#fff7c9" transparent opacity={0.18} depthWrite={false} />
      </mesh>
    </group>
  )
}

function Plants() {
  return (
    <group position={[0, ISLAND_Y, ISLAND_Z]}>
      {TREES.map((tree, i) => (
        <Tree key={i} {...tree} />
      ))}
      {BUSHES.map((bush, i) => (
        <mesh key={i} position={bush.position} scale={[bush.scale, bush.scale * 0.8, bush.scale]}>
          <sphereGeometry args={[1, 12, 10]} />
          <meshToonMaterial color={i % 2 === 0 ? palette.leaf : palette.leafLight} gradientMap={toonGradient()} />
        </mesh>
      ))}
      {FLOWERS.map((flower, i) => (
        <Flower key={`flower-${i}`} {...flower} />
      ))}
      <Mushroom position={[-9.2, 0, 4.8]} scale={0.82} />
      <Mushroom position={[8.9, 0, -1.6]} scale={0.68} />
      <Mushroom position={[-4.6, 0, 7.2]} scale={0.58} />
      <Rock position={[5.1, 0.18, 6.2]} scale={0.8} />
      <Rock position={[-8.2, 0.14, -0.8]} scale={0.62} />
    </group>
  )
}

// 竖屏时地平线上方只露得出约 7° 的天空，云要压低才看得见
const CLOUDS: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-6, 6.2, -30], scale: 1.2 },
  { position: [4.5, 7.4, -34], scale: 1.5 },
  { position: [10.5, 5.8, -27], scale: 1.0 },
  { position: [-15, 7.8, -36], scale: 1.4 },
  { position: [21, 6.6, -32], scale: 1.3 },
  { position: [-26, 6.4, -33], scale: 1.2 },
]

const CLOUD_PUFFS: Array<[number, number, number, number]> = [
  [0, 0, 0, 1.5],
  [1.45, -0.2, 0.1, 1.05],
  [-1.35, -0.25, 0, 0.95],
  [0.3, 0.75, -0.1, 0.95],
]

/** 云慢慢飘，是画面里唯一一直在动的环境元素 */
function Clouds() {
  const refs = useRef<Array<THREE.Group | null>>([])
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    refs.current.forEach((cloud) => {
      if (!cloud) return
      cloud.position.x += dt * 0.18
      if (cloud.position.x > 34) cloud.position.x = -34
    })
  })
  return (
    <>
      {CLOUDS.map((cloud, i) => (
        <group
          key={i}
          position={cloud.position}
          scale={cloud.scale}
          ref={(node) => {
            refs.current[i] = node
          }}
        >
          {CLOUD_PUFFS.map(([x, y, z, r], j) => (
            <mesh key={j} position={[x, y, z]} scale={[r, r * 0.78, r]}>
              <sphereGeometry args={[1, 14, 10]} />
              <meshToonMaterial color={palette.cloud} gradientMap={toonGradient()} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  )
}

export function Lighting() {
  return (
    <>
      <hemisphereLight args={['#eaf7ff', '#a9c98a', 1.9]} />
      <directionalLight position={[5, 9, 7]} intensity={1.7} />
    </>
  )
}

/** 把相机摆到略俯视的位置，看木牌时既正又有一点纵深 */
export function CameraRig() {
  const camera = useThree((state) => state.camera)
  useLayoutEffect(() => {
    camera.position.copy(CAMERA_POSITION)
    camera.lookAt(CAMERA_TARGET)
  }, [camera])
  return null
}

/** 所有画面共用的小岛背景 */
export function Scenery() {
  return (
    <>
      <Sea />
      <Hills />
      <Sun />
      <Island />
      <Plants />
      <Clouds />
      <Sky />
    </>
  )
}
