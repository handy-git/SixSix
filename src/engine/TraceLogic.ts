import type { Vec2 } from './types'

export interface TraceOptions {
  /** 骨架点多远以内算写到了 */
  tolerance: number
  /** 收笔点要更准一些：离最后一个骨架点多远以内才算写到头 */
  endTolerance: number
  /** 起笔点多远以内算起对了 */
  startTolerance: number
}

export type TraceBegin = 'ignored' | 'started' | 'resumed' | 'wrong-start' | 'finished'

interface StrokePath {
  points: Vec2[]
  /** 每个骨架点所在的弧长位置 */
  cum: number[]
  length: number
}

function prepare(points: Vec2[]): StrokePath {
  const cum = [0]
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]!
    const [bx, by] = points[i]!
    cum.push(cum[i - 1]! + Math.hypot(bx - ax, by - ay))
  }
  return { points, cum, length: cum[cum.length - 1]! }
}

function distanceToSegment(p: Vec2, a: Vec2, b: Vec2): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const lenSq = dx * dx + dy * dy
  const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq))
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy))
}

function projectOnSegment(p: Vec2, a: Vec2, b: Vec2): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const lenSq = dx * dx + dy * dy
  if (lenSq === 0) return 0
  return Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq))
}

/**
 * 描红判定：手指轨迹依次“吃掉”当前笔画的骨架点。
 * 快速滑动时用这一段轨迹线到骨架点的距离判断，所以直笔画一笔划过去也算写到了。
 */
export class TraceLogic {
  private readonly strokes: StrokePath[]
  /** 当前笔画序号；写完所有笔画后等于笔画总数 */
  strokeIndex = 0
  /** 起笔位置错误的次数 */
  mistakes = 0
  tracing = false

  private passed = 0
  private frac = 0
  private last: Vec2 | null = null

  constructor(medians: Vec2[][], private readonly opts: TraceOptions) {
    this.strokes = medians.map(prepare)
  }

  get strokeCount(): number {
    return this.strokes.length
  }

  get finished(): boolean {
    return this.strokeIndex >= this.strokes.length
  }

  /** 当前笔画的书写进度 0..1，按弧长算 */
  get progress(): number {
    const stroke = this.strokes[this.strokeIndex]
    if (!stroke) return 1
    const n = stroke.points.length
    if (this.passed >= n) return 1
    if (n <= 1 || this.passed === 0) return 0
    const from = stroke.cum[this.passed - 1]!
    const to = stroke.cum[this.passed]!
    return (from + this.frac * (to - from)) / stroke.length
  }

  /** 当前该落笔的点：第一笔的起点，或抬笔后接着写的地方 */
  get nextPoint(): Vec2 | null {
    const stroke = this.strokes[this.strokeIndex]
    if (!stroke) return null
    return stroke.points[Math.min(this.passed, stroke.points.length - 1)] ?? null
  }

  begin(p: Vec2): TraceBegin {
    if (this.finished) return 'ignored'
    const stroke = this.strokes[this.strokeIndex]!
    const target = this.nextPoint!
    if (Math.hypot(p[0] - target[0], p[1] - target[1]) > this.opts.startTolerance) {
      this.mistakes++
      return 'wrong-start'
    }
    const resumed = this.passed > 0
    this.tracing = true
    this.last = p
    if (stroke.points.length <= 1) {
      this.completeStroke()
      return 'finished'
    }
    if (this.consume(p, p)) return 'finished'
    return resumed ? 'resumed' : 'started'
  }

  /** 返回这一下移动是否刚好写完了当前笔画 */
  moveTo(p: Vec2): boolean {
    if (!this.tracing || this.finished) return false
    const completed = this.consume(this.last!, p)
    this.last = p
    return completed
  }

  end(): void {
    this.tracing = false
    this.last = null
  }

  private consume(from: Vec2, to: Vec2): boolean {
    const stroke = this.strokes[this.strokeIndex]!
    const { points } = stroke
    const n = points.length
    while (this.passed < n) {
      const point = points[this.passed]!
      const limit = this.passed === n - 1 ? this.opts.endTolerance : this.opts.tolerance
      if (distanceToSegment(point, from, to) > limit) break
      this.passed++
    }
    if (this.passed >= n) {
      this.completeStroke()
      return true
    }
    // 手指贴着下一段骨架线时，按投影位置给出平滑的进度；偏离时不计入
    this.frac = 0
    if (this.passed > 0) {
      const a = points[this.passed - 1]!
      const b = points[this.passed]!
      if (distanceToSegment(to, a, b) <= this.opts.tolerance) {
        this.frac = projectOnSegment(to, a, b)
      }
    }
    return false
  }

  private completeStroke(): void {
    this.strokeIndex++
    this.passed = 0
    this.frac = 0
    this.tracing = false
  }
}
