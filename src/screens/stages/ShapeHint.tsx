import { Fragment, useMemo } from 'react'
import type { LessonPackage } from '@/lessons/types'

const Y_OFFSET = 900

interface Box {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

/** 从笔画轮廓路径里取屏幕坐标包围盒（hanzi-writer 数据 y 向上，展示时翻成 y = 900 - y） */
function pathBox(path: string): Box {
  const nums = path.match(/-?\d+(?:\.\d+)?/g) ?? []
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const x = Number(nums[i])
    const y = Y_OFFSET - Number(nums[i + 1])
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }
  if (!Number.isFinite(minX)) return { minX: 0, maxX: 0, minY: 0, maxY: 0 }
  return { minX, maxX, minY, maxY }
}

function unionBoxes(boxes: Box[]): Box {
  return boxes.reduce((all, box) => ({
    minX: Math.min(all.minX, box.minX),
    maxX: Math.max(all.maxX, box.maxX),
    minY: Math.min(all.minY, box.minY),
    maxY: Math.max(all.maxY, box.maxY),
  }))
}

interface ShapeHintProps {
  lesson: Pick<LessonPackage, 'content' | 'hanzi'>
  /** 字包没有 learn.shape 时可显式传入笔画分组 */
  groups?: number[][]
}

/**
 * 练「看字形找字」题面：只展示目标字的笔画形状，按 content 里的 groups 最多拆成 3 块，
 * 不显示任何汉字说明。所有分块用同一比例尺，短横/长横等大小差异会直接看出来。
 */
export function ShapeHint({ lesson, groups: groupsProp }: ShapeHintProps) {
  const groups = groupsProp ?? lesson.content.learn.shape?.groups
  const strokes = lesson.hanzi.strokes

  const views = useMemo(() => {
    if (!groups || groups.length === 0) return []
    const boxes = groups.map((group) =>
      unionBoxes(group.map((index) => pathBox(strokes[index] ?? ''))),
    )
    let unit = 0
    for (const box of boxes) {
      unit = Math.max(unit, box.maxX - box.minX, box.maxY - box.minY)
    }
    const side = (unit > 0 ? unit : 1024) * 1.12
    return groups.map((group, i) => {
      const box = boxes[i]!
      const cx = (box.minX + box.maxX) / 2
      const cy = (box.minY + box.maxY) / 2
      return {
        group,
        viewBox: `${cx - side / 2} ${cy - side / 2} ${side} ${side}`,
      }
    })
  }, [groups, strokes])

  if (!groups || views.length === 0) return null

  return (
    <span className="ss-shape-hint" aria-hidden="true">
      {views.map(({ group, viewBox }, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="ss-shape-hint-op">+</span>}
          <span className="ss-shape-hint-part">
            <svg viewBox={viewBox} role="presentation" focusable="false">
              <g transform={`translate(0 ${Y_OFFSET}) scale(1 -1)`}>
                {group.map((strokeIndex, j) => (
                  <path key={j} d={strokes[strokeIndex]} />
                ))}
              </g>
            </svg>
          </span>
        </Fragment>
      ))}
      <span className="ss-shape-hint-op">=</span>
      <span className="ss-shape-hint-ask">?</span>
    </span>
  )
}
