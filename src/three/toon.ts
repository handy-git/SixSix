import * as THREE from 'three'

let gradient: THREE.DataTexture | null = null

/** 卡通材质用的四阶灰度条：亮面、中间调、暗面、最暗 */
export function toonGradient(): THREE.DataTexture {
  if (!gradient) {
    const steps = new Uint8Array([120, 175, 222, 255])
    gradient = new THREE.DataTexture(steps, steps.length, 1, THREE.RedFormat)
    gradient.minFilter = THREE.NearestFilter
    gradient.magFilter = THREE.NearestFilter
    gradient.generateMipmaps = false
    gradient.needsUpdate = true
  }
  return gradient
}

export function toonMaterial(color: string): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({ color, gradientMap: toonGradient() })
}
