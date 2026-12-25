import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useAppStore } from '@/store/useAppStore'
import { KayKitModel, preloadKayKitModels } from './KayKitModel'
import { palette } from './palette'

/** 岛面草地高度（课程内字牌腿部以它为地面基准） */
export const ISLAND_Y = -1.7
export const ISLAND_Z = -5.5
export const ISLAND_RX = 16.5
export const ISLAND_RZ = 9.5
export const SEA_Y = ISLAND_Y - 0.95

/** 课程五步用的固定机位（保持不变，保证五步场景取景稳定） */
export const CAMERA_POSITION = new THREE.Vector3(0, 3.3, 14.4)
export const CAMERA_TARGET = new THREE.Vector3(0, 0.4, 0)
export const CAMERA_FOV = 38

/** 首页机位：森林入口，小狐狸站在小路上挥手，地平线留出蓝天带 */
export const HOME_CAMERA_POSITION = new THREE.Vector3(0, 4.4, 14.8)
export const HOME_CAMERA_TARGET = new THREE.Vector3(-0.4, 1.35, 0)
export const HOME_CAMERA_FOV = 38

/** 关卡详情相机横向跟随偏移，由 GSAP 驱动平滑过渡 */
export const mapCameraPan = { x: 0 }

// 提前开始拉取 KayKit 模型，减少首屏等待
preloadKayKitModels()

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
  float t = smoothstep(0.0, 0.24, normalize(vDir).y);
  gl_FragColor = vec4(mix(horizon, top, t), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

function Sky() {
  const ref = useRef<THREE.Mesh>(null)
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color('#5cc5f2') },
          horizon: { value: new THREE.Color('#e4f8ff') },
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
      <sphereGeometry args={[120, 32, 16]} />
    </mesh>
  )
}

/** 草地贴图：整张岛一张贴图，柔和嫩绿渐变加零星浅草点 */
function useGrassTexture(): THREE.CanvasTexture | null {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 512
    const ctx = canvas.getContext('2d')!
    const radial = ctx.createRadialGradient(256, 240, 30, 256, 256, 265)
    radial.addColorStop(0, '#8ee06f')
    radial.addColorStop(0.6, '#7dd160')
    radial.addColorStop(1, '#6cc451')
    ctx.fillStyle = radial
    ctx.fillRect(0, 0, 512, 512)

    let seed = 19
    const rand = (): number => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }
    ctx.strokeStyle = 'rgba(88, 172, 68, 0.3)'
    ctx.lineCap = 'round'
    ctx.lineWidth = 4
    for (let i = 0; i < 180; i++) {
      const angle = rand() * Math.PI * 2
      const r = Math.sqrt(rand()) * 236
      const x = 256 + Math.cos(angle) * r
      const y = 256 + Math.sin(angle) * r
      ctx.beginPath()
      ctx.moveTo(x - 5, y)
      ctx.quadraticCurveTo(x, y - 5, x + 5, y)
      ctx.stroke()
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return texture
  }, [])
}

