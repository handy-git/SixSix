import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { gsap } from 'gsap'
import { palette } from './palette'
import { toonGradient } from './toon'

const STAR_SHAPE = (() => {
  const shape = new THREE.Shape()
  const points = 5
  const outer = 0.5
  const inner = 0.24
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
})()

interface StarsProps {
  /** 一共几颗 */
  count: number
  /** 拿到几颗 */
  earned: number
  /** 星星大小 */
  size: number
}

/** 一排星星依次弹出；没拿到的是浅色的 */
export function Stars({ count, earned, size }: StarsProps) {
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(() => {
    const built = new THREE.ExtrudeGeometry(STAR_SHAPE, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 2,
    })
    built.center()
    return built
  }, [])

  useLayoutEffect(() => {
    const meshes = group.current?.children ?? []
    const ctx = gsap.context(() => {
      meshes.forEach((mesh, i) => {
        gsap.fromTo(
          mesh.scale,
          { x: 0, y: 0, z: 0 },
          { x: size, y: size, z: size, duration: 0.5, ease: 'back.out(2.4)', delay: 0.35 + i * 0.18 },
        )
      })
    })
    return () => {
      ctx.revert()
    }
  }, [size])

  const gap = size * 1.3
  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} geometry={geometry} position={[(i - (count - 1) / 2) * gap, 0, 0]} scale={0.001}>
          <meshToonMaterial color={i < earned ? palette.star : '#e6dcc3'} gradientMap={toonGradient()} />
        </mesh>
      ))}
    </group>
  )
}

const LEAF_COUNT = 40
const LEAF_COLORS = [palette.coral, palette.mint, palette.star, palette.leafLight, palette.white]

interface Particle {
  position: THREE.Vector3
  velocity: THREE.Vector3
  rotation: THREE.Euler
  spin: THREE.Vector3
  /** 1 → 0 */
  life: number
}

interface LeafBurstProps {
  /** 每次加 1 就从 origin 炸开一次 */
  trigger: number
  origin: [number, number, number]
}

/** 一次性撒花：几十片小叶子向上炸开再落下，落地后消失 */
export function LeafBurst({ trigger, origin }: LeafBurstProps) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: LEAF_COUNT }, () => ({
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        rotation: new THREE.Euler(),
        spin: new THREE.Vector3(),
        life: 0,
      })),
    [],
  )
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seen = useRef(trigger)

  useLayoutEffect(() => {
    particles.forEach((_, i) => {
      mesh.current?.setColorAt(i, new THREE.Color(LEAF_COLORS[i % LEAF_COLORS.length]!))
    })
    if (mesh.current?.instanceColor) mesh.current.instanceColor.needsUpdate = true
  }, [])

  useLayoutEffect(() => {
    if (trigger === seen.current) return
    seen.current = trigger
    for (const particle of particles) {
      particle.position.set(origin[0], origin[1], origin[2])
      const angle = Math.random() * Math.PI * 2
      const speed = 1.5 + Math.random() * 3
      particle.velocity.set(Math.cos(angle) * speed, 3 + Math.random() * 3.5, Math.sin(angle) * speed * 0.5)
      particle.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
      particle.spin.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10)
      particle.life = 1
    }
  }, [trigger, origin, particles])

  useFrame((_, delta) => {
    const instanced = mesh.current
    if (!instanced) return
    const dt = Math.min(delta, 0.033)
    particles.forEach((particle, i) => {
      if (particle.life > 0) {
        particle.velocity.y -= 5.5 * dt
        particle.velocity.multiplyScalar(1 - 0.6 * dt)
        particle.position.addScaledVector(particle.velocity, dt)
        particle.rotation.x += particle.spin.x * dt
        particle.rotation.y += particle.spin.y * dt
        particle.life -= dt / 1.7
      }
      const scale = Math.max(0, Math.min(1, particle.life * 3))
      dummy.position.copy(particle.position)
      dummy.rotation.copy(particle.rotation)
      dummy.scale.set(0.085 * scale, 0.03 * scale, 0.15 * scale)
      dummy.updateMatrix()
      instanced.setMatrixAt(i, dummy.matrix)
    })
    instanced.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, LEAF_COUNT]} frustumCulled={false}>
      <sphereGeometry args={[1, 6, 4]} />
      <meshToonMaterial gradientMap={toonGradient()} />
    </instancedMesh>
  )
}
