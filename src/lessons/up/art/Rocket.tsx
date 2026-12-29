import { useId } from 'react'
import type { LessonArtProps } from '@/lessons/types'

interface RocketProps extends LessonArtProps {
  /** 尾部喷火：升空和发射时显示 */
  flame?: boolean
}

/** 小火箭插画：地图预览、认字卡和练环节题面共用，flame 控制尾部火焰 */
export function Rocket({ className, style, detailed = true, flame = false }: RocketProps) {
  const uid = useId().replace(/:/g, '')
  const body = `ss-up-rocket-body-${uid}`
  const nose = `ss-up-rocket-nose-${uid}`
  const fin = `ss-up-rocket-fin-${uid}`
  const win = `ss-up-rocket-win-${uid}`
  return (
    <svg className={className} style={style} viewBox="0 0 120 180" aria-hidden focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#eef6ff" />
          <stop offset="100%" stopColor="#d5e6f7" />
        </linearGradient>
        <linearGradient id={nose} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff7a63" />
          <stop offset="100%" stopColor="#e84b3a" />
        </linearGradient>
        <linearGradient id={fin} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9a5c" />
          <stop offset="100%" stopColor="#e8623c" />
        </linearGradient>
        <radialGradient id={win} cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#bfeaff" />
          <stop offset="100%" stopColor="#4aa9e6" />
        </radialGradient>
      </defs>

      {flame && (
        <g>
          <path
            d="M46 142 C 46 158, 52 168, 60 176 C 68 168, 74 158, 74 142 Z"
            fill="#ffb13d"
          />
          <path
            d="M51 142 C 51 153, 55 160, 60 166 C 65 160, 69 153, 69 142 Z"
            fill="#ff7a3d"
          />
        </g>
      )}

      {/* 尾翼 */}
      <path d="M36 104 L 16 138 L 36 132 Z" fill={`url(#${fin})`} stroke="#d84f30" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M84 104 L 104 138 L 84 132 Z" fill={`url(#${fin})`} stroke="#d84f30" strokeWidth="2.5" strokeLinejoin="round" />

      {/* 箭身 */}
      <path
        d="M36 132 V 66 C 36 44, 47 26, 60 14 C 73 26, 84 44, 84 66 V 132 Z"
        fill={`url(#${body})`}
        stroke="#b9d2e8"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* 头部 */}
      <path
        d="M40 58 C 43 40, 51 25, 60 14 C 69 25, 77 40, 80 58 Z"
        fill={`url(#${nose})`}
      />
      {/* 舷窗 */}
      <circle cx="60" cy="82" r="14" fill={`url(#${win})`} stroke="#ffffff" strokeWidth="3.5" />
      <circle cx="55" cy="77" r="3.5" fill="#ffffff" opacity="0.85" />

      {/* 底部喷口 */}
      <rect x="44" y="128" width="32" height="10" rx="4" fill="#8aa8c4" />

      {detailed && (
        <>
          <path d="M36 108 H 84" stroke="#cfe0ef" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="112" r="4" fill="#ffd66b" />
        </>
      )}
    </svg>
  )
}