function useWaveTexture(): THREE.CanvasTexture | null {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 256
    const ctx = canvas.getContext('2d')!
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.lineCap = 'round'
    const arcs: Array<[number, number, number]> = [
      [42, 48, 20],
      [168, 34, 15],
      [112, 128, 24],
      [214, 152, 18],
      [44, 206, 17],
      [176, 222, 21],
    ]
    for (const [x, y, w] of arcs) {
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(x - w, y)
      ctx.quadraticCurveTo(x, y - w * 0.55, x + w, y)
      ctx.stroke()
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(14, 14)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
}

function Sea() {
  const waves = useWaveTexture()
  const seaGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(700, 700, 1, 32)
    const pos = geo.attributes.position!
    const colors = new Float32Array(pos.count * 3)
    const near = new THREE.Color('#3eb8ea')
    const far = new THREE.Color('#8be2f5')
    const c = new THREE.Color()
    for (let i = 0; i < pos.count; i++) {
      const t = THREE.MathUtils.clamp((pos.getY(i) + 120) / 360, 0, 1)
      c.copy(near).lerp(far, t)
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (waves) {
      waves.offset.x += dt * 0.003
      waves.offset.y -= dt * 0.004
    }
  })

  return (
    <group position={[0, SEA_Y, -60]}>
      <mesh rotation-x={-Math.PI / 2} geometry={seaGeometry}>
        <meshBasicMaterial vertexColors />
      </mesh>
      {waves && (
        <mesh rotation-x={-Math.PI / 2} position-y={0.015}>
          <planeGeometry args={[700, 700]} />
          <meshBasicMaterial map={waves} transparent opacity={0.65} depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}

function Island() {
  const grass = useGrassTexture()
  const sandHeight = 1.45
  return (
    <group position={[0, ISLAND_Y, ISLAND_Z]}>
      <group scale={[ISLAND_RX, 1, ISLAND_RZ]}>
        <mesh rotation-x={-Math.PI / 2} position-y={0.002}>
          <circleGeometry args={[1, 96]} />
          {grass ? <meshToonMaterial map={grass} /> : <meshToonMaterial color={palette.grass} />}
        </mesh>
        <mesh position-y={-sandHeight / 2}>
          <cylinderGeometry args={[1, 1.12, sandHeight, 96, 1, true]} />
          <meshToonMaterial color={palette.beach} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={SEA_Y - ISLAND_Y + 0.012}>
          <ringGeometry args={[1.075, 1.28, 96]} />
          <meshBasicMaterial color={palette.seaShallow} transparent opacity={0.78} depthWrite={false} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={SEA_Y - ISLAND_Y + 0.024}>
          <ringGeometry args={[1.07, 1.095, 96]} />
          <meshBasicMaterial color={palette.foam} depthWrite={false} />
        </mesh>
      </group>
    </group>
  )
}

/** 弯曲泥土小路：Three CatmullRomCurve3 曲线生成条带，从左向右延展 */
function useRibbonGeometry(points: Array<[number, number]>, width: number, y: number): THREE.BufferGeometry {
  return useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, y, z)))
    const segments = 120
    const positions: number[] = []
    const indices: number[] = []
    const half = width / 2
    for (let i = 0; i <= segments; i++) {
      const t = i / segments
      const p = curve.getPointAt(t)
      const tangent = curve.getTangentAt(t)
      const nx = -tangent.z
      const nz = tangent.x
      const len = Math.hypot(nx, nz) || 1
      positions.push(p.x + (nx / len) * half, y, p.z + (nz / len) * half)
      positions.push(p.x - (nx / len) * half, y, p.z - (nz / len) * half)
      if (i < segments) {
        const a = i * 2
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
      }
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return geo
  }, [points, width, y])
}

const PATH_POINTS: Array<[number, number]> = [
  [-14, -2.2],
  [-9.5, -0.6],
  [-5, 1.2],
  [0, 1.5],
  [5, 1.3],
  [10, 0.2],
  [15, -1.8],
]

function DirtPath() {
  const border = useRibbonGeometry(PATH_POINTS, 2.5, ISLAND_Y + 0.008)
  const inner = useRibbonGeometry(PATH_POINTS, 2.05, ISLAND_Y + 0.014)
  return (
    <group>
      <mesh geometry={border}>
        <meshToonMaterial color="#dfc07f" />
      </mesh>
      <mesh geometry={inner}>
        <meshToonMaterial color="#f4dca4" />
      </mesh>
    </group>
  )
}

/** 左侧小池塘（睡莲漂在上面）与木桥 */
function Pond() {
  return (
    <group position={[-8.8, ISLAND_Y, -1.4]}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.01}>
        <circleGeometry args={[1, 48]} />
        <meshBasicMaterial color="#f6dfab" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.016} scale={[2.8, 1.85, 1]}>
        <circleGeometry args={[1, 48]} />
        <meshBasicMaterial color="#5ccbf0" />
      </mesh>
      <group position={[-0.9, 0.03, 0.7]}>
        <KayKitModel name="waterlily_A" width={0.85} />
      </group>
      <group position={[1.3, 0.03, -0.8]}>
        <KayKitModel name="waterplant_A" height={0.75} />
      </group>
      <group position={[0, 0, 0.1]} rotation-y={0.2}>
        <KayKitModel name="bridge" span={4.4} />
      </group>
    </group>
  )
}

