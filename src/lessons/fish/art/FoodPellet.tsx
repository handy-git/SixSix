import { useId, type CSSProperties } from 'react'

interface FoodPelletProps {
  className?: string
  style?: CSSProperties
}

/** 圆圆的鱼食小颗粒：玩环节可以点给小鱼吃 */
export function FoodPellet({ className, style }: FoodPelletProps) {
  const uid = useId().replace(/:/g, '')
  const pellet = `ss-fish-pellet-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden focusable="false">
      <defs>
        <radialGradient id={pellet} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffe9a8" />
          <stop offset="55%" stopColor="#f2b93b" />
          <stop offset="100%" stopColor="#c87f16" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="34" r="20" fill={`url(#${pellet})`} />
      <circle cx="26" cy="28" r="5" fill="#fff" opacity="0.5" />
      <circle cx="38" cy="40" r="3" fill="#a86410" opacity="0.4" />
      <circle cx="22" cy="40" r="2.4" fill="#a86410" opacity="0.3" />
    </svg>
  )
}
