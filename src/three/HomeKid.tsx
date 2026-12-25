import { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import type { HanziStrokeData } from '@/content/types'
import { HanziMesh } from './HanziMesh'
import { groundShadowMaterial, softRadialTexture, toonGradient } from './toon'
import { palette } from './palette'

/** 字块主体与底座相对 width 的比例，供关卡地图精确把角色放到顶面 */
export const STONE_BODY_RATIO = 0.94
export const STONE_PLINTH_RATIO = 0.11

/** 田字格签名：暖白底上清晰的珊瑚色外框与十字虚线，512 高清画布抗锯齿 */
function useTianziTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 512
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, 512, 512)
    ctx.strokeStyle = palette.stoneGrid
    ctx.lineCap = 'butt'

    ctx.lineWidth = 8
    ctx.strokeRect(10, 10, 492, 492)

    ctx.save()
    ctx.setLineDash([20, 14])
    ctx.lineWidth = 5.5
    ctx.globalAlpha = 0.85
    ctx.beginPath()
    ctx.moveTo(256, 12)
    ctx.lineTo(256, 500)
    ctx.moveTo(12, 256)
    ctx.lineTo(500, 256)
    ctx.stroke()
    ctx.restore()

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return texture
  }, [])
}

interface WordStoneProps {
  hanzi: HanziStrokeData
  width: number
}

/**
 * 关卡地图上的田字格字块：厚边薄荷青积木 + 暖白纸面 + 清晰田字格。
 * 局部原点 = 字块在草地上的落点中心（顶面在 y = width * (STONE_PLINTH_RATIO + STONE_BODY_RATIO)）。
 */
export function WordStone({ hanzi, width }: WordStoneProps) {
  const gradientMap = toonGradient()
  const gridTexture = useTianziTexture()
  const sandPatch = useMemo(
    () =>
      softRadialTexture('stone-sand-patch', [
        [0, 'rgba(246, 226, 165, 0.92)'],
        [0.55, 'rgba(240, 219, 152, 0.68)'],
        [0.82, 'rgba(234, 214, 148, 0.24)'],
        [1, 'rgba(230, 210, 145, 0)'],
      ]),
    [],
  )

  const bodyH = width * STONE_BODY_RATIO
  const plinthH = width * STONE_PLINTH_RATIO
  const depth = width * 0.58
  const face = width * 0.8
  const bodyCenterY = plinthH + bodyH / 2
  const faceZ = depth / 2 + width * 0.012
  const gridZ = faceZ + width * 0.026
  const hanziZ = depth / 2 + width * 0.056

  return (
    <group>
      {/* 字块脚下柔和渐隐的暖沙空地与接触落影 */}
      <mesh rotation-x={-Math.PI / 2} position-y={0.006} scale={[width * 0.86, width * 0.72, 1]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial map={sandPatch} transparent depthWrite={false} />
      </mesh>
      <mesh
        rotation-x={-Math.PI / 2}
        position={[0.06, 0.012, 0.08]}
        scale={[width * 0.68, width * 0.5, 1]}
        material={groundShadowMaterial()}
      >
        <planeGeometry args={[2, 2]} />
      </mesh>

      {/* 双层厚底座：顶面精确停在 plinthH */}
      <RoundedBox
        args={[width * 1.06, plinthH * 0.5, depth * 1.14]}
        radius={plinthH * 0.2}
        smoothness={3}
        position={[0, plinthH * 0.25, 0]}
      >
        <meshToonMaterial color={palette.stoneRim} gradientMap={gradientMap} />
      </RoundedBox>
      <RoundedBox
        args={[width, plinthH * 0.58, depth * 1.06]}
        radius={plinthH * 0.2}
        smoothness={3}
        position={[0, plinthH * 0.71, 0]}
      >
        <meshToonMaterial color={palette.stoneDark} gradientMap={gradientMap} />
      </RoundedBox>

      {/* 薄荷青厚边主体 */}
      <RoundedBox args={[width, bodyH, depth]} radius={width * 0.12} smoothness={4} position={[0, bodyCenterY, 0]}>
        <meshToonMaterial color={palette.stone} gradientMap={gradientMap} />
      </RoundedBox>
      {/* 底部深薄荷收口 */}
      <RoundedBox
        args={[width * 0.94, width * 0.055, depth * 1.015]}
        radius={width * 0.026}
        smoothness={3}
        position={[0, plinthH + width * 0.035, 0]}
      >
        <meshToonMaterial color={palette.stoneDark} gradientMap={gradientMap} />
      </RoundedBox>

      {/* 正方形暖白字牌面 */}
      <RoundedBox
        args={[face, face, width * 0.05]}
        radius={width * 0.06}
        smoothness={4}
        position={[0, bodyCenterY, faceZ]}
      >
        <meshToonMaterial color={palette.stoneFace} gradientMap={gradientMap} />
      </RoundedBox>

      {/* 田字格网格 */}
      <mesh position={[0, bodyCenterY, gridZ]}>
        <planeGeometry args={[face * 0.94, face * 0.94]} />
        <meshBasicMaterial map={gridTexture} transparent depthWrite={false} />
      </mesh>

      {/* 有厚度的汉字 */}
      <HanziMesh
        hanzi={hanzi}
        scale={face * 0.84}
        position={[0, bodyCenterY, hanziZ]}
        color={palette.ink}
        depth={0.1}
        bevel={0.016}
      />
    </group>
  )
}
