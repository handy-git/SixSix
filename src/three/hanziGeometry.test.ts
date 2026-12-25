import { describe, expect, it } from 'vitest'
import hanziJson from '../../public/content/hanzi/u5927.json'
import * as THREE from 'three'
import { assertHanzi } from '@/content/validate'
import { EM_SIZE, buildStroke, parseOutline, samplePath } from './hanziGeometry'

const hanzi = assertHanzi(hanziJson, '大')

describe('hanziGeometry', () => {
  it('把轮廓解析成落在字框内的闭合折线', () => {
    const contours = parseOutline(hanzi.strokes[0]!)
    expect(contours).toHaveLength(1)
    const points = contours[0]!
    expect(points.length).toBeGreaterThan(40)
    expect(points[0]).toEqual(points.at(-1))
    for (const point of points) {
      expect(point.x).toBeGreaterThanOrEqual(0)
      expect(point.x).toBeLessThanOrEqual(EM_SIZE)
      expect(point.y).toBeGreaterThanOrEqual(-124)
      expect(point.y).toBeLessThanOrEqual(900)
    }
  })

  it('支持相对坐标和 H/V 命令', () => {
    const points = parseOutline('M 100 100 l 50 0 h 50 v 50 L 100 150 Z')[0]!
    expect(points.length).toBe(5)
    expect(points.map((p) => [p.x, p.y])).toEqual([
      [100, 100],
      [150, 100],
      [200, 100],
      [200, 150],
      [100, 150],
    ])
  })

  it('每一笔都挤出成有厚度、带进度属性的几何体，且居中落在字框里', () => {
    const built = hanzi.strokes.map((outline, i) => buildStroke(outline, hanzi.medians[i]!, { depth: 0.07, bevel: 0.014 }))
    expect(built).toHaveLength(3)
    for (const stroke of built) {
      const position = stroke.geometry.getAttribute('position')
      const progress = stroke.geometry.getAttribute('aProgress')
      expect(position.count).toBeGreaterThan(1000)
      expect(progress.count).toBe(position.count)
      stroke.geometry.computeBoundingBox()
      const box = stroke.geometry.boundingBox!
      for (const axis of ['x', 'y'] as const) {
        expect(box.min[axis]).toBeGreaterThanOrEqual(-0.5)
        expect(box.max[axis]).toBeLessThanOrEqual(0.5)
      }
      let min = Infinity
      let max = -Infinity
      for (let i = 0; i < progress.count; i++) {
        min = Math.min(min, progress.getX(i))
        max = Math.max(max, progress.getX(i))
      }
      expect(min).toBe(0)
      expect(max).toBe(1)
    }
    // 按字框居中后，整个字偏离中心不超过 5%（捺本身会略偏右，这是字形决定的）
    const xs = built.flatMap((s) => [s.geometry.boundingBox!.min.x, s.geometry.boundingBox!.max.x])
    const ys = built.flatMap((s) => [s.geometry.boundingBox!.min.y, s.geometry.boundingBox!.max.y])
    expect(Math.abs(Math.min(...xs) + Math.max(...xs))).toBeLessThan(0.1)
    expect(Math.abs(Math.min(...ys) + Math.max(...ys))).toBeLessThan(0.1)
  })

  it('沿骨架线按弧长取点', () => {
    const path = [new THREE.Vector2(0, 0), new THREE.Vector2(1, 0), new THREE.Vector2(1, 2)]
    const arc = [0, 1 / 3, 1]
    const mid = samplePath(path, arc, 1 / 6)
    expect(mid.x).toBeCloseTo(0.5)
    expect(mid.y).toBeCloseTo(0)
    const end = samplePath(path, arc, 5)
    expect(end).toEqual(path[2])
  })
})
