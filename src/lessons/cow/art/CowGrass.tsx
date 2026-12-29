import { useId, type CSSProperties } from 'react'

interface CowGrassProps {
  className?: string
  style?: CSSProperties
}

/** 一丛鲜嫩的青草：玩环节可以喂给小牛的道具 */
export function CowGrass({ className, style }: CowGrassProps) {
  const uid = useId().replace(/:/g, '')
  const blade = `ss-cow-grass-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 90 80" aria-hidden focusable="false">
      <defs>
        <linearGradient id={blade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd65a" />
          <stop offset="100%" stopColor="#4fa83a" />
        </linearGradient>
      </defs>
      <path d="M42 76 C 38 52, 34 34, 22 14 C 38 26, 48 46, 50 76 Z" fill={`url(#${blade})`} />
      <path d="M46 76 C 46 50, 50 30, 62 10 C 66 32, 58 54, 54 76 Z" fill={`url(#${blade})`} />
      <path d="M36 76 C 30 58, 20 44, 8 34 C 26 38, 38 56, 40 76 Z" fill="#66bb47" />
      <path d="M54 76 C 60 58, 70 46, 82 38 C 70 58, 60 70, 56 76 Z" fill="#66bb47" />
      <ellipse cx="45" cy="76" rx="16" ry="5" fill="#3f9335" opacity="0.85" />
    </svg>
  )
}