/** 全部植物、山石、房屋风车与装饰均使用 Kay Lousberg 的 KayKit GLB 模型 */
function ForestProps() {
  const trees: Array<{ name: 'tree_A' | 'tree_B'; pos: [number, number, number]; h: number; rot: number }> = [
    { name: 'tree_A', pos: [-12.6, ISLAND_Y, -8.2], h: 5.2, rot: 0.4 },
    { name: 'tree_B', pos: [-13.2, ISLAND_Y, -2.6], h: 4.6, rot: -0.3 },
    { name: 'tree_B', pos: [-10.6, ISLAND_Y, -7.4], h: 4.6, rot: 1.2 },
    { name: 'tree_A', pos: [-12.2, ISLAND_Y, 3.4], h: 4.0, rot: 0.8 },
    { name: 'tree_B', pos: [12.4, ISLAND_Y, -8.4], h: 5.2, rot: 0.5 },
    { name: 'tree_A', pos: [13.0, ISLAND_Y, -2.8], h: 4.5, rot: 0.9 },
    { name: 'tree_A', pos: [12.2, ISLAND_Y, 3.6], h: 4.0, rot: -0.6 },
    { name: 'tree_A', pos: [-3.2, ISLAND_Y, -13.2], h: 4.5, rot: 0.2 },
    { name: 'tree_B', pos: [2.4, ISLAND_Y, -13.4], h: 4.6, rot: -0.4 },
    { name: 'tree_A', pos: [-6.2, ISLAND_Y, -13.6], h: 4.2, rot: 0.6 },
    { name: 'tree_B', pos: [6.2, ISLAND_Y, -13.8], h: 4.2, rot: -0.2 },
  ]
  return (
    <group>
      {/* 远景背景里的风车和红顶小屋，对应流程图首页天际线 */}
      <KayKitModel name="windmill" width={4.2} position={[-10.2, ISLAND_Y, -9.8]} rotationY={0.15} />
      <KayKitModel name="house_red" width={4.2} position={[7.6, ISLAND_Y, -12]} rotationY={-0.25} />

      {trees.map((t, i) => (
        <KayKitModel key={`tree-${i}`} name={t.name} height={t.h} position={t.pos} rotationY={t.rot} />
      ))}

      {/* 远景树丛与草坡（按水平占地缩放，不放大单轴） */}
      <KayKitModel name="trees_large" span={4.8} position={[-14.2, ISLAND_Y, -11.5]} rotationY={0.4} />
      <KayKitModel name="trees_large" span={4.8} position={[14.2, ISLAND_Y, -11.5]} rotationY={-0.3} />
      <KayKitModel name="hill_A" span={5.0} position={[-15.2, ISLAND_Y - 0.4, -9]} />
      <KayKitModel name="hill_B" span={5.0} position={[15.2, ISLAND_Y - 0.4, -9.5]} />

      {/* 灌木与岩石点缀 */}
      <KayKitModel name="bush" height={1.2} position={[-5.8, ISLAND_Y, -3.2]} />
      <KayKitModel name="bush" height={1.05} position={[6.2, ISLAND_Y, -3.2]} />
      <KayKitModel name="bush" height={1.2} position={[-11.2, ISLAND_Y, 1.6]} />
      <KayKitModel name="bush" height={1.05} position={[11.2, ISLAND_Y, 1.8]} />

      <KayKitModel name="rock_A" span={1.4} position={[-6.6, ISLAND_Y, -4.4]} rotationY={0.5} />
      <KayKitModel name="rock_B" span={1.1} position={[-5.6, ISLAND_Y, -4.6]} rotationY={-0.3} />
      <KayKitModel name="rock_C" span={1.2} position={[6.8, ISLAND_Y, -4.5]} rotationY={0.8} />
      <KayKitModel name="rock_A" span={1.3} position={[9.6, ISLAND_Y, 2.6]} rotationY={-0.4} />

      {/* 小木栅栏（原生长度沿 Z，转 90° 横放，用 span 控制长度）、长椅与小旗 */}
      <KayKitModel name="fence_wood" span={2.3} position={[-12.2, ISLAND_Y, -5]} rotationY={Math.PI / 2 + 0.1} />
      <KayKitModel name="fence_wood" span={2.3} position={[11.8, ISLAND_Y, -5.2]} rotationY={Math.PI / 2 - 0.1} />
      <KayKitModel name="bench" span={1.6} position={[-11.8, ISLAND_Y, 4.4]} rotationY={0.5} />
      <KayKitModel name="flag_green" height={2.2} position={[2.2, ISLAND_Y, -1.2]} rotationY={0.3} />
    </group>
  )
}

