import * as THREE from 'three'
import type { StrokePoint } from '@/content/types'

/**
 * hanzi-writer-data 的字框：x ∈ [0, 1024]，y ∈ [-124, 900]（y 轴向上），
 * 所以中心在 (512, 388)。归一化后字占据 [-0.5, 0.5]²。
 */
export const EM_SIZE = 1024
export const EM_CENTER_X = 512
export const EM_CENTER_Y = 388

export const toUnitX = (x: number): number => (x - EM_CENTER_X) / EM_SIZE
export const toUnitY = (y: number): number => (y - EM_CENTER_Y) / EM_SIZE
export const fromUnitX = (x: number): number => x * EM_SIZE + EM_CENTER_X
export const fromUnitY = (y: number): number => y * EM_SIZE + EM_CENTER_Y

export interface BuiltStroke {
  geometry: THREE.BufferGeometry
  /** 归一化字框坐标下的骨架线 */
  path: THREE.Vector2[]
  /** 与 path 一一对应的弧长比例 0..1 */
  arc: number[]
}

export interface BuildOptions {
  /** 笔画厚度（字框归一化单位） */
  depth: number
  /** 倒角大小 */
  bevel: number
}

const ARITY: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, Z: 0 }

/** 解析 SVG 路径，返回若干闭合轮廓（曲线已折成线段） */
export function parseOutline(d: string, curveSteps = 10): THREE.Vector2[][] {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:[eE][-+]?\d+)?/g) ?? []
  const contours: THREE.Vector2[][] = []
  let cmd = ''
  let nums: number[] = []
  let cur = new THREE.Vector2()
  let start = new THREE.Vector2()
  let points: THREE.Vector2[] | null = null

  const flush = (): void => {
    // 闭包里会给 points 重新赋值，TS 的类型收窄在这里不可靠，按声明类型取用
    const current = points as THREE.Vector2[] | null
    const need = ARITY[cmd.toUpperCase()] ?? 0
    if (cmd === '' || nums.length < need) return
    const a = nums
    nums = []
    const rel = cmd === cmd.toLowerCase()
    // 相对坐标要加上当前点，绝对坐标直接用
    const at = (x: number, y: number): THREE.Vector2 => new THREE.Vector2(rel ? cur.x + x : x, rel ? cur.y + y : y)
    switch (cmd.toUpperCase()) {
      case 'M': {
        if (current && current.length > 1) contours.push(current)
        start = at(a[0]!, a[1]!)
        cur = start.clone()
        points = [cur.clone()]
        // M 之后多出来的坐标对是隐式的 lineto
        cmd = rel ? 'l' : 'L'
        break
      }
      case 'L': {
        const p = at(a[0]!, a[1]!)
        current?.push(p)
        cur = p
        break
      }
      case 'H':
      case 'V': {
        // 只给一个坐标：H 改 x，V 改 y
        const value = a[0]!
        const p =
          cmd.toUpperCase() === 'H'
            ? new THREE.Vector2(rel ? cur.x + value : value, cur.y)
            : new THREE.Vector2(cur.x, rel ? cur.y + value : value)
        current?.push(p)
        cur = p
        break
      }
      case 'Q': {
        const p = at(a[2]!, a[3]!)
        sampleQuadratic(current, cur, at(a[0]!, a[1]!), p, curveSteps)
        cur = p
        break
      }
      case 'C': {
        const p = at(a[4]!, a[5]!)
        sampleCubic(current, cur, at(a[0]!, a[1]!), at(a[2]!, a[3]!), p, curveSteps)
        cur = p
        break
      }
      case 'Z': {
        if (current && current.length > 1) contours.push(current)
        points = null
        cur = start.clone()
        break
      }
      default:
        break
    }
  }

  for (const token of tokens) {
    if (/^[a-zA-Z]$/.test(token)) {
      flush()
      cmd = token
      nums = []
      if (token.toUpperCase() === 'Z') flush()
    } else {
      nums.push(Number(token))
      flush()
    }
  }
  flush()
  const rest = points as THREE.Vector2[] | null
  if (rest && rest.length > 1) contours.push(rest)
  return contours
}

function sampleQuadratic(out: THREE.Vector2[] | null, p0: THREE.Vector2, c: THREE.Vector2, p1: THREE.Vector2, steps: number): void {
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const m = 1 - t
    out?.push(new THREE.Vector2(m * m * p0.x + 2 * m * t * c.x + t * t * p1.x, m * m * p0.y + 2 * m * t * c.y + t * t * p1.y))
  }
}

function sampleCubic(out: THREE.Vector2[] | null, p0: THREE.Vector2, c1: THREE.Vector2, c2: THREE.Vector2, p1: THREE.Vector2, steps: number): void {
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const m = 1 - t
    out?.push(
      new THREE.Vector2(
        m * m * m * p0.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * p1.x,
        m * m * m * p0.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * p1.y,
      ),
    )
  }
}

