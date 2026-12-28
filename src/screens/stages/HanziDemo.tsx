import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import type { LoadedLesson } from '@/content/types'
import { useReducedMotion } from '@/ui/motion/useReducedMotion'

interface HanziDemoProps {
  lesson: LoadedLesson
  playing: boolean
}

function demoSize(): number {
  return Math.round(Math.min(window.innerHeight * 0.38, window.innerWidth * 0.19, 320))
}

/** 认字卡里的只读笔顺演示：循环播放 hanzi-writer 的逐笔书写 */
export function HanziDemo({ lesson, playing }: HanziDemoProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<HanziWriter | null>(null)
  const loopStarted = useRef(false)
  const [size, setSize] = useState(demoSize)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const initialSize = demoSize()
    setSize(initialSize)
    const writer = HanziWriter.create(el, lesson.content.char, {
      width: initialSize,
      height: initialSize,
      padding: 6,
      renderer: 'svg',
      showOutline: true,
      showCharacter: true,
      outlineColor: '#d8c9b5',
      strokeColor: '#3d2b1d',
      // 草字头等部首用暖橙色，和「认」卡上的拆解字牌一一对应
      radicalColor: '#c9781a',
      highlightColor: '#ffbe38',
      strokeWidth: 5,
      outlineWidth: 2.5,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 460,
      strokeFadeDuration: 240,
      charDataLoader: async () => ({
        strokes: lesson.hanzi.strokes,
        medians: lesson.hanzi.medians.map((stroke) => stroke.map((p) => [p[0], p[1]])),
        radStrokes: lesson.hanzi.radStrokes ?? undefined,
      }),
    })
    writerRef.current = writer

    const onResize = (): void => {
      const next = demoSize()
      setSize(next)
      writer.updateDimensions({ width: next, height: next, padding: 6 })
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      writerRef.current = null
      el.replaceChildren()
    }
  }, [lesson])

  useEffect(() => {
    if (!playing || reducedMotion || loopStarted.current) return
    loopStarted.current = true
    void writerRef.current?.loopCharacterAnimation()
  }, [playing, reducedMotion])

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
