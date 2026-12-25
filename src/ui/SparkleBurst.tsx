import type { CSSProperties } from 'react'
import { useReducedMotion } from './motion/useReducedMotion'

interface SparkleBurstProps {
  /** 变化时重新播放一次爆发 */
  playKey: string | number
  className?: string
  count?: number
  tone?: 'gold' | 'green' | 'white'
}

const MAX_PARTICLES = 14

/** 纯 CSS 星点爆发，不改布局也不引入动画库 */
export function SparkleBurst({ playKey, className, count = 12, tone = 'gold' }: SparkleBurstProps) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return null
  const total = Math.max(1, Math.min(count, MAX_PARTICLES))
  const particles = Array.from({ length: total }, (_, i) => {
    const angle = (360 / total) * i - 90
    const distance = 34 + (i % 3) * 14
    const size = 6 + (i % 4) * 2
    return { angle, distance, size, delay: (i % 4) * 35, shape: i % 2 === 0 ? 'star' : 'dot' }
  })

  return (
    <span key={playKey} className={`ss-burst ss-burst--${tone}${className ? ` ${className}` : ''}`} aria-hidden>
      {particles.map((particle, i) => (
        <span
          key={i}
          className="ss-burst-particle"
          data-shape={particle.shape}
          style={
            {
              '--fx-angle': `${particle.angle}deg`,
              '--fx-dist': `${particle.distance}px`,
              '--fx-size': `${particle.size}px`,
              '--fx-delay': `${particle.delay}ms`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}
