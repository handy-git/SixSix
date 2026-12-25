import * as THREE from 'three'

let gradient: THREE.DataTexture | null = null
let shadowMap: THREE.CanvasTexture | null = null
let groundShadowMat: THREE.MeshBasicMaterial | null = null

/** 卡通材质用的四阶灰度条：亮面、中间调、暗面、最暗 */
export function toonGradient(): THREE.DataTexture {
  if (!gradient) {
    const steps = new Uint8Array([110, 168, 222, 255])
    gradient = new THREE.DataTexture(steps, steps.length, 1, THREE.RedFormat)
    gradient.minFilter = THREE.NearestFilter
    gradient.magFilter = THREE.NearestFilter
    gradient.generateMipmaps = false
    gradient.needsUpdate = true
  }
  return gradient
}

/** 柔和径向渐变阴影贴图，铺在地面/顶面上让物体稳稳落地 */
export function blobShadowTexture(): THREE.CanvasTexture {
  if (!shadowMap) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')!
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.38, 'rgba(255,255,255,0.82)')
    g.addColorStop(0.72, 'rgba(255,255,255,0.32)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    shadowMap = new THREE.CanvasTexture(canvas)
  }
  return shadowMap
}

const radialCache = new Map<string, THREE.CanvasTexture>()

/** 通用柔边径向渐变贴图（太阳光晕、草地软沙斑等，没有硬边圆圈感） */
export function softRadialTexture(key: string, stops: Array<[number, string]>): THREE.CanvasTexture {
  const cached = radialCache.get(key)
  if (cached) return cached
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [offset, color] of stops) g.addColorStop(offset, color)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  radialCache.set(key, texture)
  return texture
}

/** 地面接触阴影共用的材质（深绿半透明，不参与光照） */
export function groundShadowMaterial(): THREE.MeshBasicMaterial {
  if (!groundShadowMat) {
    groundShadowMat = new THREE.MeshBasicMaterial({
      map: blobShadowTexture(),
      color: '#1d5c38',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  }
  return groundShadowMat
}

export function toonMaterial(color: string): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({ color, gradientMap: toonGradient() })
}

const toonifiedRoots = new WeakSet<THREE.Object3D>()

/** 把 GLTF 默认的 Standard 材质换成与小岛一致的卡通材质，保留原贴图与颜色（只处理一次） */
export function toonifyMaterials(root: THREE.Object3D): void {
  if (toonifiedRoots.has(root)) return
  toonifiedRoots.add(root)
  const cache = new Map<string, THREE.MeshToonMaterial>()
  root.traverse((obj) => {
    if (!(obj as THREE.Mesh).isMesh) return
    const mesh = obj as THREE.Mesh
    const src = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial
    const key = `${src.map?.uuid ?? 'none'}_${src.color.getHexString()}_${src.transparent}_${src.alphaTest}`
    let mat = cache.get(key)
    if (!mat) {
      mat = new THREE.MeshToonMaterial({
        map: src.map ?? null,
        color: src.map ? '#ffffff' : src.color,
        gradientMap: toonGradient(),
        transparent: src.transparent,
        alphaTest: src.alphaTest || 0,
        opacity: src.opacity,
      })
      cache.set(key, mat)
    }
    mesh.material = mat
    mesh.frustumCulled = true
  })
}
