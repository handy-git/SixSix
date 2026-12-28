import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { sfx } from '@/audio'
import { Fox } from '@/art/Fox'
import { ReplaySpeakerIcon } from '@/art/icons'
import type { LearnState } from '@/engine'
import { asStage, useStageValue } from '@/lesson/LessonRuntime'
import type { StageSceneProps } from '@/lessons/types'
import { HanziDemo } from '@/screens/stages/HanziDemo'
import { SparkleBurst } from '@/ui/SparkleBurst'
import { Apple } from '../art/Apple'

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
  const size = Math.round(Math.max(50, Math.min(104, 104 * k)))
  const gap = Math.round(Math.max(8, 12 * k))
  const total = count * size + (count - 1) * gap
  const rowCx = width * 0.565
  const rowCy = Math.max(height * 0.2, 56)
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

/**
 * 认：先看一遍笔顺（只自动播一遍），再把一句短话拆开的字拖回原位。
 * 展示整句 → 字块打乱飞散、原地留下虚字 → 拖到虚位（拖对吸附填充，拖错只轻抖）→ 全对播放成功动画和音效。
 */
export function LearnScene({ stage, lesson, driver }: StageSceneProps) {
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
  const dragRef = useRef<{ tile: number; startX: number; startY: number; rect: DOMRect; moved: boolean } | null>(
    null,
  )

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

  const tryDrop = (tile: number, slot: number): void => {
    if (usedTiles.includes(tile) || filled[slot]) return
    const ch = sentenceChars[tile]
    if (ch === undefined) return
    if (sentenceChars[slot] === ch) {
      setUsedTiles((prev) => (prev.includes(tile) ? prev : [...prev, tile]))
    }
    setSelected(null)
    driver.dispatch({ type: 'learnDrop', slot, char: ch })
  }

  // 拖拽期间在 window 上监听移动/松手：不依赖 setPointerCapture，鼠标、触屏、Safari 都稳
  useEffect(() => {
    if (!inPuzzle) return
    const onMove = (event: PointerEvent): void => {
      const info = dragRef.current
      if (!info) return
      const dx = event.clientX - info.startX
      const dy = event.clientY - info.startY
      if (!info.moved) {
        if (Math.hypot(dx, dy) < 8) return
        info.moved = true
      }
      event.preventDefault()
      setDrag({ tile: info.tile, dx, dy, over: findSlotAt(event.clientX, event.clientY, info.rect) })
    }
    const onUp = (event: PointerEvent): void => {
      const info = dragRef.current
      if (!info) return
      dragRef.current = null
      setDrag(null)
      if (!info.moved) {
        // 没有拖动就当成轻点：选中字块，再点虚位也能放进去
        sfx.play('tap')
        setSelected((cur) => (cur === info.tile ? null : info.tile))
        return
      }
      const slot = findSlotAt(event.clientX, event.clientY, info.rect)
      if (slot !== null) tryDrop(info.tile, slot)
    }
    const onCancel = (): void => {
      dragRef.current = null
      setDrag(null)
    }
    window.addEventListener('pointermove', onMove, { passive: false })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
    }
  }, [inPuzzle, layout, filled, usedTiles, sentenceChars, driver])

  const startDrag = (tile: number, event: ReactPointerEvent<HTMLButtonElement>): void => {
    if (!canDrag || !layout || !puzzleRef.current) return
    if (usedTiles.includes(tile)) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.preventDefault()
    sfx.unlock()
    dragRef.current = {
      tile,
      startX: event.clientX,
      startY: event.clientY,
      rect: puzzleRef.current.getBoundingClientRect(),
      moved: false,
    }
  }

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

  return (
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
            <Apple className="ss-learn-apple" detailed={false} />
            <span className="ss-learn-word">{word}</span>
          </div>
        </div>
      )}

      {inPuzzle && (
        <div className="ss-learn-puzzle" ref={puzzleRef} data-phase={phase}>
          {layout && (
            <>
              {sentenceChars.map((ch, slot) => {
                const filledSlot = filled[slot] === true
                return (
                  <div
                    key={wrongSlot === slot ? `slot-${slot}-w${wrongTick}` : `slot-${slot}`}
                    className="ss-learn-slot"
                    data-filled={filledSlot ? 'true' : 'false'}
                    data-wrong={wrongSlot === slot ? 'true' : 'false'}
                    data-ready={selected !== null && !filledSlot && canDrag ? 'true' : 'false'}
                    style={{
                      left: layout.slots[slot]!.x,
                      top: layout.slots[slot]!.y,
                      width: layout.size,
                      height: layout.size,
                    }}
                    onClick={() => {
                      if (selected !== null && canDrag) tryDrop(selected, slot)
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
                    data-dragging={dragging ? 'true' : 'false'}
                    data-selected={isSelected ? 'true' : 'false'}
                    data-over={dragging && drag?.over != null ? 'true' : 'false'}
                    disabled={!canDrag}
                    aria-label={`字块「${ch}」，拖到句子里或点一下再点虚位`}
                    aria-pressed={isSelected}
                    onPointerDown={(e) => startDrag(tile, e)}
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
}