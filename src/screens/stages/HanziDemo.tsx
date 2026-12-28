import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import type { LoadedLesson } from '@/content/types'
import { useReducedMotion } from '@/ui/motion/useReducedMotion'

interface HanziDemoProps {
  lesson: LoadedLesson
  /** 整字自动写完之后回调一次 */
  onComplete?: () => void
}

function demoSize(): number {
  return Math.round(Math.min(window.innerHeight * 0.46, window.innerWidth * 0.22, 320))
}

/**
 * 认字卡里的笔顺示范：只自动写一遍（不循环）。
 * 写完通过 onComplete 通知场景；reduced-motion 下直接显示整字再回调。
 */
export function HanziDemo({ lesson, onComplete }: HanziDemoProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<HanziWriter | null>(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const [size, setSize] = useState(demoSize)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const initialSize = demoSize()
    setSize(initialSize)
    let alive = true
    const writer = HanziWriter.create(el, lesson.content.char, {
      width: initialSize,
      height: initialSize,
      padding: 6,
      renderer: 'svg',
      showOutline: true,
      showCharacter: false,
      outlineColor: '#d8c9b5',
      strokeColor: '#3d2b1d',
      // 草字头等部首用暖橙色，和拆解字牌对应
      radicalColor: '#c9781a',
      highlightColor: '#ffbe38',
      strokeWidth: 5,
      outlineWidth: 2.5,
      strokeAnimationSpeed: 1.8,
      delayBetweenStrokes: 200,
      strokeFadeDuration: 220,
      charDataLoader: async () => ({
        strokes: lesson.hanzi.strokes,
        medians: lesson.hanzi.medians.map((stroke) => stroke.map((p) => [p[0], p[1]])),
        radStrokes: lesson.hanzi.radStrokes ?? undefined,
      }),
    })
    writerRef.current = writer

    const finish = (): void => {
      if (alive) onCompleteRef.current?.()
    }
    let timer = 0
    if (reducedMotion) {
      writer.showCharacter()
      timer = window.setTimeout(finish, 400)
    } else {
      void writer.animateCharacter({ onComplete: finish })
    }

    const onResize = (): void => {
      const next = demoSize()
      setSize(next)
      writer.updateDimensions({ width: next, height: next, padding: 6 })
    }
    window.addEventListener('resize', onResize)
    return () => {
      alive = false
      if (timer) window.clearTimeout(timer)
      window.removeEventListener('resize', onResize)
      writerRef.current = null
      el.replaceChildren()
    }
  }, [lesson, reducedMotion])

  return (
    <div className="ss-learn-demo" style={{ width: size, height: size }}>
      <span className="ss-learn-demo-grid" aria-hidden>
        <i />
        <i />
      </span>
      <div ref={hostRef} className="ss-learn-demo-host" style={{ width: size, height: size }} />
    </div>
  )
}