function signedArea(points: THREE.Vector2[]): number {
  let sum = 0
  for (let i = 0; i < points.length; i++) {
    const a = points[i]!
    const b = points[(i + 1) % points.length]!
    sum += a.x * b.y - b.x * a.y
  }
  return sum / 2
}

function contains(outer: THREE.Vector2[], inner: THREE.Vector2[]): boolean {
  // 取内侧轮廓的几个顶点做射线法，多数在里面就算包含
  let inside = 0
  const probes = [0, Math.floor(inner.length / 3), Math.floor((inner.length * 2) / 3)]
  for (const index of probes) {
    const p = inner[index % inner.length]!
    let hit = false
    for (let i = 0, j = outer.length - 1; i < outer.length; j = i++) {
      const a = outer[i]!
      const b = outer[j]!
      if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hit = !hit
    }
    if (hit) inside++
  }
  return inside >= 2
}

/** 轮廓 → 可挤出的形状：不被别的轮廓包含的是实体，被包含的是孔 */
function contoursToShapes(contours: THREE.Vector2[][]): THREE.Shape[] {
  interface Item {
    points: THREE.Vector2[]
    area: number
    parent: Item | null
  }
  const items: Item[] = contours.filter((c) => c.length >= 3).map((points) => ({ points, area: Math.abs(signedArea(points)), parent: null }))
  for (const item of items) {
    for (const other of items) {
      if (other === item || other.area <= item.area) continue
      if (contains(other.points, item.points) && (!item.parent || other.area < item.parent.area)) item.parent = other
    }
  }
  const shapes: THREE.Shape[] = []
  for (const item of items.filter((i) => !i.parent)) {
    const shape = new THREE.Shape(item.points)
    for (const hole of items.filter((i) => i.parent === item)) shape.holes.push(new THREE.Path(hole.points))
    shapes.push(shape)
  }
  return shapes
}

/** 点到折线的弧长位置 */
function arcAt(p: THREE.Vector2, path: THREE.Vector2[], arc: number[]): number {
  let best = Infinity
  let result = 0
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1]!
    const b = path[i]!
    const dx = b.x - a.x
    const dy = b.y - a.y
    const lenSq = dx * dx + dy * dy
    const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq))
    const d = Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy))
    if (d < best) {
      best = d
      result = arc[i - 1]! + t * (arc[i]! - arc[i - 1]!)
    }
  }
  return result
}

/**
 * 把一笔的轮廓和骨架线变成带“沿笔画进度”属性的 3D 几何体。
 * 着色器按 aProgress 和进度值比较，就能让笔画沿书写方向逐段显现。
 */
export function buildStroke(outline: string, median: StrokePoint[], options: BuildOptions): BuiltStroke {
  const shapes = contoursToShapes(parseOutline(outline))
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: options.depth,
    bevelEnabled: options.bevel > 0,
    bevelThickness: options.bevel,
    bevelSize: options.bevel,
    bevelSegments: 3,
    curveSegments: 4,
  })
  geometry.translate(-EM_CENTER_X, -EM_CENTER_Y, -options.depth / 2)
  geometry.scale(1 / EM_SIZE, 1 / EM_SIZE, 1)

  const path = median.map(([x, y]) => new THREE.Vector2(toUnitX(x), toUnitY(y)))
  const arc = [0]
  for (let i = 1; i < path.length; i++) arc.push(arc[i - 1]! + path[i - 1]!.distanceTo(path[i]!))
  const total = arc[arc.length - 1] || 1
  for (let i = 0; i < arc.length; i++) arc[i] = arc[i]! / total

  const position = geometry.getAttribute('position')
  const progress = new Float32Array(position.count)
  const point = new THREE.Vector2()
  for (let i = 0; i < position.count; i++) {
    point.set(position.getX(i), position.getY(i))
    progress[i] = arcAt(point, path, arc)
  }
  geometry.setAttribute('aProgress', new THREE.BufferAttribute(progress, 1))
  geometry.computeBoundingBox()
  geometry.computeBoundingSphere()
  return { geometry, path, arc }
}

/** 骨架线上弧长比例为 t 的位置 */
export function samplePath(path: THREE.Vector2[], arc: number[], t: number): THREE.Vector2 {
  if (path.length === 0) return new THREE.Vector2()
  const clamped = Math.max(0, Math.min(1, t))
  for (let i = 1; i < path.length; i++) {
    if (clamped <= arc[i]!) {
      const span = arc[i]! - arc[i - 1]!
      return new THREE.Vector2().lerpVectors(path[i - 1]!, path[i]!, span === 0 ? 0 : (clamped - arc[i - 1]!) / span)
    }
  }
  return path[path.length - 1]!.clone()
}

const cache = new Map<string, BuiltStroke[]>()

/** 同一笔画数据只构建一次 */
export function buildCharacter(strokes: string[], medians: StrokePoint[][], options: BuildOptions): BuiltStroke[] {
  const key = `${options.depth}:${options.bevel}:${strokes.join('|')}`
  let built = cache.get(key)
  if (!built) {
    built = strokes.map((outline, i) => buildStroke(outline, medians[i]!, options))
    cache.set(key, built)
  }
  return built
}
