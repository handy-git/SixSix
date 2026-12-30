import { useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties } from 'react'
import { sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { LearnState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { LessonArtProps, StageScene, StageSceneProps } from '@/lessons/types'
import { HanziDemo } from '@/screens/stages/HanziDemo'
import { SparkleBurst } from '@/ui/SparkleBurst'

/** 字块飞散后的落点（按舞台宽高比例），按顺序取用、每次随机分配 */
const SCATTER_POINTS = [
  { x: 0.37, y: 0.63 },
  { x: 0.47, y: 0.79 },
  { x: 0.63, y: 0.61 },
  { x: 0.79, y: 0.78 },
  { x: 0.86, y: 0.45 },
  { x: 0.36, y: 0.41 },
] as const

interface Point {
  x: number
  y: number
}

interface PuzzleLayout {
  size: number
  slots: Point[]
  scatter: Point[]
}

function computeLayout(count: number, width: number, height: number): PuzzleLayout {
  const k = Math.min(width / 1280, height / 720)
  const size = Math.round(Math.max(50, Math.min(116, 116 * k)))
  const gap = Math.round(Math.max(8, 12 * k))
  const total = count * size + (count - 1) * gap
  // 稍偏右给左上角狐狸气泡让位，避免最左边虚位被气泡盖住
  const rowCx = width * 0.64
  const rowCy = Math.max(height * 0.24, 68)
  const slots = Array.from({ length: count }, (_, i) => ({
    x: rowCx - total / 2 + size / 2 + i * (size + gap),
    y: rowCy,
  }))
  const half = size / 2
  const scatter = SCATTER_POINTS.map((p) => ({
    x: Math.min(width - half - 6, Math.max(half + 6, width * p.x)),
    y: Math.min(height - half - 6, Math.max(half + 6, height * p.y)),
  }))
  return { size, slots, scatter }
}

function shuffled(n: number): number[] {
  const out = Array.from({ length: n }, (_, i) => i)
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

export interface LearnSceneOptions {
  /** 字包提供的插画组件 */
  Art: ComponentType<LessonArtProps>
  /** 插画类名，由字包自己的 CSS 定义 */
  artClassName: string
  /** 可选的外层容器类名（字包需要自己的场景皮肤时使用） */
  wrapperClassName?: string
}

/**
 * 认：先看一遍笔顺（只自动播一遍），再把一句短话拆开的字拖回原位。
 * 展示整句 → 字块打乱飞散、原地留下虚字 → 拖到虚位（拖对吸附填充，拖错只轻抖）→ 全对播放成功动画和音效。
 * 各字包通过 Art / 类名注入自己的插画和皮肤，不复制整套拼句逻辑。
 */
export function createLearnScene({ Art, artClassName, wrapperClassName }: LearnSceneOptions): StageScene {
  return function LearnScene({ stage, lesson, driver }: StageSceneProps) {
  const learnStage = asStage<LearnState>(stage)
  const phase = useStageValue(learnStage, (s) => s.phase)
  const filled = useStageValue(learnStage, (s) => s.filled)
  const matched = useStageValue(learnStage, (s) => s.matched)
  const wrongSlot = useStageValue(learnStage, (s) => s.wrongSlot)
  const wrongTick = useStageValue(learnStage, (s) => s.wrongTick)
  const { char, pinyin, learn } = lesson.content
  const word = learn.words[0]?.text ?? char
  const sentenceChars = useMemo(() => [...learn.sentence], [learn.sentence])
  const inPuzzle = phase !== 'writing'
  const canDrag = phase === 'playing'

  const puzzleRef = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState<PuzzleLayout | null>(null)
  const [order, setOrder] = useState<number[]>([])
  const [usedTiles, setUsedTiles] = useState<number[]>([])
  const [drag, setDrag] = useState<{ tile: number; dx: number; dy: number; over: number | null } | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const dragRef = useRef<{
    tile: number
    startX: number
    startY: number
    grabX: number
    grabY: number
    rect: DOMRect
    moved: boolean
  } | null>(null)

  // 进入拼句阶段：重置本局状态，随机分配每个字块的飞散落点
  useEffect(() => {
    if (!inPuzzle) return
    setUsedTiles([])
    setDrag(null)
    setSelected(null)
    dragRef.current = null
    setOrder(shuffled(SCATTER_POINTS.length).slice(0, sentenceChars.length))
  }, [inPuzzle, sentenceChars.length])

  // 离开 playing 就清掉选中态
  useEffect(() => {
    if (phase !== 'playing') setSelected(null)
  }, [phase])

  // 量舞台尺寸，计算虚位与飞散落点；窗口变化时重算
  useEffect(() => {
    if (!inPuzzle) return
    const el = puzzleRef.current
    if (!el) return
    const measure = (): void => {
      const rect = el.getBoundingClientRect()
      setLayout(computeLayout(sentenceChars.length, rect.width, rect.height))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [inPuzzle, sentenceChars.length])

  const findSlotAt = (clientX: number, clientY: number, rect: DOMRect): number | null => {
    if (!layout) return null
    let best: number | null = null
    let bestDist = Infinity
    layout.slots.forEach((slot, i) => {
      if (filled[i]) return
      const dist = Math.hypot(clientX - (rect.left + slot.x), clientY - (rect.top + slot.y))
      if (dist <= layout.size * 0.72 && dist < bestDist) {
        best = i
        bestDist = dist
      }
    })
    return best
  }

  /**
   * 拖拽统一走原生 Touch Events（iPad / Safari 最稳）和 Mouse Events（桌面），
   * 不用 Pointer Events 也不依赖 setPointerCapture。轻点字块再点虚位同样能放置。
   */
  useEffect(() => {
    if (!inPuzzle) return
    const el = puzzleRef.current
    if (!el) return
    let lastTouchAt = 0

    const tileIndexFrom = (target: EventTarget | null): number | null => {
      const box = (target as Element | null)?.closest?.('.ss-learn-tile') as HTMLElement | null
      const idx = box ? Number(box.getAttribute('data-tile')) : NaN
      return Number.isInteger(idx) ? idx : null
    }
    const slotIndexFrom = (target: EventTarget | null): number | null => {
      const box = (target as Element | null)?.closest?.('.ss-learn-slot') as HTMLElement | null
      const idx = box ? Number(box.getAttribute('data-slot')) : NaN
      return Number.isInteger(idx) ? idx : null
    }
    const drop = (tile: number, slot: number): void => {
      if (!canDrag || usedTiles.includes(tile) || filled[slot]) return
      const ch = sentenceChars[tile]
      if (ch === undefined) return
      if (sentenceChars[slot] === ch) {
        setUsedTiles((prev) => (prev.includes(tile) ? prev : [...prev, tile]))
      }
      setSelected(null)
      driver.dispatch({ type: 'learnDrop', slot, char: ch })
    }
    const begin = (tile: number, x: number, y: number, source: EventTarget | null): void => {
      if (!canDrag || !layout || usedTiles.includes(tile)) return
      sfx.unlock()
      const box = (source as Element | null)?.closest?.('.ss-learn-tile') as HTMLElement | null
      const boxRect = box?.getBoundingClientRect()
      // 记下手指和字块中心的偏移：落点按看得见的字块中心判定，不按手指
      const grabX = boxRect ? boxRect.left + boxRect.width / 2 - x : 0
      const grabY = boxRect ? boxRect.top + boxRect.height / 2 - y : 0
      dragRef.current = {
        tile,
        startX: x,
        startY: y,
        grabX,
        grabY,
        rect: el.getBoundingClientRect(),
        moved: false,
      }
    }
    const move = (x: number, y: number): void => {
      const info = dragRef.current
      if (!info) return
      const dx = x - info.startX
      const dy = y - info.startY
      if (!info.moved) {
        if (Math.hypot(dx, dy) < 8) return
        info.moved = true
      }
      setDrag({ tile: info.tile, dx, dy, over: findSlotAt(x + info.grabX, y + info.grabY, info.rect) })
    }
    const finish = (x: number, y: number, cancelled: boolean): void => {
      const info = dragRef.current
      if (!info) return
      dragRef.current = null
      setDrag(null)
      if (cancelled) return
      if (!info.moved) {
        // 没有拖动：当成轻点选中，再点虚位也能放进去
        sfx.play('tap')
        setSelected((cur) => (cur === info.tile ? null : info.tile))
        return
      }
      const slot = findSlotAt(x + info.grabX, y + info.grabY, info.rect)
      if (slot !== null) drop(info.tile, slot)
    }

    const onTouchStart = (event: TouchEvent): void => {
      lastTouchAt = Date.now()
      const slot = slotIndexFrom(event.target)
      if (slot !== null) {
        if (selected !== null && canDrag) {
          if (event.cancelable) event.preventDefault()
          drop(selected, slot)
        }
        return
      }
      if (event.touches.length !== 1) return
      const tile = tileIndexFrom(event.target)
      if (tile === null) return
      // 阻止页面滚动和长按选字，否则拖动会被系统手势吃掉
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]!
      begin(tile, touch.clientX, touch.clientY, event.target)
    }
    const onTouchMove = (event: TouchEvent): void => {
      if (!dragRef.current) return
      if (event.cancelable) event.preventDefault()
      const touch = event.touches[0]
      if (touch) move(touch.clientX, touch.clientY)
    }
    const onTouchEnd = (event: TouchEvent): void => {
      lastTouchAt = Date.now()
      if (!dragRef.current) return
      const touch = event.changedTouches[0]
      finish(touch ? touch.clientX : 0, touch ? touch.clientY : 0, false)
    }
    const onTouchCancel = (): void => {
      lastTouchAt = Date.now()
      finish(0, 0, true)
    }

    const onMouseDown = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt < 800 || event.button !== 0) return
      const slot = slotIndexFrom(event.target)
      if (slot !== null) {
        if (selected !== null && canDrag) {
          event.preventDefault()
          drop(selected, slot)
        }
        return
      }
      const tile = tileIndexFrom(event.target)
      if (tile === null) return
      event.preventDefault()
      begin(tile, event.clientX, event.clientY, event.target)
    }
    const onMouseMove = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt < 800) return
      move(event.clientX, event.clientY)
    }
    const onMouseUp = (event: MouseEvent): void => {
      if (Date.now() - lastTouchAt < 800) return
      finish(event.clientX, event.clientY, false)
    }

    el.addEventListener('touchstart', onTouchStart, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd)
    el.addEventListener('touchcancel', onTouchCancel)
    el.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchCancel)
      el.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [inPuzzle, layout, filled, usedTiles, sentenceChars, driver, canDrag, selected])

  const bubbleText =
    phase === 'writing'
      ? learn.line
      : phase === 'sentence'
        ? '记住这句话'
        : phase === 'done'
          ? (learn.doneSpeech ?? '拼好啦！')
          : '把字拖回原位'

  const srText =
    phase === 'writing'
      ? `正在写「${char}」`
      : phase === 'sentence'
        ? `句子：${learn.sentence}`
        : phase === 'scatter'
          ? '字块散开了，准备拼句子'
          : phase === 'playing'
            ? `把字拖回虚线上，已拼好 ${matched}/${sentenceChars.length}`
            : `拼好了：${learn.sentence}`

  const rowCenter = layout
    ? {
        x: layout.slots.reduce((sum, s) => sum + s.x, 0) / layout.slots.length,
        y: layout.slots[0]!.y,
      }
    : null

  const content = (
    <>
      {!inPuzzle && (
        <div className="ss-card ss-learn-card">
          <button
            type="button"
            className="ss-replay-btn ss-card-speaker"
            aria-label="再听一遍"
            onClick={() => {
              sfx.unlock()
              driver.replayVoice()
            }}
          >
            <ReplaySpeakerIcon size={22} />
          </button>
          <div className="ss-learn-pinyin">{pinyin}</div>
          <HanziDemo lesson={lesson} onComplete={() => driver.dispatch({ type: 'learnWritingDone' })} />
          <div className="ss-learn-word-row">
            <Art className={artClassName} detailed={false} />
            <span className="ss-learn-word">{word}</span>
          </div>
        </div>
      )}

      {inPuzzle && (
        <div className="ss-learn-puzzle" ref={puzzleRef} data-phase={phase} data-dragging={drag ? 'true' : 'false'}>
          {layout && (
            <>
              {sentenceChars.map((ch, slot) => {
                const filledSlot = filled[slot] === true
                return (
                  <div
                    key={wrongSlot === slot ? `slot-${slot}-w${wrongTick}` : `slot-${slot}`}
                    className="ss-learn-slot"
                    data-slot={slot}
                    data-filled={filledSlot ? 'true' : 'false'}
                    data-wrong={wrongSlot === slot ? 'true' : 'false'}
                    data-ready={selected !== null && !filledSlot && canDrag ? 'true' : 'false'}
                    style={{
                      left: layout.slots[slot]!.x,
                      top: layout.slots[slot]!.y,
                      width: layout.size,
                      height: layout.size,
                    }}
                  >
                    <span className="ss-learn-slot-char">{ch}</span>
                  </div>
                )
              })}

              {sentenceChars.map((ch, tile) => {
                if (usedTiles.includes(tile)) return null
                const scatterIndex = order[tile] ?? tile
                const base =
                  phase === 'sentence'
                    ? layout.slots[tile]!
                    : (layout.scatter[scatterIndex] ?? layout.slots[tile]!)
                const dragging = drag?.tile === tile
                const isSelected = selected === tile
                const style: CSSProperties = {
                  left: base.x,
                  top: base.y,
                  width: layout.size,
                  height: layout.size,
                  zIndex: dragging ? 9 : isSelected ? 8 : 5,
                  transitionDelay: phase === 'scatter' ? `${tile * 45}ms` : undefined,
                  transform: dragging
                    ? `translate(-50%, -50%) translate(${drag!.dx}px, ${drag!.dy}px) scale(1.08) rotate(-3deg)`
                    : isSelected
                      ? 'translate(-50%, -58%) scale(1.06)'
                      : undefined,
                }
                return (
                  <button
                    key={`tile-${tile}`}
                    type="button"
                    className="ss-learn-tile"
                    style={style}
                    data-tile={tile}
                    data-dragging={dragging ? 'true' : 'false'}
                    data-selected={isSelected ? 'true' : 'false'}
                    data-over={dragging && drag?.over != null ? 'true' : 'false'}
                    disabled={!canDrag}
                    aria-label={`字块「${ch}」，拖到句子里或点一下再点虚位`}
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      // 键盘回车/空格触发的 click detail 为 0，用同一个选中逻辑兜底
                      if (e.detail === 0 && canDrag) setSelected((cur) => (cur === tile ? null : tile))
                    }}
                  >
                    {ch}
                  </button>
                )
              })}

              {phase === 'done' && rowCenter && (
                <span className="ss-learn-burst" style={{ left: rowCenter.x, top: rowCenter.y }} aria-hidden>
                  <SparkleBurst playKey="learn-done" count={14} />
                </span>
              )}
            </>
          )}
        </div>
      )}

      <Fox pose={phase === 'done' ? 'happy' : phase === 'playing' ? 'look' : 'wave'} className="ss-lesson-fox ss-learn-fox" />
      <div className="ss-bubble ss-learn-bubble">
        <p>{bubbleText}</p>
      </div>
      <span className="ss-sr-only" aria-live="polite">
        {srText}
      </span>
    </>
  )

    return wrapperClassName ? <div className={wrapperClassName}>{content}</div> : content
  }
}