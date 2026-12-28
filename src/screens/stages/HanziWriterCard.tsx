import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { HandPointer } from '@/art/icons'
import type { LoadedLesson } from '@/content/types'
import type { WriteState } from '@/engine'
import { useStageValue } from '@/lesson/LessonRuntime'
import type { Stage } from '@/engine'
import type { LessonDriverLike } from '@/lessons/types'

interface HanziWriterCardProps {
  lesson: LoadedLesson
  stage: Stage<WriteState>
  driver: LessonDriverLike
}

const HW_PADDING = 12
const RADICAL_COLOR = '#c9781a'

function boardSizeForViewport(): number {
  return Math.round(Math.min(window.innerHeight * 0.65, window.innerWidth * 0.4, 480))
}

/**
 * 写环节卡片：直接使用开源 hanzi-writer 的 quiz 做笔顺描红判定与提示动画，
 * 字包里的笔画数据通过 charDataLoader 喂给库（1024 制 strokes + medians 原生兼容）。
 *
 * 注意：hanzi-writer 的 animateStroke / animateCharacter 会主动取消 quiz，
 * 所以每次演示笔画后必须用 quizStartStrokeNum 从当前笔画重新开始描红。
 */
export function HanziWriterCard({ lesson, stage, driver }: HanziWriterCardProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<HanziWriter | null>(null)
  const demoCurrentStrokeRef = useRef<(index: number) => void>(() => undefined)
  const [size, setSize] = useState(boardSizeForViewport)

  const strokeIndex = useStageValue(stage, (s) => s.strokeIndex)
  const done = useStageValue(stage, (s) => s.done)
  const hintTick = useStageValue(stage, (s) => s.hintTick)

  // 创建一次 quiz 实例；卸载时取消 quiz 并清理挂载点
  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const initialSize = boardSizeForViewport()
    setSize(initialSize)

    let alive = true
    let demoToken = 0

    const writer = HanziWriter.create(el, lesson.content.char, {
      width: initialSize,
      height: initialSize,
      padding: HW_PADDING,
      renderer: 'svg',
      showOutline: true,
      showCharacter: true,
      outlineColor: '#cfc7ba',
      strokeColor: '#3d2b1d',
      // 草字头用暖橙色，写的时候也能看出「上艹下平」的结构
      radicalColor: RADICAL_COLOR,
      highlightColor: '#ffbe38',
      drawingColor: '#3d2b1d',
      drawingWidth: 30,
      strokeWidth: 5,
      outlineWidth: 3,
      strokeAnimationSpeed: 1.1,
      strokeFadeDuration: 260,
      charDataLoader: async () => ({
        strokes: lesson.hanzi.strokes,
        medians: lesson.hanzi.medians.map((stroke) => stroke.map((p) => [p[0], p[1]])),
        radStrokes: lesson.hanzi.radStrokes ?? undefined,
      }),
    })
    writerRef.current = writer

    const startQuizAt = (index: number): void => {
      if (!alive || writerRef.current !== writer) return
      writer.quiz({
        quizStartStrokeNum: index,
        leniency: 1.3,
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        onMistake: () => {
          driver.dispatch({ type: 'writerMistake' })
        },
        onCorrectStroke: (data) => {
          driver.dispatch({ type: 'writerStrokeDone', remaining: data.strokesRemaining })
        },
      })
    }

    // 演示一笔：animateStroke 会取消 quiz，播完必须从这一笔重新开始描红
    const demoStroke = (index: number): void => {
      if (!alive || writerRef.current !== writer) return
      const token = ++demoToken
      void writer.animateStroke(index, {
        onComplete: () => {
          if (!alive || token !== demoToken) return
          startQuizAt(index)
        },
      })
    }
    demoCurrentStrokeRef.current = demoStroke

    // 首次进入先演示第一笔的方向，紧接着开始描红
    demoStroke(0)

    return () => {
      alive = false
      demoCurrentStrokeRef.current = () => undefined
      writer.cancelQuiz()
      writerRef.current = null
      el.replaceChildren()
    }
  }, [lesson, driver])

  // 视口变化时同步卡片与 hanzi-writer 尺寸
  useEffect(() => {
    const onResize = (): void => {
      const next = boardSizeForViewport()
      setSize(next)
      writerRef.current?.updateDimensions({ width: next, height: next, padding: HW_PADDING })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 点了「看一遍」或久不动：演示当前这一笔，然后接着描红
  const seenHint = useRef(hintTick)
  useEffect(() => {
    if (hintTick === seenHint.current) return
    seenHint.current = hintTick
    if (done) return
    const count = lesson.hanzi.strokes.length
    const index = Math.min(stage.getState().strokeIndex, count - 1)
    demoCurrentStrokeRef.current(Math.max(0, index))
  }, [hintTick, done, lesson.hanzi.strokes.length, stage])

  // 当前笔画的红色起笔圆点（严格按 hanzi-writer Positioner 公式：bounds y 从 -124 起算，yOffset = 124*scale + padding）
  const hwScale = (size - HW_PADDING * 2) / 1024
  const startMedian = lesson.hanzi.medians[Math.min(strokeIndex, lesson.hanzi.strokes.length - 1)]?.[0]
  const dotX = startMedian ? HW_PADDING + startMedian[0] * hwScale : size / 2
  const dotY = startMedian ? size - HW_PADDING - (startMedian[1] + 124) * hwScale : size / 2

  return (
    <div className="ss-hw-box" style={{ width: size, height: size }}>
      <div className="ss-hw-tianzi" aria-hidden>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="100" y2="100" />
          <line x1="100" y1="0" x2="0" y2="100" />
        </svg>
      </div>
      <div ref={hostRef} className="ss-hw-host" style={{ width: size, height: size }} />
      {!done && startMedian && (
        <>
          <span className="ss-hw-start-dot" style={{ left: dotX, top: dotY }} aria-hidden />
          <HandPointer className="ss-hw-hand" size={Math.round(size * 0.24)} style={{ left: dotX, top: dotY }} />
        </>
      )}
    </div>
  )
}