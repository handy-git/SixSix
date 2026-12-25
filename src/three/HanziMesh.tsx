import { useEffect, useImperativeHandle, useMemo, type Ref } from 'react'
import * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'
import type { HanziStrokeData } from '@/content/types'
import { buildCharacter, type BuiltStroke } from './hanziGeometry'
import { createRevealMaterial, type RevealMaterial } from './materials'
import { palette } from './palette'

type GroupProps = ThreeElements['group']

export interface StrokeEntry {
  built: BuiltStroke
  mesh: THREE.Mesh
  material: RevealMaterial
}

export interface HanziHandle {
  strokes: StrokeEntry[]
  /** 设置第 index 笔的显现进度 0..1 */
  setReveal(index: number, value: number): void
  setAllReveal(value: number): void
}

interface Props extends Omit<GroupProps, 'ref'> {
  ref?: Ref<HanziHandle>
  hanzi: HanziStrokeData
  color?: string
  /** 显现前沿的浅色 */
  edgeColor?: string
  /** 没写到的部分显示的颜色，默认与本来的颜色相同（即整笔可见） */
  ghostColor?: string
  depth?: number
  bevel?: number
  /** 初始显现进度 */
  reveal?: number
}

/**
 * 一个汉字：每一笔是一个独立的 3D 网格，占据 [-0.5, 0.5] 的字框。
 * 通过 ref 在不触发重渲染的情况下驱动显现进度。
 */
export function HanziMesh({
  ref,
  hanzi,
  color = palette.ink,
  edgeColor = '#fff6dc',
  ghostColor,
  depth = 0.07,
  bevel = 0.014,
  reveal = 1,
  ...props
}: Props) {
  const strokes = useMemo<StrokeEntry[]>(
    () =>
      buildCharacter(hanzi.strokes, hanzi.medians, { depth, bevel }).map((built) => {
        const material = createRevealMaterial(color, { edge: edgeColor, ghost: ghostColor ?? color, reveal })
        const mesh = new THREE.Mesh(built.geometry, material.material)
        return { built, mesh, material }
      }),
    // color 通过副作用更新，避免换色时重建网格打断动画；reveal/edge 只取初始值
    [hanzi, depth, bevel, edgeColor, ghostColor],
  )

  useEffect(
    () => () => {
      strokes.forEach((s) => s.material.material.dispose())
    },
    [strokes],
  )

  useEffect(() => {
    strokes.forEach((s) => s.material.material.color.set(color))
  }, [strokes, color])

  useImperativeHandle(
    ref,
    () => ({
      strokes,
      setReveal: (index, value) => {
        const stroke = strokes[index]
        if (stroke) stroke.material.reveal.value = value
      },
      setAllReveal: (value) => {
        strokes.forEach((s) => {
          s.material.reveal.value = value
        })
      },
    }),
    [strokes],
  )

  return (
    <group {...props}>
      {strokes.map((stroke, i) => (
        <primitive key={i} object={stroke.mesh} />
      ))}
    </group>
  )
}
