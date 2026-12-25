import * as THREE from 'three'
import { toonGradient } from './toon'

/** 可按书写进度显现的笔画材质 */
export interface RevealMaterial {
  material: THREE.MeshToonMaterial
  /** 0..1，1 表示整笔完全显现 */
  reveal: { value: number }
}

const VERTEX_HEAD = /* glsl */ `
attribute float aProgress;
varying float vProgress;
`

const FRAGMENT_HEAD = /* glsl */ `
uniform float uReveal;
uniform vec3 uEdgeColor;
uniform vec3 uGhostColor;
varying float vProgress;
`

/**
 * 在卡通材质上打补丁：沿笔画进度没写到的部分画成底稿色，写到的部分才是本来的颜色，
 * 显现前沿混入一点浅色，看起来像还没干的墨。uReveal = 1 时整笔都是本来的颜色。
 */
export function createRevealMaterial(color: string, options: { edge?: string; ghost?: string; reveal?: number } = {}): RevealMaterial {
  const reveal = { value: options.reveal ?? 1 }
  const edge = { value: new THREE.Color(options.edge ?? '#ffffff') }
  const ghost = { value: new THREE.Color(options.ghost ?? color) }
  const material = new THREE.MeshToonMaterial({ color, gradientMap: toonGradient() })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uReveal = reveal
    shader.uniforms.uEdgeColor = edge
    shader.uniforms.uGhostColor = ghost
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${VERTEX_HEAD}`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvProgress = aProgress;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${FRAGMENT_HEAD}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float written = 1.0 - step(uReveal, vProgress);
        diffuseColor.rgb = mix(uGhostColor, diffuseColor.rgb, written);
        float edgeBand = written * (1.0 - smoothstep(0.0, 0.05, uReveal - vProgress)) * (1.0 - step(0.999, uReveal));
        diffuseColor.rgb = mix(diffuseColor.rgb, uEdgeColor, edgeBand * 0.85);`,
      )
  }
  // 所有笔画共用同一份编译结果
  material.customProgramCacheKey = () => 'hanzi-reveal-v1'
  return { material, reveal }
}
