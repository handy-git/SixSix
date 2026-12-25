import { useMemo } from 'react'
import * as THREE from 'three'
import { Clone, useGLTF } from '@react-three/drei'
import { toonifyMaterials } from './toon'

export type KayKitModelName =
  | 'cloud_big'
  | 'cloud_small'
  | 'hill_A'
  | 'hill_B'
  | 'rock_A'
  | 'rock_B'
  | 'rock_C'
  | 'tree_A'
  | 'tree_B'
  | 'trees_large'
  | 'waterlily_A'
  | 'waterplant_A'
  | 'flag_green'
  | 'fence_wood'
  | 'house_red'
  | 'windmill'
  | 'bridge'
  | 'bush'
  | 'bench'

export const KAYKIT_MODEL_NAMES: KayKitModelName[] = [
  'cloud_big',
  'cloud_small',
  'hill_A',
  'hill_B',
  'rock_A',
  'rock_B',
  'rock_C',
  'tree_A',
  'tree_B',
  'trees_large',
  'waterlily_A',
  'waterplant_A',
  'flag_green',
  'fence_wood',
  'house_red',
  'windmill',
  'bridge',
  'bush',
  'bench',
]

interface KayKitModelProps {
  name: KayKitModelName
  /** 目标高度（与 width/span 三选一） */
  height?: number
  /** 目标 X 轴宽度 */
  width?: number
  /** 目标水平占地最长边（栅栏、桥、石头、云、山丘等长度方向不一定是 X 的模型用它最安全） */
  span?: number
  position?: [number, number, number]
  rotationY?: number
  scaleMultiplier?: number
}

/** Kay Lousberg KayKit 场景模型：Drei useGLTF 加载 + Clone 实例化 + Three Box3 贴地对齐 */
export function KayKitModel({
  name,
  height = 2,
  width,
  span,
  position = [0, 0, 0],
  rotationY = 0,
  scaleMultiplier = 1,
}: KayKitModelProps) {
  const gltf = useGLTF(`/models/scene/${name}.glb`, false)
  const prepared = useMemo(() => {
    toonifyMaterials(gltf.scene)
    const box = new THREE.Box3().setFromObject(gltf.scene)
    const size = box.getSize(new THREE.Vector3())
    let baseScale: number
    if (span !== undefined) {
      baseScale = span / Math.max(size.x, size.z, 0.001)
    } else if (width !== undefined) {
      baseScale = width / Math.max(size.x, 0.001)
    } else {
      baseScale = height / Math.max(size.y, 0.001)
    }
    const scale = baseScale * scaleMultiplier
    return {
      scale,
      x: -((box.min.x + box.max.x) / 2) * scale,
      y: -box.min.y * scale,
      z: -((box.min.z + box.max.z) / 2) * scale,
    }
  }, [gltf.scene, height, width, span, scaleMultiplier])

  return (
    <group position={position} rotation-y={rotationY}>
      <group scale={prepared.scale} position={[prepared.x, prepared.y, prepared.z]}>
        <Clone object={gltf.scene} />
      </group>
    </group>
  )
}

/** 预加载场景模型 */
export function preloadKayKitModels(): void {
  for (const name of KAYKIT_MODEL_NAMES) useGLTF.preload(`/models/scene/${name}.glb`, false)
}