const CLOUD_SPOTS: Array<{ pos: [number, number, number]; w: number; big: boolean }> = [
  { pos: [-15, 8.4, -45], w: 6.5, big: true },
  { pos: [-2, 6.4, -45], w: 5.2, big: false },
  { pos: [11, 7.6, -45], w: 6.8, big: true },
  { pos: [25, 6.2, -45], w: 5.4, big: false },
]

/** KayKit 立体云朵慢慢漂 */
function Clouds() {
  const refs = useRef<Array<THREE.Group | null>>([])
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    refs.current.forEach((cloud) => {
      if (!cloud) return
      cloud.position.x += dt * 0.2
      if (cloud.position.x > 50) cloud.position.x = -50
    })
  })
  return (
    <>
      {CLOUD_SPOTS.map((c, i) => (
        <group
          key={i}
          position={c.pos}
          ref={(node) => {
            refs.current[i] = node
          }}
        >
          <KayKitModel name={c.big ? 'cloud_big' : 'cloud_small'} span={c.w} />
        </group>
      ))}
    </>
  )
}

/** 太阳柔光圆盘 */
function Sun() {
  return (
    <group position={[-17.5, 10.4, -46]}>
      <mesh>
        <circleGeometry args={[2.5, 40]} />
        <meshBasicMaterial color="#ffe16b" fog={false} />
      </mesh>
    </group>
  )
}

export function Lighting() {
  return (
    <>
      <hemisphereLight args={['#eef9ff', '#9cc482', 1.3]} />
      <directionalLight position={[-6, 11, 8]} intensity={1.92} color="#fff9ec" />
    </>
  )
}

/** 相机按界面切换：首页森林入口、关卡详情横向平滑跟随、五步固定舞台 */
export function CameraRig() {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const screen = useAppStore((state) => state.screen)

  useLayoutEffect(() => {
    const perspective = camera as THREE.PerspectiveCamera
    const aspect = size.width / Math.max(1, size.height)
    if (screen === 'home') {
      const pullBack = Math.max(1, 1.85 / Math.max(aspect, 0.5))
      perspective.position
        .copy(HOME_CAMERA_POSITION)
        .sub(HOME_CAMERA_TARGET)
        .multiplyScalar(pullBack)
        .add(HOME_CAMERA_TARGET)
      perspective.fov = HOME_CAMERA_FOV
      perspective.lookAt(HOME_CAMERA_TARGET)
    } else if (screen === 'map') {
      perspective.position.set(mapCameraPan.x, 5.2, 15.6)
      perspective.fov = 38
      perspective.lookAt(mapCameraPan.x, 0.75, 0.4)
    } else {
      perspective.position.copy(CAMERA_POSITION)
      perspective.fov = CAMERA_FOV
      perspective.lookAt(CAMERA_TARGET)
    }
    perspective.updateProjectionMatrix()
  }, [camera, screen, size.width, size.height])

  // 关卡详情中地图平移目标变化时实时应用（GSAP 只改 mapCameraPan.x 数字，不触发 React 重渲染）
  useFrame(() => {
    if (screen !== 'map') return
    const perspective = camera as THREE.PerspectiveCamera
    perspective.position.x = mapCameraPan.x
    perspective.lookAt(mapCameraPan.x, 0.75, 0.4)
  })

  return null
}

/** 所有画面共用的 KayKit 森林场景背景 */
export function Scenery() {
  return (
    <>
      <Sea />
      <Island />
      <DirtPath />
      <Pond />
      <ForestProps />
      <Clouds />
      <Sun />
      <Sky />
    </>
  )
}
